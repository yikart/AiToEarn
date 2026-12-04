"""Generate Qianwen desktop's custom MCP import JSON from public OAuth metadata."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit


def https_endpoint(metadata, field):
    value = metadata.get(field)
    url = urlsplit(value) if isinstance(value, str) else None
    if not url or url.scheme != "https" or not url.hostname or url.username is not None or url.fragment:
        raise ValueError(f"Invalid HTTPS {field}")
    return value


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--edition", required=True, choices=["cn", "ai"])
    parser.add_argument("--metadata", required=True, type=Path,
                        help="Authorization server metadata discovered for the selected edition")
    parser.add_argument("--client-id", required=True, help="Registered Qianwen public client ID")
    args = parser.parse_args()
    try:
        metadata = json.loads(args.metadata.read_text(encoding="utf-8"))
        if not isinstance(metadata, dict) or not args.client_id.strip():
            raise ValueError("Expected metadata object and registered public client ID")
        config = {
            "type": "streamable_http",
            "url": f"https://aitoearn.{args.edition}/api/ai/agent/mcp",
            "executionMode": "gateway",
            "credentialType": "oauth",
            "authConfig": {
                "authorizationUrl": https_endpoint(metadata, "authorization_endpoint"),
                "tokenUrl": https_endpoint(metadata, "token_endpoint"),
                "clientId": args.client_id.strip(),
                "tokenEndpointAuthMethod": "none",
                "scopes": ["mcp", "offline_access"],
            },
        }
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")
    name = "aitoearn-cn" if args.edition == "cn" else "aitoearn"
    print(json.dumps({"mcpServers": {name: config}}, indent=2))


if __name__ == "__main__":
    main()
