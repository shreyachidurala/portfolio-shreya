import json
from pathlib import Path

p = Path(r"C:\Users\ROHIT\.grok\agent-host-daemon\projects\C-Users-ROHIT-Downloads-New-folder-6-new-portfolio\agent-transcripts\bd265cb6-3231-4bee-9f98-033efcd8b619\bd265cb6-3231-4bee-9f98-033efcd8b619.jsonl")
for line in p.read_text(encoding="utf-8").splitlines():
    if "split-story" not in line or "StrReplace" not in line:
        continue
    if "old_string" in line and "split-story-pin" in line and "new_string" not in line[:500]:
        continue
    data = json.loads(line)
    for block in data.get("message", {}).get("content", []):
        if block.get("name") == "StrReplace":
            ns = block["input"].get("new_string", "")
            if "split-story" in ns and "Pantene" in ns:
                print(ns[:8000])
                raise SystemExit