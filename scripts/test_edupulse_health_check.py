#!/usr/bin/env python3
"""Unit tests for edupulse_health_check.py."""

from __future__ import annotations

import io
import unittest
import urllib.error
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


if __name__ == "__main__":
    unittest.main()
