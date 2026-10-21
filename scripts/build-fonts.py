"""Create the small self-hosted SF Pro files used by the site.

Run after cloning the source repository into vendor/San-Francisco-Pro-Fonts:
    uv run --with fonttools --with brotli python scripts/build-fonts.py
"""

from pathlib import Path

from fontTools.subset import main as subset


root = Path(__file__).resolve().parents[1]
source = root / "vendor" / "San-Francisco-Pro-Fonts"
output = root / "assets" / "fonts" / "sf-pro"
output.mkdir(parents=True, exist_ok=True)

# Latin, Latin Extended, common punctuation/currency, and arrows used in content.
unicodes = "U+0000-024F,U+1E00-1EFF,U+2000-206F,U+20AC,U+2122,U+2190-21FF"
faces = (
    "SF-Pro.ttf",
    "SF-Pro-Italic.ttf",
)

for face in faces:
    source_file = source / face
    if not source_file.is_file():
        raise SystemExit(f"Missing source font: {source_file}")
    destination = output / face.replace(".ttf", ".woff2")
    subset(
        [
            str(source_file),
            f"--output-file={destination}",
            "--flavor=woff2",
            f"--unicodes={unicodes}",
            "--layout-features=*",
        ]
    )
    print(f"{destination.relative_to(root)}: {destination.stat().st_size:,} bytes")
