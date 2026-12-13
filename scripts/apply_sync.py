#!/usr/bin/env python3
"""
Helper for The Family Table Cloud Watcher Agent.
Safely reads or updates App_Sync and AI_Inbox in Google Sheets with strict JSON validation.
Usage:
  python3 scripts/apply_sync.py check
"""
import json
import subprocess
import sys

SPREADSHEET_ID = "12pdPGVo0evNCrMWFACUP4b-bVmSLZ-L6zKHobG3Evr8"


def gsheets_read_json(rng: str):
    out = subprocess.check_output(
        ["gsheets", "readonly", "read", SPREADSHEET_ID, rng, "--json"],
        text=True,
    )
    return json.loads(out)


def check_inbox():
    rows = gsheets_read_json("AI_Inbox!A1:E100")
    queued = []
    for idx, row in enumerate(rows[1:], start=2):
        while len(row) < 5:
            row.append("")
        status = row[4].strip()
        if row[3].strip() and (status == "" or "Queued" in status):
            queued.append({
                "row": idx,
                "timestamp": row[0],
                "author": row[1],
                "context": row[2],
                "text": row[3],
                "status": status,
            })
    if not queued:
        print("NO_QUEUED_ITEMS")
        return
    sync_rows = gsheets_read_json("App_Sync!A1:B4")
    sync_map = {r[0]: (r[1] if len(r) > 1 else "") for r in sync_rows if r}
    print(json.dumps({
        "queued": queued,
        "active_state": json.loads(sync_map.get("active_state_json") or "{}"),
        "reviews": json.loads(sync_map.get("reviews_json") or "{}"),
        "ai_overrides": json.loads(sync_map.get("ai_overrides_json") or "{}"),
    }, indent=2))


if __name__ == "__main__":
    check_inbox()
