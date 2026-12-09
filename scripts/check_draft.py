#!/usr/bin/env python3
"""check_draft.py - deterministic checks of a page draft against the ACTIVE
RULEBOOK CONFIG. Every threshold comes from the config; nothing is hardcoded.

Usage:  python3 check_draft.py DRAFT.md CONFIG.json [--json]
Exit:   0 = PASS (all checks configured and passed), 1 = FAIL, 2 = CONFIG/INPUT ERROR,
        3 = PARTIAL_PASS (configured checks passed; some checks not configured)
Stdlib only. Read-only. A check that is not configured is reported as SKIP,
never as PASS. Overall PASS is impossible while any mandatory check fails.

Draft conventions (see SKILL.md):
  <!-- CONTENT START --> ... <!-- CONTENT END -->  bounds the main copy (recommended)
  [QA ID] Q: ... A: ... [/QA]                      accordion blocks
  [TABLE: ...] [MEDIA: ...] [MAP: ...] [CTA: ...]   editorial markers (excluded)
Excluded from all counts: text outside the content markers, code fences, HTML
comments, editorial markers, and blocks headed SELF-CHECK / CLAIM MAP /
METADATA / RESEARCH NOTES / NOTES / FLAGS / GAPS (until the next heading).
"""
import json, re, sys, unicodedata

# ---------- normalisation (Unicode-safe for English, Urdu, Hindi) ----------
# ZWNJ, ZWJ, Arabic tatweel and soft hyphen never change meaning for matching.
_STRIP = dict.fromkeys(map(ord, "\u200c\u200d\u0640\u00ad"), None)
# Arabic-keyboard yeh/kaf/alef maksura are commonly typed for Urdu ی / ک.
_URDU_VARIANTS = str.maketrans({"\u064a": "\u06cc", "\u0643": "\u06a9", "\u0649": "\u06cc"})

def norm(s):
    return unicodedata.normalize("NFC", s).translate(_STRIP).translate(_URDU_VARIANTS).casefold()

def _is_word_char(ch):
    # Letters, marks (Devanagari matras, viramas, Urdu diacritics) and digits.
    return unicodedata.category(ch)[0] in "LMN" or ch in "_'\u2019"

def tokens(s):
    out, cur = [], []
    for ch in norm(s):
        if _is_word_char(ch):
            cur.append(ch)
        elif cur:
            out.append("".join(cur)); cur = []
    if cur:
        out.append("".join(cur))
    return [t.strip("'\u2019") for t in out if t.strip("'\u2019")]

def count_phrase(segments, phrase):
    """Whole-token, case-insensitive, non-overlapping; never spans two segments."""
    p, n = tokens(phrase), 0
    for seg in segments:
        t, i = tokens(seg), 0
        while i <= len(t) - len(p):
            if t[i:i + len(p)] == p:
                n += 1; i += len(p)
            else:
                i += 1
    return n

def heading_key(s):
    return " ".join(unicodedata.normalize("NFC", s).split())

# ---------- config validation ----------
TOP = {"rulebook", "count_scope", "h1", "outline", "keywords", "qa", "paragraphs", "title", "meta", "ending_section"}
CORE = ["h1.text", "outline.exact", "keywords", "qa", "paragraphs.proxy", "title.locked", "meta.locked"]
REQUIRED_TOP = {"rulebook", "count_scope"}
SCOPE = {"headings", "body", "qa_questions", "qa_answers"}
KW = {"phrase", "tier", "min", "max", "in_intro", "in_ending", "headings", "heading_level",
      "density_max_pct", "severity"}
QA = {"items", "max_answer_words", "allow_unlisted", "severity"}
QA_ITEM = {"id", "section"}
PARA = {"max_words", "severity"}
TM = {"locked", "max_chars", "severity"}
SEV = {"mandatory", "advisory"}

def _pos_int(v):
    return isinstance(v, int) and not isinstance(v, bool) and v > 0

def _sev_ok(v):
    return isinstance(v, str) and v in SEV

def _int_or_none(v):
    return v is None or (isinstance(v, int) and not isinstance(v, bool) and v >= 0)

