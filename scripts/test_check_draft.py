"""Regression tests for check_draft.py. Run: python3 -m unittest test_check_draft -v
Each supported check has at least one positive and one negative case."""
import json, os, subprocess, sys, tempfile, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_draft as cd

BASE_SCOPE = {"headings": True, "body": True, "qa_questions": False, "qa_answers": False}

GOOD = """SEO title: Squint Treatment in Lahore | Khalid Eye
Meta description: Squint treatment in Lahore with an eye specialist.
Notes: eye specialist in lahore eye specialist in lahore
<!-- CONTENT START -->
# Squint Treatment in Lahore

Looking for an eye specialist in Lahore? A squint (bhenga pan / بھینگا پن) can be treated at any age.

## What Is a Squint?

A squint means the eyes point in different directions.

### Causes

Muscle imbalance and uncorrected vision are common causes.

[QA Q1]
Q: Kya bhenga pan khud theek ho jata hai?
A: Usually not. A persistent squint needs an eye examination.
[/QA]

## Squint Treatment Options

[TABLE: options comparison]
Glasses, patching and surgery are the main squint treatment options.

## Book an Appointment

Book with our eye specialist in Lahore today.
<!-- CONTENT END -->
SELF-CHECK
Intent first screen: PASS eye specialist in lahore eye specialist in lahore
CLAIM MAP: C01->S1
"""

def cfg(**over):
    c = {
        "rulebook": "v3.8",
        "count_scope": dict(BASE_SCOPE),
        "h1": "Squint Treatment in Lahore",
        "outline": ["H2 What Is a Squint?", "H3 Causes", "H2 Squint Treatment Options", "H2 Book an Appointment"],
        "keywords": [
            {"phrase": "eye specialist in Lahore", "tier": "primary", "min": 1, "max": None,
             "in_intro": True, "in_ending": True},
            {"phrase": "squint treatment", "tier": "secondary", "min": 2, "max": 4,
             "headings": ["Squint Treatment Options"], "heading_level": 2},
        ],
        "qa": {"items": [{"id": "Q1", "section": "Causes"}], "max_answer_words": 60},
        "paragraphs": {"max_words": 60, "severity": "advisory"},
        "ending_section": "Book an Appointment",
        "title": {"locked": "Squint Treatment in Lahore | Khalid Eye", "max_chars": 60},
        "meta": {"locked": "Squint treatment in Lahore with an eye specialist.", "max_chars": 160},
    }
    c.update(over)
    return c

def status(res, prefix):
    return [r["status"] for r in res if r["check"].startswith(prefix)]

class TestBaseline(unittest.TestCase):
    def test_good_draft_passes(self):
        result, res = cd.run(GOOD, cfg())
        self.assertEqual(result, "PASS", [r for r in res if r["status"] != "PASS"])

class TestChatGPTFalsePositives(unittest.TestCase):
    def test_primary_missing_from_intro_and_ending_fails(self):
        md = GOOD.replace("Looking for an eye specialist in Lahore?", "Looking for help?") \
                 .replace("Book with our eye specialist in Lahore today.", "Book today.") \
                 .replace("A squint means", "An eye specialist in Lahore explains: a squint means")
        result, res = cd.run(md, cfg())
        self.assertEqual(result, "FAIL")
        self.assertEqual(status(res, "kw.intro"), ["FAIL"])
        self.assertEqual(status(res, "kw.ending"), ["FAIL"])
        self.assertEqual(status(res, "kw.count[eye"), ["PASS"])  # count alone passing must not rescue

    def test_secondary_missing_from_required_h2_fails(self):
        md = GOOD.replace("## Squint Treatment Options", "## Treatment Options")
        c = cfg(outline=["H2 What Is a Squint?", "H3 Causes", "H2 Treatment Options", "H2 Book an Appointment"])
        c["keywords"][1]["headings"] = ["Treatment Options"]
        result, res = cd.run(md, c)
        self.assertEqual(result, "FAIL")
        self.assertIn("FAIL", status(res, "kw.heading"))
        self.assertIn("FAIL", status(res, "kw.level"))

