"""
Recalculate the workbook in Microsoft Excel and compare every mapped cell with the
TypeScript model's expected values (exports/report-model.json).
"""
import json
import os
import sys
import win32com.client

path = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'docs/government-transport-financial-model.xlsx')
expected = json.load(open('exports/report-model.json', encoding='utf-8'))['expected']
cellmap = json.load(open('exports/report-xlsx-cellmap.json', encoding='utf-8'))

excel = win32com.client.DispatchEx('Excel.Application')
excel.Visible = False
excel.DisplayAlerts = False
bad = []
try:
    wb = excel.Workbooks.Open(path, 0, True)  # read-only: verification never writes the file
    excel.CalculateFull()
    for key, exp in expected.items():
        if key not in cellmap:
            bad.append(f'{key}: no cell mapped')
            continue
        sheet, cell = cellmap[key]
        got = wb.Worksheets(sheet).Range(cell).Value
        if not isinstance(got, (int, float)) or abs(got - exp) > 1e-6 * max(1, abs(exp)):
            bad.append(f'{key}: workbook {got} vs model {exp} ({sheet}!{cell})')
    errors = 0
    for ws in wb.Worksheets:
        used = ws.UsedRange.Value
        if used:
            for row in used:
                for v in row if isinstance(row, tuple) else (row,):
                    if isinstance(v, int) and v < 0 and v in (-2146826281, -2146826246, -2146826259, -2146826288, -2146826252, -2146826265):
                        errors += 1
    wb.Close(SaveChanges=False)
finally:
    excel.Quit()
if bad:
    print('\n'.join(bad[:30]))
    sys.exit(f'✗ {len(bad)} mismatches')
print(f'✓ Excel recalculation matches the model: {len(expected)} values checked, {errors} formula errors')
