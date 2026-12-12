# Security

Run conversions from a trusted working directory on a local filesystem supporting hard links and atomic rename. Keep the source and destination under your control and avoid concurrent modifications to either tree or its ancestors. Node's portable filesystem APIs cannot isolate path operations from an actor who can concurrently rename or replace ancestor directories. Use separate destinations for concurrent runs.

The package stages output next to its destination in a temporary directory, then installs each complete file atomically. The batch attempts to roll back installed files and restores replaced originals on handled failures. Process termination, power loss and filesystem failure can interrupt rollback. If rollback fails, use the reported staging path to locate the recovery copy. Avoid deleting that directory before inspecting it.

File and directory reports contain filenames and status codes. Filenames may be sensitive. Detailed text conversion reports include text fragments and are intended for in-memory use. The package performs no telemetry or runtime network requests.

Report vulnerabilities privately to the repository owner through GitHub. Include synthetic reproduction data and redact private paths.