class TestOutline(unittest.TestCase):
    def test_missing(self):
        r, res = cd.run(GOOD.replace("### Causes\n", ""), cfg())
        self.assertEqual(status(res, "outline.exact"), ["FAIL"])
    def test_extra(self):
        r, res = cd.run(GOOD.replace("## Book an Appointment", "## Fees\n\nText.\n\n## Book an Appointment"), cfg())
        self.assertEqual(status(res, "outline.exact"), ["FAIL"])
    def test_duplicate(self):
        r, res = cd.run(GOOD.replace("## Book an Appointment", "### Causes\n\nMore.\n\n## Book an Appointment"), cfg())
        self.assertEqual(status(res, "outline.exact"), ["FAIL"])
        self.assertIn("duplicate", [x for x in res if x["check"] == "outline.exact"][0]["detail"])
    def test_misnested(self):
        r, res = cd.run(GOOD.replace("### Causes", "## Causes"), cfg())
        self.assertIn("misnested", [x for x in res if x["check"] == "outline.exact"][0]["detail"])
    def test_order(self):
        md = GOOD.replace("## Squint Treatment Options", "## TMP").replace("## Book an Appointment", "## Squint Treatment Options").replace("## TMP", "## Book an Appointment")
        r, res = cd.run(md, cfg())
        self.assertEqual(status(res, "outline.exact"), ["FAIL"])
    def test_skipped_level(self):
        r, res = cd.run(GOOD.replace("### Causes", "#### Causes"), cfg())
        self.assertEqual(status(res, "outline.levels"), ["FAIL"])
    def test_not_configured_is_skip_not_pass(self):
        c = cfg(); del c["outline"]
        r, res = cd.run(GOOD, c)
        self.assertEqual(status(res, "outline.exact"), ["SKIP"])
        self.assertEqual(r, "PARTIAL_PASS")

class TestH1(unittest.TestCase):
    def test_h1_mismatch(self):
        r, res = cd.run(GOOD, cfg(h1="Different H1"))
        self.assertEqual((r, status(res, "h1.text")), ("FAIL", ["FAIL"]))
    def test_two_h1(self):
        r, res = cd.run(GOOD.replace("## What Is a Squint?", "# Extra\n\n## What Is a Squint?"), cfg())
        self.assertEqual(status(res, "h1.count"), ["FAIL"])

class TestExclusions(unittest.TestCase):
    def test_metadata_selfcheck_markers_code_excluded(self):
        md = GOOD.replace("<!-- CONTENT END -->", "```\neye specialist in lahore eye specialist in lahore\n```\n<!-- CONTENT END -->")
        c = cfg(); c["keywords"][0]["max"] = 2
        r, res = cd.run(md, c)
        self.assertEqual(status(res, "kw.count[eye"), ["PASS"])  # only 2 real occurrences
    def test_selfcheck_without_content_markers_excluded(self):
        md = GOOD.replace("<!-- CONTENT START -->\n", "").replace("<!-- CONTENT END -->\n", "").replace("Notes: eye specialist in lahore eye specialist in lahore\n", "")
        c = cfg(); c["keywords"][0]["max"] = 2
        r, res = cd.run(md, c)
        self.assertEqual(status(res, "kw.count[eye"), ["PASS"])
    def test_counting_detects_excess_in_real_copy(self):
        md = GOOD.replace("Book today", "x").replace("Book with our", "Visit an eye specialist in Lahore or book with our")
        c = cfg(); c["keywords"][0]["max"] = 2
        r, res = cd.run(md, c)
        self.assertEqual(status(res, "kw.count[eye"), ["FAIL"])

