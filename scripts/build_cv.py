"""Generate the English and Spanish resume PDFs from cv/cv.yaml.

Usage (from the repository root):
    .venv-cv/bin/python scripts/build_cv.py

Always writes the public PDFs (no email or phone) to public/cv/. If cv/contact.local.yaml
exists, also writes application PDFs with the contact details to cv/private/.

Requires the dependencies from cv/requirements.txt.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path
from typing import Any

from ruamel.yaml import YAML

ROOT = Path(__file__).resolve().parent.parent
CV_DIR = ROOT / "cv"
BUILD_DIR = CV_DIR / ".build"
PUBLIC_CV_DIR = ROOT / "public" / "cv"
PRIVATE_CV_DIR = CV_DIR / "private"  # git-ignored: PDFs that include email and phone
CONTACT_FILE = CV_DIR / "contact.local.yaml"  # git-ignored: email and phone
OUTPUT_NAMES = {"en": "Jonathan-Linenberg-Resume-en.pdf", "es": "Jonathan-Linenberg-CV-es.pdf"}

yaml = YAML(typ="safe")
yaml.default_flow_style = False
yaml.sort_base_mapping_type_on_output = False  # keep section order
yaml.allow_unicode = True


def localize(node: Any, lang: str) -> Any:
    """Resolve `{en: ..., es: ...}` leaves to the value for `lang`."""
    if isinstance(node, dict):
        if "en" in node and "es" in node:
            return node[lang]
        return {key: localize(value, lang) for key, value in node.items()}
    if isinstance(node, list):
        return [localize(item, lang) for item in node]
    return node


def drop_empty(entry: dict[str, Any]) -> dict[str, Any]:
    return {key: value for key, value in entry.items() if value not in (None, "")}


def dates(entry: dict[str, Any]) -> dict[str, Any]:
    if "date" in entry:
        return {"date": str(entry["date"])}
    return {
        "start_date": str(entry["start"]),
        "end_date": str(entry["end"]) if entry.get("end") else "present",
    }


def month_label(value: Any, months: list[str]) -> str:
    year, month = str(value).split("-")
    return f"{months[int(month) - 1]} {year}"


def period_label(entry: dict[str, Any], locale: dict[str, Any]) -> str:
    months = locale["abbreviations_for_months"]
    if "date" in entry:
        return month_label(entry["date"], months)
    end = month_label(entry["end"], months) if entry.get("end") else locale["present"]
    return f"{month_label(entry['start'], months)} – {end}"


def build_document(
    source: dict[str, Any],
    design: dict[str, Any],
    lang: str,
    contact: dict[str, Any] | None = None,
) -> dict[str, Any]:
    data = localize(source, lang)
    locale = design["locale"][lang]
    titles = data["sections"]

    experience = [
        drop_empty(
            {
                "company": job["company"],
                "position": job["position"],
                "location": job["location"],
                "summary": job.get("summary"),
                "highlights": job["highlights"],
                **dates(job),
            }
        )
        for job in data["experience"]
    ]
    # One line per certification keeps issuer, name and date together for parsers.
    certifications = [
        {
            "label": cert["institution"],
            "details": ", ".join(
                [
                    f"[{cert['name']}]({cert['url']})" if cert.get("url") else cert["name"],
                    period_label(cert, locale),
                ]
            ),
        }
        for cert in data["certifications"]
    ]
    education = [
        drop_empty(
            {
                "institution": item["institution"],
                "area": item["area"],
                "degree": item.get("degree"),
                "location": item["location"],
                **dates(item),
            }
        )
        for item in data["education"]
    ]
    skills = [
        {"label": group["label"], "details": ", ".join(group["items"])} for group in data["skills"]
    ]

    profile = data["profile"]
    return {
        "cv": {
            "name": profile["name"],
            "location": profile["location"],
            "website": profile["website"],
            **(contact or {}),
            "social_networks": profile["social"],
            "sections": {
                titles["summary"]: [data["summary"]],
                titles["skills"]: skills,
                titles["experience"]: experience,
                titles["education"]: education,
                titles["certifications"]: certifications,
            },
        },
        "design": design["design"],
        "locale": locale,
    }


def main() -> int:
    source = yaml.load(CV_DIR / "cv.yaml")
    design = yaml.load(CV_DIR / "design.yaml")
    rendercv = Path(sys.executable).parent / "rendercv"
    BUILD_DIR.mkdir(exist_ok=True)
    PUBLIC_CV_DIR.mkdir(parents=True, exist_ok=True)

    contact = yaml.load(CONTACT_FILE) if CONTACT_FILE.exists() else None
    if contact is None:
        print(f"note: {CONTACT_FILE.relative_to(ROOT)} not found, skipping the application PDFs")
    PRIVATE_CV_DIR.mkdir(parents=True, exist_ok=True)

    for lang, pdf_name in OUTPUT_NAMES.items():
        render(rendercv, build_document(source, design, lang), f"public-{lang}", PUBLIC_CV_DIR / pdf_name)
        if contact:
            document = build_document(source, design, lang, contact)
            render(rendercv, document, f"private-{lang}", PRIVATE_CV_DIR / pdf_name)
    return 0


def render(rendercv: Path, document: dict[str, Any], name: str, pdf_path: Path) -> None:
    document_path = BUILD_DIR / f"cv.{name}.yaml"
    with document_path.open("w", encoding="utf-8") as handle:
        yaml.dump(document, handle)
    subprocess.run(
        [
            str(rendercv),
            "render",
            str(document_path),
            "--output-folder-name",
            str(BUILD_DIR / f"output-{name}"),
            "--pdf-path",
            str(pdf_path),
            "--dont-generate-markdown",
            "--dont-generate-html",
            "--dont-generate-png",
        ],
        check=True,
    )


if __name__ == "__main__":
    raise SystemExit(main())
