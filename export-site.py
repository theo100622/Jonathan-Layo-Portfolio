"""Create a fresh GitHub Pages directory with this portfolio's public files."""

from argparse import ArgumentParser
from pathlib import Path
import re
from shutil import copy2


SOURCE = Path(__file__).resolve().parent
PAGES = ("index", "about", "education", "skills", "projects", "reports",
         "activities", "certificates", "experience", "resume", "contact", "404")
STYLES = ("variables", "layout", "components", "collections", "responsive")
SCRIPTS = ("theme", "icons", "config", "data", "layout", "navigation",
           "search", "collections", "preview", "main")
FONTS = ("inter", "plus-jakarta-sans")
IMAGE_TYPES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".svg"}
DOCUMENT_TYPES = IMAGE_TYPES | {".pdf", ".docx", ".pptx"}


def runtime_files():
    yield from (Path(page + ".html") for page in PAGES)
    yield Path("favicon.svg")
    yield from (Path("assets/css", style + ".css") for style in STYLES)
    yield from (Path("assets/js", script + ".js") for script in SCRIPTS)
    yield Path("assets/js/lucide-LICENSE.txt")
    for font in FONTS:
        yield Path("assets/fonts", font + ".woff2")
        yield Path("assets/fonts", font + "-LICENSE.txt")


def ramila_files():
    for directory, extensions in (("images", IMAGE_TYPES), ("documents", DOCUMENT_TYPES)):
        folder = SOURCE / "assets" / directory / "ramila"
        for file in folder.rglob("*"):
            if file.is_file() and file.suffix.lower() in extensions and file.resolve().is_relative_to(folder):
                yield file.relative_to(SOURCE)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Path to a new export directory")
    parser.add_argument("--base-path", default="/", help="Hosting path for the 404 page, such as /ramila-portfolio/")
    args = parser.parse_args()
    if not re.fullmatch(r"/(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*/)*", args.base_path):
        parser.error("--base-path must be an absolute site path ending in a slash")

    output = args.output.resolve()
    if output.exists():
        parser.error("The export directory must be new.")
    if output.is_relative_to(SOURCE / "assets"):
        parser.error("Choose an export directory outside the source assets.")
    output.mkdir(parents=True)
    for relative in (*runtime_files(), *ramila_files()):
        target = output / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        if relative == Path("404.html"):
            html = (SOURCE / relative).read_text(encoding="utf-8")
            target.write_text(html.replace('<base href="./">', f'<base href="{args.base_path}">'),
                              encoding="utf-8", newline="\n")
        else:
            copy2(SOURCE / relative, target)
    (output / ".nojekyll").touch()
    print(f"Exported static portfolio to {output}")


if __name__ == "__main__":
    main()
