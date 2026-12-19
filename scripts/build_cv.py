"""Generate the English and Spanish resume PDFs from cv/cv.yaml.

Usage (from the repository root):
    .venv-cv/bin/python scripts/build_cv.py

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


def build_document(source: dict[str, Any], design: dict[str, Any], lang: str) -> dict[str, Any]:
    data = localize(source, lang)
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
    certifications = [
        drop_empty(
            {
                "institution": cert["institution"],
                "area": f"[{cert['name']}]({cert['url']})" if cert.get("url") else cert["name"],
                **dates(cert),
            }
        )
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
            "social_networks": profile["social"],
            "sections": {
                titles["summary"]: [data["summary"]],
                titles["experience"]: experience,
                titles["certifications"]: certifications,
                titles["education"]: education,
                titles["skills"]: skills,
            },
        },
        "design": design["design"],
        "locale": design["locale"][lang],
    }


def main() -> int:
    source = yaml.load(CV_DIR / "cv.yaml")
    design = yaml.load(CV_DIR / "design.yaml")
    rendercv = Path(sys.executable).parent / "rendercv"
    BUILD_DIR.mkdir(exist_ok=True)
    PUBLIC_CV_DIR.mkdir(parents=True, exist_ok=True)

    for lang, pdf_name in OUTPUT_NAMES.items():
        document_path = BUILD_DIR / f"cv.{lang}.yaml"
        with document_path.open("w", encoding="utf-8") as handle:
            yaml.dump(build_document(source, design, lang), handle)
        subprocess.run(
            [
                str(rendercv),
                "render",
                str(document_path),
                "--output-folder-name",
                str(BUILD_DIR / f"output-{lang}"),
                "--pdf-path",
                str(PUBLIC_CV_DIR / pdf_name),
                "--dont-generate-markdown",
                "--dont-generate-html",
                "--dont-generate-png",
            ],
            check=True,
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
