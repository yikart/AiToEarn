"""Inspect the selected Codex MCP connection without exposing raw CLI output."""

import argparse
import json
import subprocess
import sys


SITES = {
    "cn": ("aitoearn-cn", "https://aitoearn.cn/api/ai/agent/mcp"),
    "ai": ("aitoearn", "https://aitoearn.ai/api/ai/agent/mcp"),
}


def connection_status(servers, edition):
    if not isinstance(servers, list) or any(
        not isinstance(item, dict) or not isinstance(item.get("name"), str)
        for item in servers
    ):
        return "unverified"

    name, url = SITES[edition]
    matches = [item for item in servers if item["name"] == name]
    if not matches:
        return "missing"
    if len(matches) != 1:
        return "unverified"

    server = matches[0]
    if server.get("enabled") is False:
        return "disabled"
    if server.get("enabled") is not True:
        return "unverified"

    transport = server.get("transport")
    if not isinstance(transport, dict):
        return "unverified"
    if transport.get("type") != "streamable_http" or transport.get("url") != url:
        return "configuration_mismatch"

    # A header provider may supply credentials even when its value is dynamic.
    header_fields = ("http_headers", "env_http_headers", "http_headers_helper", "bearer_token_env_var")
    if any(transport.get(field) for field in header_fields):
        return "custom_auth"
    auth = server.get("auth_status")
    if not isinstance(auth, str):
        return "auth_unverified"
    auth = auth.replace("_", "").lower()
    if auth == "bearertoken":
        return "custom_auth"
    if auth == "oauth":
        return "oauth_configured"
    if auth == "notloggedin":
        return "login_required"
    return "auth_unverified"


def inspect_connection(edition):
    try:
        result = subprocess.run(
            ["codex", "mcp", "list", "--json"],
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            check=True,
            timeout=30,
        )
        return connection_status(json.loads(result.stdout), edition)
    except (OSError, subprocess.SubprocessError, ValueError):
        return "unverified"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("edition", choices=SITES)
    args = parser.parse_args()
    status = inspect_connection(args.edition)
    print(status)
    return 1 if status == "unverified" else 0


if __name__ == "__main__":
    sys.exit(main())