def validate(cfg):
    e = []
    if not isinstance(cfg, dict):
        return ["config must be a JSON object"]
    e += [f"unknown top-level key '{k}'" for k in cfg if k not in TOP]
    e += [f"missing required key '{k}'" for k in REQUIRED_TOP if k not in cfg]
    sc = cfg.get("count_scope")
    if "count_scope" in cfg:
        if not isinstance(sc, dict) or set(sc) != SCOPE or not all(isinstance(v, bool) for v in sc.values()):
            e.append(f"count_scope must set every key {sorted(SCOPE)} to true/false explicitly")
        elif not any(sc.values()):
            e.append("count_scope: at least one scope must be true")
    if "h1" in cfg and (not isinstance(cfg["h1"], str) or not cfg["h1"].strip()):
        e.append("h1 must be a non-empty string")
    if "outline" in cfg:
        ol = cfg["outline"]
        if not isinstance(ol, list) or not ol:
            e.append("outline must be a non-empty list like ['H2 Heading', 'H3 Sub']")
        else:
            for x in ol:
                if not (isinstance(x, str) and re.match(r"^H[2-6] \S", x)):
                    e.append(f"outline item malformed: {x!r} (expected 'H2 Text' .. 'H6 Text')")
    for i, k in enumerate(cfg.get("keywords", []) if isinstance(cfg.get("keywords", []), list) else [None]):
        tag = f"keywords[{i}]"
        if not isinstance(k, dict):
            e.append(f"{tag} must be an object"); continue
        e += [f"{tag}: unknown key '{x}'" for x in k if x not in KW]
        if not isinstance(k.get("phrase"), str) or not tokens(k.get("phrase", "")):
            e.append(f"{tag}: 'phrase' missing or empty")
        if not _int_or_none(k.get("min")) or not _int_or_none(k.get("max")):
            e.append(f"{tag}: min/max must be non-negative integers or null")
        elif k.get("min") is not None and k.get("max") is not None and k["min"] > k["max"]:
            e.append(f"{tag}: min > max")
        if "headings" in k and (not isinstance(k["headings"], list) or not all(isinstance(h, str) for h in k["headings"])):
            e.append(f"{tag}: 'headings' must be a list of exact heading texts")
        if "heading_level" in k and (isinstance(k["heading_level"], bool) or k["heading_level"] not in (1, 2, 3, 4, 5, 6)):
            e.append(f"{tag}: heading_level must be 1-6")
        for b in ("in_intro", "in_ending"):
            if b in k and not isinstance(k[b], bool):
                e.append(f"{tag}: {b} must be true/false")
        if "density_max_pct" in k and not (isinstance(k["density_max_pct"], (int, float)) and not isinstance(k["density_max_pct"], bool) and k["density_max_pct"] > 0):
            e.append(f"{tag}: density_max_pct must be > 0")
        if not _sev_ok(k.get("severity", "mandatory")):
            e.append(f"{tag}: severity must be one of {sorted(SEV)}")
    if "keywords" in cfg and not isinstance(cfg["keywords"], list):
        e.append("keywords must be a list")
    if "qa" in cfg:
        q = cfg["qa"]
        if not isinstance(q, dict):
            e.append("qa must be an object")
        else:
            e += [f"qa: unknown key '{x}'" for x in q if x not in QA]
            if not _pos_int(q.get("max_answer_words")):
                e.append("qa: max_answer_words (positive integer from the rulebook) is required")
            items = q.get("items")
            if not isinstance(items, list):
                e.append("qa: items must be a list (may be empty)")
            else:
                for it in items:
                    if not isinstance(it, dict) or set(it) - QA_ITEM or not isinstance(it.get("id"), str) \
                            or not isinstance(it.get("section"), str):
                        e.append(f"qa item malformed: {it!r} (needs 'id' and 'section')")
                ids = [it.get("id") for it in items if isinstance(it, dict)]
                if len(ids) != len(set(ids)):
                    e.append("qa: duplicate ids in config")
            if "allow_unlisted" in q and not isinstance(q["allow_unlisted"], bool):
                e.append("qa: allow_unlisted must be true/false")
            if not _sev_ok(q.get("severity", "mandatory")):
                e.append("qa: bad severity")
    if "paragraphs" in cfg:
        p = cfg["paragraphs"]
        if not isinstance(p, dict) or set(p) - PARA or not _pos_int(p.get("max_words")):
            e.append("paragraphs must be {'max_words': int>0, 'severity': ...}")
        elif not _sev_ok(p.get("severity", "advisory")):
            e.append("paragraphs: bad severity")
    if "ending_section" in cfg and (not isinstance(cfg["ending_section"], str) or not cfg["ending_section"].strip()):
        e.append("ending_section must be the exact heading text of the conclusion section")
    if isinstance(cfg.get("keywords"), list) and any(isinstance(k, dict) and k.get("in_ending") for k in cfg["keywords"]) \
            and "ending_section" not in cfg:
        e.append("in_ending is used but 'ending_section' (exact conclusion heading) is not configured")
    for key in ("title", "meta"):
        if key in cfg:
            t = cfg[key]
            if not isinstance(t, dict) or set(t) - TM or not isinstance(t.get("locked"), str) or not t["locked"].strip() \
                    or not _pos_int(t.get("max_chars")):
                e.append(f"{key} must be {{'locked': selected text, 'max_chars': int>0}}")
            elif not _sev_ok(t.get("severity", "mandatory")):
                e.append(f"{key}: bad severity")
    return e

