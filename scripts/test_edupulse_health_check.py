#!/usr/bin/env python3
"""Unit tests for edupulse_health_check.py."""

from __future__ import annotations

import io
import json
import sys
import unittest
import urllib.error
from contextlib import redirect_stdout
from unittest.mock import MagicMock, patch

import edupulse_health_check as hc


class TestHealthCheck(unittest.TestCase):
    def test_check_endpoint_json_success(self) -> None:
        mock_resp = MagicMock()
        mock_resp.status = 200
        mock_resp.read.return_value = b'{"status":"UP"}'
        mock_resp.__enter__.return_value = mock_resp
        mock_resp.__exit__.return_value = False

        with patch("urllib.request.urlopen", return_value=mock_resp):
            ok, status, body = hc.check_endpoint("http://localhost:8081/actuator/health")

        self.assertTrue(ok)
        self.assertEqual(status, 200)
        self.assertEqual(body, {"status": "UP"})

    def test_check_endpoint_url_error(self) -> None:
        with patch("urllib.request.urlopen", side_effect=urllib.error.URLError("Connection refused")):
            ok, status, body = hc.check_endpoint("http://localhost:8081/actuator/health")

        self.assertFalse(ok)
        self.assertIsNone(status)
        self.assertIn("Connection refused", str(body))

    def test_check_endpoint_http_error(self) -> None:
        err = urllib.error.HTTPError("http://localhost:8081", 503, "Unavailable", {}, io.BytesIO())
        with patch("urllib.request.urlopen", side_effect=err):
            ok, status, _ = hc.check_endpoint("http://localhost:8081/actuator/health")

        self.assertFalse(ok)
        self.assertEqual(status, 503)

    def test_main_json_output_and_retries(self) -> None:
        side_effects = [
            (False, None, "booting"),
            (True, 200, {"status": "UP"}),
            (True, 200, "<html></html>"),
        ]
        buf = io.StringIO()
        with (
            patch.object(hc, "check_endpoint", side_effect=side_effects) as mocked,
            patch("time.sleep"),
            patch.object(sys, "argv", ["edupulse_health_check.py", "--retries", "2", "--json"]),
            redirect_stdout(buf),
        ):
            exit_code = hc.main()

        self.assertEqual(exit_code, 0)
        self.assertEqual(mocked.call_count, 3)
        payload = json.loads(buf.getvalue())
        self.assertTrue(payload["ok"])
        self.assertEqual(len(payload["checks"]), 2)


if __name__ == "__main__":
    unittest.main()
