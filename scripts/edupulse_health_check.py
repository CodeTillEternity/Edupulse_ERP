#!/usr/bin/env python3
"""EduPulse ERP local & deployment health-check utility."""

from __future__ import annotations

import argparse
import json
import sys
import time
import urllib.error
import urllib.request
from typing import Any


def check_endpoint(url: str, timeout: float = 5.0) -> tuple[bool, int | None, Any]:
    """Perform an HTTP GET request and return (ok, status_code, payload_or_error)."""
    req = urllib.request.Request(url, headers={"Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            try:
                body: Any = json.loads(raw)
            except json.JSONDecodeError:
                body = raw[:200]
            return 200 <= resp.status < 400, resp.status, body
    except urllib.error.HTTPError as exc:
        return False, exc.code, str(exc)
    except urllib.error.URLError as exc:
        return False, None, str(exc.reason)


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify EduPulse ERP backend and frontend availability.")
    parser.add_argument("--backend", default="http://localhost:8081", help="Backend base URL")
    parser.add_argument("--frontend", default="http://localhost:5173", help="Frontend base URL")
    parser.add_argument("--timeout", type=float, default=5.0, help="Request timeout in seconds")
    parser.add_argument("--retries", type=int, default=1, help="Number of attempts per endpoint")
    parser.add_argument("--json", action="store_true", help="Emit results as JSON")
    args = parser.parse_args()

    targets = [
        ("Backend Health", f"{args.backend.rstrip('/')}/actuator/health"),
        ("Frontend App", args.frontend.rstrip("/")),
    ]

    attempts = max(1, args.retries)
    all_ok = True
    results = []
    for name, url in targets:
        ok, status, detail = False, None, None
        for attempt in range(attempts):
            ok, status, detail = check_endpoint(url, timeout=args.timeout)
            if ok:
                break
            if attempt + 1 < attempts:
                time.sleep(0.5)
        results.append({"name": name, "url": url, "ok": ok, "status": status, "detail": detail})
        if not ok:
            all_ok = False

    if args.json:
        print(json.dumps({"ok": all_ok, "checks": results}, indent=2))
    else:
        for item in results:
            state = "OK" if item["ok"] else "FAIL"
            print(f"[{state}] {item['name']} ({item['url']}) -> status={item['status']} detail={item['detail']}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main())
