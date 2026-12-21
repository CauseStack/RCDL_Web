import argparse
import csv
import json
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(
        description="Create one Excel workbook containing every RCDL CSV tab."
    )
    parser.add_argument(
        "output",
        nargs="?",
        default=str(root.parent / "RCDL-content.xlsx"),
        help="Workbook path (default: beside the repository)",
    )
    args = parser.parse_args()

    schema = json.loads((root / "publishing/content-schema.json").read_text(encoding="utf-8"))
    sheets = root / "publishing/sheets"
    workbook = Workbook()
    workbook.remove(workbook.active)

    for tab_name, expected_headers in schema["headers"].items():
        csv_path = sheets / f"{tab_name}.csv"
        if not csv_path.exists():
            raise SystemExit(f"Missing CSV template: {csv_path}")

        with csv_path.open(encoding="utf-8-sig", newline="") as handle:
            rows = list(csv.reader(handle))
        if not rows or rows[0] != expected_headers:
            raise SystemExit(f"{tab_name}.csv headers do not match publishing/content-schema.json")

        worksheet = workbook.create_sheet(title=tab_name)
        for row in rows:
            worksheet.append(row)

        for cell in worksheet[1]:
            cell.font = Font(bold=True)
        worksheet.freeze_panes = "A2"
        worksheet.auto_filter.ref = worksheet.dimensions

    output = Path(args.output).expanduser().resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    workbook.save(output)
    print(f"Created {output}")


if __name__ == "__main__":
    main()