class TestScopeAndDensity(unittest.TestCase):
    def test_qa_answers_scope_counts_only_when_enabled(self):
        md = GOOD.replace("A: Usually not.", "A: Usually not; ask an eye specialist in Lahore.")
        c = cfg(); c["keywords"][0]["max"] = 2
        self.assertEqual(status(cd.run(md, c)[1], "kw.count[eye"), ["PASS"])
        c2 = cfg(count_scope={"headings": True, "body": True, "qa_questions": False, "qa_answers": True})
        c2["keywords"][0]["max"] = 2
        self.assertEqual(status(cd.run(md, c2)[1], "kw.count[eye"), ["FAIL"])
    def test_density(self):
        c = cfg(); c["keywords"][0]["density_max_pct"] = 50
        self.assertEqual(status(cd.run(GOOD, c)[1], "kw.density"), ["PASS"])
        c["keywords"][0]["density_max_pct"] = 0.5
        self.assertEqual(status(cd.run(GOOD, c)[1], "kw.density"), ["FAIL"])
    def test_advisory_keyword_does_not_fail_overall(self):
        c = cfg(); c["keywords"][0]["density_max_pct"] = 0.5; c["keywords"][0]["severity"] = "advisory"
        r, res = cd.run(GOOD, c)
        self.assertEqual((r, status(res, "kw.density")), ("PASS", ["WARN"]))

class TestUnicode(unittest.TestCase):
    def test_urdu_match_with_variant_yeh_and_zwnj(self):
        md = GOOD.replace("بھینگا پن", "بھينگا‌ پن")  # Arabic yeh + ZWNJ
        c = cfg(keywords=[{"phrase": "بھینگا پن", "min": 1, "max": 1}])
        self.assertEqual(status(cd.run(md, c)[1], "kw.count"), ["PASS"])
    def test_urdu_no_substring_match(self):
        md = GOOD.replace("بھینگا پن", "بھینگاپنی")
        c = cfg(keywords=[{"phrase": "بھینگا", "min": 1}])
        self.assertEqual(status(cd.run(md, c)[1], "kw.count"), ["FAIL"])
    def test_hindi_matras_and_no_partial(self):
        md = GOOD.replace("Muscle imbalance", "हिन्दी फ़ॉन्ट परिवर्तक उपकरण. Muscle imbalance")
        c = cfg(keywords=[{"phrase": "हिन्दी फ़ॉन्ट", "min": 1, "max": 1}])
        self.assertEqual(status(cd.run(md, c)[1], "kw.count"), ["PASS"])
        c = cfg(keywords=[{"phrase": "हिन्द", "min": 1}])
        self.assertEqual(status(cd.run(md, c)[1], "kw.count"), ["FAIL"])

class TestAccordions(unittest.TestCase):
    def test_missing_required(self):
        c = cfg(); c["qa"]["items"].append({"id": "Q2", "section": "Causes"})
        self.assertIn("FAIL", status(cd.run(GOOD, c)[1], "qa.present[Q2]"))
    def test_wrong_place(self):
        c = cfg(); c["qa"]["items"][0]["section"] = "Book an Appointment"
        self.assertEqual(status(cd.run(GOOD, c)[1], "qa.place"), ["FAIL"])
    def test_too_long(self):
        c = cfg(); c["qa"]["max_answer_words"] = 3
        self.assertEqual(status(cd.run(GOOD, c)[1], "qa.length"), ["FAIL"])
    def test_unlisted(self):
        md = GOOD.replace("[/QA]", "[/QA]\n\n[QA Q9]\nQ: x?\nA: y.\n[/QA]")
        self.assertEqual(status(cd.run(md, cfg())[1], "qa.unlisted"), ["FAIL"])
    def test_duplicate_in_draft(self):
        md = GOOD.replace("[/QA]", "[/QA]\n\n[QA Q1]\nQ: x?\nA: y.\n[/QA]")
        self.assertIn("FAIL", status(cd.run(md, cfg())[1], "qa.present"))
    def test_malformed_block_is_error(self):
        r, _ = cd.run(GOOD.replace("[/QA]", ""), cfg())
        self.assertEqual(r, "CONFIG_ERROR")
        r, _ = cd.run(GOOD.replace("A: Usually", "Usually"), cfg())
        self.assertEqual(r, "CONFIG_ERROR")