# ---------- draft parsing ----------
class InputError(Exception):
    pass

EXCLUDED_BLOCK = re.compile(r"^\s*(SELF-CHECK|CLAIM MAP|METADATA|RESEARCH NOTES?|NOTES?|FLAGS|GAPS)\b")
MARKER = re.compile(r"\[(TABLE|MEDIA|MAP|CTA|IMAGE|INFOGRAPHIC|TOOL|NOTE)\b[^\]]*\]")
HEAD = re.compile(r"^(#{1,6})\s+(.+?)\s*#*\s*$")

LINK = re.compile(r"!?\[([^\]]*)\]\((?:[^()\s]|\([^()]*\))*(?:\s+\"[^\"]*\")?\)")
def visible(text):
    """Markdown links/images -> visible anchor/alt text only; autolinks and bare URLs removed."""
    text = LINK.sub(r"\1", text)
    text = re.sub(r"<https?://[^>]+>", "", text)
    return re.sub(r"https?://\S+", "", text)

def metadata(md):
    head = md.replace("\r\n", "\n").split("<!-- CONTENT START -->", 1)[0] if "<!-- CONTENT START -->" in md else ""
    meta = {}
    for line in head.split("\n"):
        m = re.match(r"^\s*(?:\*\*)?(SEO title|Title|Meta description|Meta)(?:\*\*)?\s*:\s*(.+?)\s*$", line, flags=re.I)
        if m:
            k = "title" if m.group(1).lower() in ("seo title", "title") else "meta"
            meta.setdefault(k, []).append(m.group(2))
    return meta

def extract(md):
    md = md.replace("\r\n", "\n")
    s, e = md.count("<!-- CONTENT START -->"), md.count("<!-- CONTENT END -->")
    if s or e:
        if s != 1 or e != 1 or md.index("<!-- CONTENT START -->") > md.index("<!-- CONTENT END -->"):
            raise InputError("content markers must appear exactly once each, START before END")
        md = md.split("<!-- CONTENT START -->", 1)[1].split("<!-- CONTENT END -->", 1)[0]
    if md.count("```") % 2:
        raise InputError("unclosed code fence")
    md = re.sub(r"```.*?```", "", md, flags=re.S)
    if md.count("<!--") != md.count("-->"):
        raise InputError("unclosed HTML comment")
    md = re.sub(r"<!--.*?-->", "", md, flags=re.S)
    opens, closes = len(re.findall(r"\[QA\b", md)), len(re.findall(r"\[/QA\]", md))
    if opens != closes:
        raise InputError(f"malformed accordion blocks: {opens} [QA ...] vs {closes} [/QA]")
    qas = []
    def _qa(m):
        qid, inner = m.group(1).strip(), m.group(2)
        q = re.search(r"^\s*Q:\s*(.+?)\s*(?=^\s*A:)", inner, flags=re.S | re.M)
        a = re.search(r"^\s*A:\s*(.+)", inner, flags=re.S | re.M)
        if not qid or not q or not a:
            raise InputError(f"accordion '{qid or '?'}' must contain an ID, 'Q:' then 'A:'")
        qas.append({"id": qid, "q": visible(q.group(1).strip()), "a": visible(a.group(1).strip())})
        return f"\n\n\x00QA{len(qas) - 1}\x00\n\n"
    md = re.sub(r"\[QA\s+([^\]]*)\](.*?)\[/QA\]", _qa, md, flags=re.S)
    md = MARKER.sub("", md)
    heads, blocks, excluding = [], [], False
    for raw in re.split(r"\n\s*\n", md):
        lines = [l for l in raw.split("\n") if l.strip()]
        buf = []
        for line in lines:
            h = HEAD.match(line)
            if h:
                excluding = False
                if buf:
                    blocks.append(("text", "\n".join(buf))); buf = []
                heads.append((len(h.group(1)), heading_key(visible(h.group(2)))))
                blocks.append(("head", heads[-1]))
                continue
            if EXCLUDED_BLOCK.match(line):
                excluding = True
            if excluding:
                continue
            m = re.fullmatch(r"\s*\x00QA(\d+)\x00\s*", line)
            if m:
                if buf:
                    blocks.append(("text", "\n".join(buf))); buf = []
                blocks.append(("qa", int(m.group(1))))
            else:
                buf.append(visible(line))
        if buf:
            blocks.append(("text", "\n".join(buf)))
    return heads, blocks, qas

