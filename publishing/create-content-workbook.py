import argparse
import csv
import json
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation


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
            if len(row) != len(expected_headers):
                raise SystemExit(f"{tab_name}: incorrect column count")
            worksheet.append(row)

        for cell in worksheet[1]:
            cell.font = Font(bold=True)
            cell.fill = PatternFill("solid", fgColor="CBEDE6")
            field = cell.value
            column = get_column_letter(cell.column)
            width = max(18, len(field) + 5, *(len(row[cell.column - 1]) + 3 for row in rows))
            worksheet.column_dimensions[column].width = min(52, width)
            options = schema["choices"].get(field)
            if field == "section":
                options = list(dict.fromkeys(schema["pages"][tab_name].split()))
            if options:
                rule = DataValidation(type="list", formula1='"' + ",".join(options) + '"',
                                      allow_blank=True, showErrorMessage=True)
                rule.error = "Choose an option from the list."
                worksheet.add_data_validation(rule)
                rule.add(f"{column}2:{column}10000")
        worksheet.freeze_panes = "B2"
        worksheet.auto_filter.ref = worksheet.dimensions

    output = Path(args.output).expanduser().resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    workbook.save(output)
    print(f"Created {output}")


if __name__ == "__main__":
    main()