class TestParagraphProxy(unittest.TestCase):
    def test_advisory_warn_not_fail(self):
        c = cfg(paragraphs={"max_words": 5, "severity": "advisory"})
        r, res = cd.run(GOOD, c)
        self.assertEqual((r, status(res, "paragraphs")), ("PASS", ["WARN"]))
        self.assertIn("proxy", [x for x in res if x["check"] == "paragraphs.proxy"][0]["detail"])
    def test_mandatory_fail(self):
        r, _ = cd.run(GOOD, cfg(paragraphs={"max_words": 5, "severity": "mandatory"}))
        self.assertEqual(r, "FAIL")

class TestTitleMeta(unittest.TestCase):
    def test_title_too_long(self):
        r, res = cd.run(GOOD, cfg(title={"locked": "Squint Treatment in Lahore | Khalid Eye", "max_chars": 20}))
        self.assertEqual((r, status(res, "title.length")), ("FAIL", ["FAIL"]))
    def test_meta_ok(self):
        self.assertEqual(status(cd.run(GOOD, cfg())[1], "meta"), ["PASS", "PASS"])

class TestRound2Defects(unittest.TestCase):
    def test_keyword_only_in_link_url_not_counted(self):
        md = GOOD.replace("Looking for an eye specialist in Lahore?",
                          "Looking for [help](https://x.pk/eye-specialist-in-lahore)?")
        c = cfg(keywords=[{"phrase": "eye specialist in lahore", "in_intro": True}])
        self.assertEqual(status(cd.run(md, c)[1], "kw.intro"), ["FAIL"])
    def test_anchor_text_is_counted(self):
        md = GOOD.replace("Looking for an eye specialist in Lahore?",
                          "Looking for an [eye specialist in Lahore](https://x.pk/a)?")
        c = cfg(keywords=[{"phrase": "eye specialist in lahore", "in_intro": True}])
        self.assertEqual(status(cd.run(md, c)[1], "kw.intro"), ["PASS"])
    def test_faq_after_conclusion_does_not_satisfy_ending(self):
        md = GOOD.replace("Book with our eye specialist in Lahore today.", "Book today.").replace(
            "<!-- CONTENT END -->", "## FAQs\n\nAsk our eye specialist in Lahore anything.\n<!-- CONTENT END -->")
        c = cfg(outline=cfg()["outline"] + ["H2 FAQs"])
        r, res = cd.run(md, c)
        self.assertEqual((r, status(res, "kw.ending")), ("FAIL", ["FAIL"]))
    def test_ending_section_required_when_in_ending_used(self):
        c = cfg(); del c["ending_section"]
        self.assertEqual(cd.run(GOOD, c)[0], "CONFIG_ERROR")
    def test_ending_section_not_found_fails(self):
        r, res = cd.run(GOOD, cfg(ending_section="Conclusion"))
        self.assertEqual(status(res, "kw.ending"), ["FAIL"])
    def test_draft_title_must_match_locked(self):
        md = GOOD.replace("SEO title: Squint Treatment in Lahore | Khalid Eye", "SEO title: Other Title")
        r, res = cd.run(md, cfg())
        self.assertEqual((r, status(res, "title.locked")), ("FAIL", ["FAIL"]))
    def test_draft_meta_missing_fails(self):
        md = GOOD.replace("Meta description: Squint treatment in Lahore with an eye specialist.\n", "")
        self.assertEqual(status(cd.run(md, cfg())[1], "meta.locked"), ["FAIL"])
    def test_partial_config_is_partial_pass_not_pass(self):
        c = {"rulebook": "v3.8", "count_scope": dict(BASE_SCOPE)}
        r, res = cd.run(GOOD, c)
        self.assertEqual(r, "PARTIAL_PASS")
    def test_h1_after_h2_fails(self):
        md = GOOD.replace("# Squint Treatment in Lahore\n", "").replace(
            "## What Is a Squint?", "## What Is a Squint?\n\n# Squint Treatment in Lahore", 1)
        r, res = cd.run(md, cfg())
        self.assertEqual((r, status(res, "h1.order")), ("FAIL", ["FAIL"]))
    def test_list_severity_is_config_error(self):
        c = cfg(); c["keywords"][0]["severity"] = ["mandatory"]
        self.assertEqual(cd.run(GOOD, c)[0], "CONFIG_ERROR")
    def test_other_malformed_values_are_config_error(self):
        for bad in [cfg(qa={"items": [{"id": "Q1", "section": "Causes"}], "max_answer_words": 60, "severity": {}}),
                    cfg(paragraphs={"max_words": True}), cfg(title={"locked": ["x"], "max_chars": 60}),
                    cfg(count_scope=["headings"]), cfg(keywords="eye"), cfg(outline="H2 x"), ["not", "object"]]:
            self.assertEqual(cd.run(GOOD, bad)[0], "CONFIG_ERROR", bad)