def is_prose(text):
    return not re.match(r"^\s*(\||[-*+] |\d+[.)] )", text)

# ---------- checks ----------
def run(md, cfg):
    try:
        return _run(md, cfg)
    except Exception as ex:  # malformed values must never crash or pass
        return "CONFIG_ERROR", [{"check": "config", "status": "ERROR", "severity": "mandatory",
                                 "detail": f"invalid configuration/draft value: {type(ex).__name__}: {ex}"}]

def _run(md, cfg):
    errs = validate(cfg)
    if errs:
        return "CONFIG_ERROR", [{"check": "config", "status": "ERROR", "severity": "mandatory", "detail": d} for d in errs]
    try:
        heads, blocks, qas = extract(md)
    except InputError as ex:
        return "CONFIG_ERROR", [{"check": "draft", "status": "ERROR", "severity": "mandatory", "detail": str(ex)}]
    res = []
    def add(check, ok, detail, sev="mandatory"):
        res.append({"check": check, "status": "PASS" if ok else ("FAIL" if sev == "mandatory" else "WARN"),
                    "severity": sev, "detail": detail})
    def skip(check, why):
        res.append({"check": check, "status": "SKIP", "severity": "-", "detail": why})

    # Sections: intro = before first H2; ending = last H2 and its sub-sections.
    intro, ending, sections_text, cur = [], [], {}, None
    seen_h2, in_end, end_level = False, False, None
    end_key = heading_key(cfg["ending_section"]) if "ending_section" in cfg else None
    para_list, body_segments = [], []
    qa_section = {}
    for kind, val in blocks:
        if kind == "head":
            lvl, txt = val
            if lvl == 2:
                seen_h2 = True
            if in_end and lvl <= end_level:
                in_end = False
            if end_key is not None and txt == end_key:
                in_end, end_level = True, lvl
            cur = txt
            continue
        if kind == "qa":
            qa_section.setdefault(qas[val]["id"], []).append(cur)
            continue
        body_segments.append(val)
        if is_prose(val):
            para_list.append(val)
        if not seen_h2:
            intro.append(val)
        if in_end:
            ending.append(val)
        sections_text.setdefault(cur, []).append(val)

    sc = cfg["count_scope"]
    head_texts = [t for _, t in heads]
    segs = (head_texts if sc["headings"] else []) + (body_segments if sc["body"] else []) \
        + ([q["q"] for q in qas] if sc["qa_questions"] else []) + ([q["a"] for q in qas] if sc["qa_answers"] else [])
    total = sum(len(tokens(s)) for s in segs)
    scope_desc = "+".join(k for k in ("headings", "body", "qa_questions", "qa_answers") if sc[k])
    res.append({"check": "scope", "status": "INFO", "severity": "-",
                "detail": f"counted words {total} in scope [{scope_desc}]; excluded: metadata, notes, self-check, markers, code"})

    # H1
    h1s = [t for l, t in heads if l == 1]
    add("h1.count", len(h1s) == 1, f"H1 count = {len(h1s)} (exactly 1 required)")
    add("h1.order", bool(heads) and heads[0][0] == 1 and len(h1s) == 1,
        "H1 is the first heading" if heads and heads[0][0] == 1 else "H1 must be the first heading (found "
        + (f"H{heads[0][0]} '{heads[0][1]}' first)" if heads else "no headings)"))
    if "h1" in cfg:
        add("h1.text", len(h1s) == 1 and h1s[0] == heading_key(cfg["h1"]),
            f"approved H1 {'matches' if h1s and h1s[0] == heading_key(cfg['h1']) else 'MISMATCH: found ' + repr(h1s)}")
    else:
        skip("h1.text", "no approved h1 in config")

    # Outline: exact locked sequence (H2-H6)
    if "outline" in cfg:
        want = [(int(x[1]), heading_key(x[3:])) for x in cfg["outline"]]
        got = [(l, t) for l, t in heads if l >= 2]
        got_t, want_t = [t for _, t in got], [t for _, t in want]
        dup = sorted({t for t in got_t if got_t.count(t) > 1})
        missing = [t for t in want_t if t not in got_t]
        extra = [t for t in got_t if t not in want_t]
        wl = {t: l for l, t in want}
        misnest = [f"{t} (H{l}, locked H{wl[t]})" for l, t in got if t in wl and wl[t] != l]
        common = [t for t in got_t if t in want_t]
        order_ok = common == [t for t in want_t if t in common]
        exact = got == want
        add("outline.exact", exact,
            "locked outline matched exactly" if exact else "; ".join(x for x in [
                f"missing {missing}" if missing else "", f"extra {extra}" if extra else "",
                f"duplicate {dup}" if dup else "", f"misnested {misnest}" if misnest else "",
                "" if order_ok else "order differs"] if x) or "sequence differs")
    else:
        skip("outline.exact", "no locked outline in config")
    prev, jumps = 1, []
    for l, t in heads:
        if l > prev + 1:
            jumps.append(f"H{prev}->H{l} at '{t}'")
        prev = l
    add("outline.levels", not jumps, "no skipped levels" if not jumps else "skipped: " + "; ".join(jumps))

    # Keywords
    if "keywords" in cfg and cfg["keywords"]:
        for k in cfg["keywords"]:
            sev, ph, tier = k.get("severity", "mandatory"), k["phrase"], k.get("tier", "kw")
            n = count_phrase(segs, ph)
            lo, hi = k.get("min"), k.get("max")
            if lo is not None or hi is not None:
                add(f"kw.count[{ph}]", (lo is None or n >= lo) and (hi is None or n <= hi),
                    f"[{tier}] x{n} (required {lo if lo is not None else 0}-{hi if hi is not None else 'no max'})", sev)
            if k.get("in_intro"):
                add(f"kw.intro[{ph}]", count_phrase(intro, ph) > 0, f"[{tier}] in introduction", sev)
            if k.get("in_ending"):
                found = end_key in head_texts
                add(f"kw.ending[{ph}]", found and count_phrase(ending, ph) > 0,
                    f"[{tier}] in conclusion section '{end_key}'" + ("" if found else " (section not found)"), sev)
            for h in k.get("headings", []):
                hk = heading_key(h)
                add(f"kw.heading[{ph}|{hk}]", hk in head_texts and count_phrase([hk], ph) > 0,
                    f"[{tier}] in required heading '{hk}'" + ("" if hk in head_texts else " (heading not found)"), sev)
            if "heading_level" in k:
                lv = k["heading_level"]
                add(f"kw.level[{ph}|H{lv}]", any(l == lv and count_phrase([t], ph) for l, t in heads),
                    f"[{tier}] in at least one H{lv}", sev)
            if "density_max_pct" in k:
                d = 100.0 * n / total if total else 0.0
                add(f"kw.density[{ph}]", d <= k["density_max_pct"],
                    f"[{tier}] density {d:.2f}% (max {k['density_max_pct']}%, denominator = counted scope)", sev)
    else:
        skip("keywords", "no keywords in config")

    # Accordions
    if "qa" in cfg:
        q = cfg["qa"]; sev = q.get("severity", "mandatory")
        found_ids = [x["id"] for x in qas]
        for it in q["items"]:
            places = qa_section.get(it["id"], [])
            add(f"qa.present[{it['id']}]", len(places) == 1,
                f"accordion {it['id']} found {len(places)}x (exactly 1 required)", sev)
            if len(places) == 1:
                add(f"qa.place[{it['id']}]", places[0] == heading_key(it["section"]),
                    f"accordion {it['id']} under '{places[0]}' (required '{heading_key(it['section'])}')", sev)
        listed = {it["id"] for it in q["items"]}
        unlisted = sorted({i for i in found_ids if i not in listed})
        if not q.get("allow_unlisted", False):
            add("qa.unlisted", not unlisted, f"unapproved accordions: {unlisted}" if unlisted else "no unapproved accordions", sev)
        for x in qas:
            w = len(tokens(x["a"]))
            add(f"qa.length[{x['id']}]", w <= q["max_answer_words"], f"answer {w} words (max {q['max_answer_words']})", sev)
    else:
        skip("qa", "no accordion rules in config")

    # Paragraphs - readability PROXY only (word count, not rendered line length)
    if "paragraphs" in cfg:
        p = cfg["paragraphs"]; mx = p["max_words"]
        over = [len(tokens(x)) for x in para_list if len(tokens(x)) > mx]
        add("paragraphs.proxy", not over,
            f"{len(over)} of {len(para_list)} prose paragraphs exceed {mx} words "
            f"(readability proxy only; not proof of desktop line length)", p.get("severity", "advisory"))
    else:
        skip("paragraphs.proxy", "no paragraph threshold in config")

    # Title / meta (characters, not rendered pixel width)
    meta = metadata(md)
    for key in ("title", "meta"):
        if key in cfg:
            t, sev = cfg[key], cfg[key].get("severity", "mandatory")
            vals = meta.get(key, [])
            v = vals[0] if len(vals) == 1 else None
            add(f"{key}.locked", v is not None and " ".join(v.split()) == " ".join(t["locked"].split()),
                f"draft {key} " + ("missing (put 'SEO title:'/'Meta description:' before CONTENT START)" if not vals
                                   else "appears more than once" if len(vals) > 1
                                   else "matches locked value" if " ".join(v.split()) == " ".join(t["locked"].split())
                                   else f"differs from locked value: {v!r}"), sev)
            L = len(unicodedata.normalize("NFC", v)) if v else 0
            add(f"{key}.length", v is not None and L <= t["max_chars"],
                f"draft {key}: {L} chars (max {t['max_chars']}; characters, not pixels)", sev)
        else:
            skip(f"{key}.locked", f"no locked {key} in config")

    if any(r["status"] == "FAIL" for r in res):
        return "FAIL", res
    skipped = [r["check"] for r in res if r["status"] == "SKIP"]
    return ("PARTIAL_PASS" if skipped else "PASS"), res

