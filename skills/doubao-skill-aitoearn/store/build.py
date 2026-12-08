"""Build the Doubao store ZIP from the same skill used for manual installs."""
import argparse
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile

STORE = Path(__file__).resolve().parent
PACKAGE = STORE.parent


def add_tree(archive, source, destination):
    for path in sorted(source.rglob("*")):
        if path.is_file() and not any(
            part.startswith(".") or part == "__pycache__"
            for part in path.relative_to(source).parts
        ):
            member = destination / path.relative_to(source)
            archive.write(path, member.as_posix())


def build(output_dir):
    manifest = json.loads((STORE / "plugin.json").read_text(encoding="utf-8"))
    filename = f"aitoearn-doubao-store-{manifest['version']}.zip"
    # Keep the existing store skill ID. The entry skill carries its own references,
    # so no path rewriting is needed when it is renamed for the store.
    entry = (PACKAGE / "SKILL.md").read_text(encoding="utf-8")
    opening, frontmatter, body = entry.split("---\n", 2)
    if opening or "\nname: aitoearn\n" not in "\n" + frontmatter:
        raise ValueError("Expected the manual aitoearn entry skill")
    entry = "---\n" + frontmatter.replace("name: aitoearn\n", "name: content-growth\n", 1)
    entry += "---\n" + body
    target = Path("skills/content-growth")

    output_dir.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=output_dir) as staging:
        artifact = Path(staging) / filename
        with ZipFile(artifact, "w", compression=ZIP_DEFLATED) as archive:
            for name in ("plugin.json", "mcp.json"):
                archive.write(STORE / name, name)
            archive.write(PACKAGE / "assets/icon.png", "com.doubao/assets/plugin-icon.png")
            archive.writestr((target / "SKILL.md").as_posix(), entry)
            for folder in ("assets", "references"):
                add_tree(archive, PACKAGE / folder, target / folder)
        artifact.replace(output_dir / filename)
    return output_dir / filename


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output_dir", type=Path)
    print(build(parser.parse_args().output_dir))
