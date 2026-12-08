"""Complete installation with a real channel query and at most one OAuth login."""
import argparse
import json
import sys

from check_connection import SITES, inspect_connection
from channel_query import LoginRequired, channels
from login import login


def finish(edition):
    status = inspect_connection(edition)
    if status not in {"oauth_configured", "auth_unverified", "login_required"}:
        raise RuntimeError("Connection check: " + status)
    if status != "login_required":
        try:
            return channels(edition)
        except LoginRequired:
            pass
    return login(edition)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("edition", choices=SITES)
    try:
        print(json.dumps({"platforms": finish(parser.parse_args().edition)}, ensure_ascii=False))
    except LoginRequired:
        sys.exit("默认连接仍需要授权，渠道验证失败。")
    except (OSError, RuntimeError, ValueError, KeyError) as error:
        sys.exit(str(error))