def main(argv):
    if len(argv) < 3:
        print("Usage: check_draft.py DRAFT.md CONFIG.json [--json]"); return 2
    try:
        with open(argv[1], encoding="utf-8") as f:
            md = f.read()
        with open(argv[2], encoding="utf-8") as f:
            cfg = json.load(f)
    except (OSError, UnicodeDecodeError) as ex:
        print(f"RESULT: CONFIG_ERROR\ninput: {ex}"); return 2
    except json.JSONDecodeError as ex:
        print(f"RESULT: CONFIG_ERROR\nconfig JSON invalid: {ex}"); return 2
    result, res = run(md, cfg)
    if "--json" in argv:
        print(json.dumps({"result": result, "checks": res}, ensure_ascii=False, indent=1))
    else:
        for r in res:
            print(f"{r['status']:5} {r['check']}: {r['detail']}")
        fails = sum(r["status"] == "FAIL" for r in res); skips = sum(r["status"] == "SKIP" for r in res)
        print(f"RESULT: {result} (mandatory failures {fails}, not configured {skips}, rulebook "
              f"{cfg.get('rulebook', '?') if isinstance(cfg, dict) else '?'})")
        if result == "PARTIAL_PASS":
            print("NOTE: configured checks passed, but full compliance is NOT established (see SKIP lines).")
    return {"PASS": 0, "FAIL": 1, "PARTIAL_PASS": 3}.get(result, 2)

if __name__ == "__main__":
    sys.exit(main(sys.argv))