class TestConfigErrors(unittest.TestCase):
    def check_err(self, c):
        r, res = cd.run(GOOD, c)
        self.assertEqual(r, "CONFIG_ERROR", res)
    def test_missing_scope(self):
        c = cfg(); del c["count_scope"]; self.check_err(c)
    def test_partial_scope(self):
        self.check_err(cfg(count_scope={"headings": True, "body": True}))
    def test_unknown_key_typo(self):
        c = cfg(); c["keywords"][0]["in_into"] = True; self.check_err(c)
    def test_unknown_top_key(self):
        self.check_err(cfg(paragraph={"max_words": 5}))
    def test_bad_outline(self):
        self.check_err(cfg(outline=["Heading without level"]))
    def test_min_gt_max(self):
        c = cfg(); c["keywords"][1]["min"] = 5; self.check_err(c)
    def test_qa_without_threshold(self):
        self.check_err(cfg(qa={"items": []}))
    def test_empty_phrase(self):
        self.check_err(cfg(keywords=[{"phrase": "  "}]))
    def test_bad_content_markers(self):
        r, _ = cd.run(GOOD.replace("<!-- CONTENT END -->", ""), cfg())
        self.assertEqual(r, "CONFIG_ERROR")

class TestCLI(unittest.TestCase):
    def run_cli(self, md, c):
        with tempfile.TemporaryDirectory() as d:
            p, q = os.path.join(d, "d.md"), os.path.join(d, "c.json")
            with open(p, "w", encoding="utf-8") as f:
                f.write(md)
            with open(q, "w", encoding="utf-8") as f:
                f.write(c if isinstance(c, str) else json.dumps(c))
            script = os.path.join(os.path.dirname(os.path.abspath(__file__)), "check_draft.py")
            return subprocess.run([sys.executable, "-I", script, p, q], capture_output=True, text=True)
    def test_exit_codes(self):
        self.assertEqual(self.run_cli(GOOD, cfg()).returncode, 0)
        self.assertEqual(self.run_cli(GOOD, {"rulebook": "x", "count_scope": BASE_SCOPE}).returncode, 3)
        self.assertEqual(self.run_cli(GOOD, cfg(paragraphs={"max_words": [1]})).returncode, 2)
        self.assertEqual(self.run_cli(GOOD, cfg(h1="Nope")).returncode, 1)
        self.assertEqual(self.run_cli(GOOD, "{not json").returncode, 2)
        out = self.run_cli(GOOD, cfg(h1="Nope")).stdout
        self.assertIn("RESULT: FAIL", out)
        self.assertNotIn("RESULT: PASS", out)

if __name__ == "__main__":
    unittest.main()