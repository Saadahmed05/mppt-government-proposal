"""
Build docs/government-transport-financial-model.xlsx from exports/report-model.json.
Every projected number is a formula over the Assumptions sheet and the observed
inputs (blue cells). scripts/report/verify-xlsx.py recalculates it in Excel and
checks it against the TypeScript model.
"""
import json
import sys
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.utils import get_column_letter

data = json.load(open('exports/report-model.json', encoding='utf-8'))
OUT = sys.argv[1] if len(sys.argv) > 1 else 'docs/government-transport-financial-model.xlsx'
A = data['A']
STATES = data['STATES']
KEYS = data['STATE_KEYS']
SHEET = {'AP': 'Andhra Pradesh', 'TG': 'Telangana', 'KA': 'Karnataka', 'TN': 'Tamil Nadu'}
SCEN = [('conservative', 'Conservative', 'yield_c'), ('base', 'Base', 'yield_b'), ('optimistic', 'Optimistic', 'yield_o')]

NAVY = '12305A'
HEAD = Font(bold=True, color='FFFFFF')
HEAD_FILL = PatternFill('solid', fgColor=NAVY)
INPUT = Font(color='1F4FD1', bold=True)
INPUT_FILL = PatternFill('solid', fgColor='FFF7DC')
TITLE = Font(bold=True, size=14, color=NAVY)
NOTE = Font(italic=True, size=9, color='5D6B80')
thin = Side(style='thin', color='D9DEE6')
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
CR = '#,##0.00'

wb = Workbook()
names = {}


def define(name, ref):
    names[name] = ref
    wb.defined_names[name] = DefinedName(name, attr_text=ref)


def header(ws, row, cols, start=1):
    for i, c in enumerate(cols):
        cell = ws.cell(row=row, column=start + i, value=c)
        cell.font, cell.fill, cell.border = HEAD, HEAD_FILL, BOX
        cell.alignment = Alignment(wrap_text=True, vertical='center')


def widths(ws, w):
    for i, v in enumerate(w, start=1):
        ws.column_dimensions[get_column_letter(i)].width = v


def inp(cell, value):
    cell.value = value
    cell.font, cell.fill, cell.border = INPUT, INPUT_FILL, BOX


# ── 1. Assumptions ──
ws = wb.active
ws.title = 'Assumptions'
ws['A1'] = 'Transit four-state financial model — assumptions and proposed commercial terms'
ws['A1'].font = TITLE
ws['A2'] = 'Blue cells on a cream background are inputs and can be edited. Every other number in this workbook is a formula. Projections are illustrative, not actual revenue.'
ws['A2'].font = NOTE
header(ws, 4, ['ID', 'Assumption', 'Conservative', 'Base / value', 'Optimistic', 'Unit', 'Basis', 'Named range'])
r = 5
scalar = [
    ('A-03', 'Ad slots shown per digital journey', 'adSlotsPerJourney', 'slots'),
    ('A-04', 'Days per year', 'daysPerYear', 'days'),
    ('A-05', 'Agency / sales commission', 'agencyCommission', 'share of gross'),
    ('A-06', 'Ad-serving technology, verification and fraud filtering', 'adTechCost', 'share of gross'),
    ('A-07', 'Refunds, make-goods and bad debt', 'refundsMakeGoods', 'share of gross'),
    ('A-08', 'GST on advertising (charged on top; pass-through)', 'gstRate', 'rate'),
    ('P-01', 'Government / corporation share of net distributable revenue (proposed, up to)', 'govShare', 'share'),
    ('P-02', 'Transit share of net distributable revenue (proposed)', 'mpptShare', 'share'),
    ('A-09', 'Journeys per rider per day', 'tripsPerRider', 'journeys'),
    ('A-10', 'Daily ÷ monthly active users', 'dauToMau', 'ratio'),
    ('A-11', 'Cloud, maps and OTP cost per monthly active user', 'cloudPerMauMonth', '₹ per MAU per month'),
    ('A-12', 'Email e-ticket cost per digital journey', 'emailPerJourney', '₹ per journey'),
    ('A-13', 'Collection and payment-gateway charges on advertiser billings', 'gatewayOnBillings', 'share of gross'),
    ('A-14', 'Core platform engineering (shared)', 'coreEngineeringCr', '₹ crore per year'),
    ('A-15', 'Shared operations, maintenance, security, compliance', 'sharedOpsCr', '₹ crore per year'),
    ('A-16', 'Per-state integration and account team', 'stateIntegrationCr', '₹ crore per state per year'),
    ('A-17', 'Per-state customer support', 'stateSupportCr', '₹ crore per state per year'),
    ('A-18', 'Per-state marketing', 'stateMarketingCr', '₹ crore per state per year'),
    ('A-19', 'Per-state advertiser sales team', 'stateSalesCr', '₹ crore per state per year'),
    ('A-20', 'Corporate income tax on positive Transit profit', 'taxRate', 'rate'),
    ('A-21', 'One-time platform build and two pilots (year 0)', 'upfrontCr', '₹ crore'),
    ('A-22', 'Incremental new paid student passes per state per month', 'incrementalPaidPasses', 'passes per month'),
    ('A-23', 'Other eligible pass transactions (incremental)', 'otherPassRevenueCr', '₹ crore per year'),
    ('A-24', 'Commercial partnerships outside advertising', 'partnershipsCr', '₹ crore per year'),
]
basis = {a['id']: a['basis'] for a in data['ASSUMPTIONS']}
for y in (1, 2, 3):
    ws.cell(row=r, column=1, value='A-01')
    ws.cell(row=r, column=2, value=f'Digital adoption, year {y} after statewide go-live')
    inp(ws.cell(row=r, column=4), A['adoption'][y - 1])
    ws.cell(row=r, column=6, value='share of daily journeys')
    ws.cell(row=r, column=7, value=basis['A-01'])
    ws.cell(row=r, column=8, value=f'adopt_y{y}')
    define(f'adopt_y{y}', f"Assumptions!$D${r}")
    r += 1
ws.cell(row=r, column=1, value='A-02')
ws.cell(row=r, column=2, value='Advertising revenue per digital journey (yield)')
for col, key, nm in ((3, 'conservative', 'yield_c'), (4, 'base', 'yield_b'), (5, 'optimistic', 'yield_o')):
    inp(ws.cell(row=r, column=col), A['yieldPerJourney'][key])
    define(nm, f"Assumptions!${get_column_letter(col)}${r}")
ws.cell(row=r, column=6, value='₹ per digital journey')
ws.cell(row=r, column=7, value=basis['A-02'])
ws.cell(row=r, column=8, value='yield_c / yield_b / yield_o')
r += 1
for aid, label, key, unit in scalar:
    ws.cell(row=r, column=1, value=aid)
    ws.cell(row=r, column=2, value=label)
    inp(ws.cell(row=r, column=4), A[key])
    ws.cell(row=r, column=6, value=unit)
    ws.cell(row=r, column=7, value=basis.get(aid, ''))
    ws.cell(row=r, column=8, value=key)
    define(key, f"Assumptions!$D${r}")
    r += 1
ws.cell(row=r + 1, column=2, value='Total deduction rate (A-05 + A-06 + A-07)')
ws.cell(row=r + 1, column=4, value='=agencyCommission+adTechCost+refundsMakeGoods')
define('dedRate', f"Assumptions!$D${r + 1}")
ws.cell(row=r + 2, column=2, value='Per-state fixed Transit cost (A-16 to A-19)')
ws.cell(row=r + 2, column=4, value='=stateIntegrationCr+stateSupportCr+stateMarketingCr+stateSalesCr')
define('stateFixed', f"Assumptions!$D${r + 2}")
ws.cell(row=r + 3, column=2, value='Number of states sharing the core')
ws.cell(row=r + 3, column=4, value=len(KEYS))
define('nStates', f"Assumptions!$D${r + 3}")
widths(ws, [8, 58, 14, 14, 14, 24, 90, 22])
for row in ws.iter_rows(min_row=5, max_row=r + 3):
    for c in row:
        c.alignment = Alignment(wrap_text=True, vertical='top')
ws.freeze_panes = 'A5'

# ── 2–5. State sheets ──
STATE_ROW0 = 8  # first data row
cols = ['Year', 'Scenario', 'Adoption', 'Yield ₹/journey', 'Digital journeys/day (lakh)', 'Gross collections excl. GST (₹ Cr)', 'GST pass-through (₹ Cr)', 'Deductions (₹ Cr)', 'Net distributable (₹ Cr)', 'Government 40% (₹ Cr)', 'Transit 60% (₹ Cr)', 'MAU (lakh)', 'Cloud, maps, OTP (₹ Cr)', 'Email (₹ Cr)', 'Gateway (₹ Cr)', 'State team (₹ Cr)', 'Shared costs allocated (₹ Cr)', 'Transit opex (₹ Cr)', 'Transit operating profit (₹ Cr)', 'Tax (₹ Cr)', 'Transit profit after tax (₹ Cr)']
ev_by = {e['id']: e for e in data['EVIDENCE']}
for k in KEYS:
    s = wb.create_sheet(SHEET[k])
    st = STATES[k]
    e = ev_by[st['evidence']]
    s['A1'] = f"{st['name']} — {st['corp']}: advertising revenue, shares and Transit P&L"
    s['A1'].font = TITLE
    s['A3'] = 'Daily passenger journeys (lakh)'
    inp(s['C3'], st['journeysLakh'])
    define(f'journeys_{k}', f"'{SHEET[k]}'!$C$3")
    s['D3'] = f"{st['evidence']}: {e['source']} — {e['location']} ({e['period']}); {e['type']}"
    s['D3'].font = NOTE
    s['A4'] = 'Year = years after statewide go-live. Streams 2–6 (student passes, other passes, partnerships) are ₹0 — see their sheets. Sponsored campaigns are inside the yield.'
    s['A4'].font = NOTE
    header(s, 7, cols)
    r = STATE_ROW0
    for y in (1, 2, 3):
        for key, label, yname in SCEN:
            f = {
                'A': y, 'B': label, 'C': f'=adopt_y{y}', 'D': f'={yname}',
                'E': f'=$C$3*C{r}',
                'F': f'=E{r}*100000*D{r}*daysPerYear/10000000',
                'G': f'=F{r}*gstRate', 'H': f'=F{r}*dedRate', 'I': f'=F{r}-H{r}',
                'J': f'=I{r}*govShare', 'K': f'=I{r}*mpptShare',
                'L': f'=E{r}/tripsPerRider/dauToMau',
                'M': f'=L{r}*100000*cloudPerMauMonth*12/10000000',
                'N': f'=E{r}*100000*emailPerJourney*daysPerYear/10000000',
                'O': f'=F{r}*gatewayOnBillings', 'P': '=stateFixed',
                'Q': '=(coreEngineeringCr+sharedOpsCr)/nStates',
                'R': f'=SUM(M{r}:Q{r})', 'S': f'=K{r}-R{r}', 'T': f'=MAX(0,S{r})*taxRate', 'U': f'=S{r}-T{r}',
            }
            for col, v in f.items():
                c = s[f'{col}{r}']
                c.value = v
                c.border = BOX
                if col not in 'AB':
                    c.number_format = '0%' if col == 'C' else ('0.00' if col == 'D' else CR)
            r += 1
    widths(s, [7, 14] + [15] * 19)
    s.freeze_panes = 'C8'


def srow(y, key):
    return STATE_ROW0 + (y - 1) * 3 + [k for k, _, _ in SCEN].index(key)


def across(col, y, key):
    return '+'.join(f"'{SHEET[k]}'!{col}{srow(y, key)}" for k in KEYS)


# ── 6. Advertising Revenue ──
s = wb.create_sheet('Advertising Revenue')
s['A1'] = 'Advertising revenue (Stream 1): gross collections excl. GST, ₹ crore a year'
s['A1'].font = TITLE
header(s, 3, ['State', 'Year', 'Conservative', 'Base', 'Optimistic'])
r = 4
for k in KEYS:
    for y in (1, 2, 3):
        s.cell(row=r, column=1, value=SHEET[k])
        s.cell(row=r, column=2, value=y)
        for i, (key, _, _) in enumerate(SCEN):
            c = s.cell(row=r, column=3 + i, value=f"='{SHEET[k]}'!F{srow(y, key)}")
            c.number_format = CR
        r += 1
r += 1
s.cell(row=r, column=1, value='City projections, year 3 (subsets of state totals — never add to them)').font = Font(bold=True, color=NAVY)
r += 1
header(s, r, ['State', 'City', 'Daily journeys (lakh)', 'Ridership basis', 'Gross: conservative', 'Gross: base', 'Gross: optimistic', 'Government 40% (base)', 'Transit 60% (base)', 'Evidence'])
city_rows = {}
for i, cty in enumerate(data['CITIES']):
    r += 1
    city_rows[i] = r
    s.cell(row=r, column=1, value=SHEET[cty['state']])
    s.cell(row=r, column=2, value=cty['name'])
    if cty['journeysLakh'] is None:
        s.cell(row=r, column=3, value='Not publicly verified')
    else:
        inp(s.cell(row=r, column=3), round(cty['journeysLakh'], 6))
    s.cell(row=r, column=4, value=cty['journeysBasis'])
    for j, yname in enumerate(('yield_c', 'yield_b', 'yield_o')):
        c = s.cell(row=r, column=5 + j, value=f'=IF(ISNUMBER(C{r}),C{r}*adopt_y3*100000*{yname}*daysPerYear/10000000,"—")')
        c.number_format = CR
    s.cell(row=r, column=8, value=f'=IF(ISNUMBER(F{r}),F{r}*(1-dedRate)*govShare,"—")').number_format = CR
    s.cell(row=r, column=9, value=f'=IF(ISNUMBER(F{r}),F{r}*(1-dedRate)*mpptShare,"—")').number_format = CR
    s.cell(row=r, column=10, value=', '.join(cty['evidence']))
widths(s, [16, 34, 18, 48, 16, 16, 16, 18, 16, 16])

# ── 7. Student Pass Revenue ──
s = wb.create_sheet('Student Pass Revenue')
s['A1'] = 'Student pass revenue (Stream 2): only genuinely new paid passes count'
s['A1'].font = TITLE
s['A2'] = 'Existing free and concession passes are already reimbursed or paid; moving them online is not new revenue. Inputs are 0 until each corporation shares a pass baseline.'
s['A2'].font = NOTE
header(s, 4, ['State', 'New paid passes per month (A-22)', 'Average pass price (₹/month)', 'Incremental revenue (₹ Cr/yr)'])
for i, k in enumerate(KEYS):
    r = 5 + i
    s.cell(row=r, column=1, value=SHEET[k])
    s.cell(row=r, column=2, value='=incrementalPaidPasses')
    inp(s.cell(row=r, column=3), 0)
    s.cell(row=r, column=4, value=f'=B{r}*C{r}*12/10000000').number_format = CR
s.cell(row=10, column=1, value='Total')
s.cell(row=10, column=4, value='=SUM(D5:D8)').number_format = CR
widths(s, [18, 30, 28, 28])

# ── 8. Other Commercial Revenue ──
s = wb.create_sheet('Other Commercial Revenue')
s['A1'] = 'Other commercial revenue (Streams 3–6)'
s['A1'].font = TITLE
header(s, 3, ['Stream', 'Value (₹ Cr/yr, all states)', 'Treatment'])
rows = [
    ('3. Other eligible pass transactions', '=otherPassRevenueCr', 'A-23: online sales of existing passes are not new revenue'),
    ('4. Sponsored campaigns', 0, 'Sold from the same ad slots — included in Advertising Revenue, not added again'),
    ('5. Commercial partnerships', '=partnershipsCr', 'A-24: none secured'),
    ('6. Other verifiable opportunities', 0, 'None verified'),
]
for i, (a, b, c) in enumerate(rows):
    s.cell(row=4 + i, column=1, value=a)
    s.cell(row=4 + i, column=2, value=b).number_format = CR
    s.cell(row=4 + i, column=3, value=c)
s.cell(row=9, column=1, value='Total')
s.cell(row=9, column=2, value='=SUM(B4:B7)').number_format = CR
widths(s, [36, 26, 80])

# ── 9. Government and Transit Revenue Split ──
s = wb.create_sheet('Govt and Transit Revenue Split')
s['A1'] = 'Government and Transit revenue split — year 3 (proposed terms, not agreed)'
s['A1'].font = TITLE
s['A2'] = 'Option A (used throughout): 40% / 60% of net distributable revenue. Option B (alternative): 40% of gross to the corporation; Transit bears all deductions.'
s['A2'].font = NOTE
header(s, 4, ['State', 'Scenario', 'Gross', 'Deductions', 'Net distributable', 'Govt (A)', 'Transit (A)', 'Govt (B: % of gross)', 'Transit (B)'])
r = 5
for k in KEYS:
    for key, label, _ in SCEN:
        sr = srow(3, key)
        sh = f"'{SHEET[k]}'"
        vals = [SHEET[k], label, f'={sh}!F{sr}', f'={sh}!H{sr}', f'={sh}!I{sr}', f'={sh}!J{sr}', f'={sh}!K{sr}', f'=C{r}*govShare', f'=C{r}-H{r}-D{r}']
        for j, v in enumerate(vals):
            c = s.cell(row=r, column=1 + j, value=v)
            if j >= 2:
                c.number_format = CR
        r += 1
widths(s, [18, 14] + [16] * 7)

# ── 10. Transit Operating Expenses ──
s = wb.create_sheet('Transit Operating Expenses')
s['A1'] = 'Transit operating expenses by state and year (base scenario; gateway charges vary by scenario)'
s['A1'].font = TITLE
header(s, 3, ['State', 'Year', 'Cloud, maps, OTP', 'Email', 'Gateway', 'State team', 'Shared allocated', 'Total opex'])
r = 4
for k in KEYS:
    for y in (1, 2, 3):
        sr = srow(y, 'base')
        sh = f"'{SHEET[k]}'"
        s.cell(row=r, column=1, value=SHEET[k])
        s.cell(row=r, column=2, value=y)
        for j, col in enumerate('MNOPQR'):
            s.cell(row=r, column=3 + j, value=f'={sh}!{col}{sr}').number_format = CR
        r += 1
widths(s, [18, 8] + [18] * 6)

# ── 11. Profitability ──
s = wb.create_sheet('Profitability')
s['A1'] = 'Transit profitability — four states consolidated (tax computed state by state)'
s['A1'].font = TITLE
header(s, 3, ['Year', 'Scenario', 'Transit revenue (60%)', 'Opex', 'Operating profit', 'Tax', 'Profit after tax'])
r = 4
pat_rows = {}
for y in (1, 2, 3):
    for key, label, _ in SCEN:
        s.cell(row=r, column=1, value=y)
        s.cell(row=r, column=2, value=label)
        for j, col in enumerate('KRSTU'):
            s.cell(row=r, column=3 + j, value='=' + across(col, y, key)).number_format = CR
        pat_rows[(y, key)] = r
        r += 1
r += 1
s.cell(row=r, column=1, value='Break-even yield per digital journey (₹), base costs').font = Font(bold=True, color=NAVY)
be_rows = {}
for y in (1, 2, 3):
    r += 1
    num = '+'.join(f"('{SHEET[k]}'!R{srow(y, 'base')}-'{SHEET[k]}'!O{srow(y, 'base')})" for k in KEYS)
    dj = '+'.join(f"'{SHEET[k]}'!E{srow(y, 'base')}" for k in KEYS)
    s.cell(row=r, column=1, value=f'Year {y}')
    c = s.cell(row=r, column=3, value=f'=({num})*10000000/(({dj})*100000*daysPerYear*((1-dedRate)*mpptShare-gatewayOnBillings))')
    c.number_format = '0.000'
    be_rows[y] = r
r += 2
s.cell(row=r, column=1, value='Cumulative cash after year 3 including the upfront investment (₹ Cr)').font = Font(bold=True, color=NAVY)
cash_rows = {}
for key, label, _ in SCEN:
    r += 1
    s.cell(row=r, column=1, value=label)
    c = s.cell(row=r, column=3, value=f"=-upfrontCr+G{pat_rows[(1, key)]}+G{pat_rows[(2, key)]}+G{pat_rows[(3, key)]}")
    c.number_format = CR
    cash_rows[key] = r
widths(s, [16, 14, 20, 16, 18, 14, 18])

# ── 12. Scenario Analysis ──
s = wb.create_sheet('Scenario Analysis')
s['A1'] = 'Sensitivity: consolidated year-3 Transit operating profit (₹ Cr) by adoption (rows) and yield (columns)'
s['A1'].font = TITLE
s['A2'] = '=CONCATENATE("Total daily journeys, four states (lakh): ",TEXT(' + '+'.join(f'journeys_{k}' for k in KEYS) + ',"0.00"))'
s['A2'].font = NOTE
tot = '(' + '+'.join(f'journeys_{k}' for k in KEYS) + ')'
s.cell(row=4, column=1, value='Adoption \\ Yield (₹)').font = Font(bold=True)
for j, yv in enumerate(data['SENS_YIELD']):
    inp(s.cell(row=4, column=2 + j), yv)
for i, ad in enumerate(data['SENS_ADOPTION']):
    rr = 5 + i
    inp(s.cell(row=rr, column=1), ad)
    s.cell(row=rr, column=1).number_format = '0%'
    for j in range(len(data['SENS_YIELD'])):
        cl = get_column_letter(2 + j)
        dj = f'({tot}*$A{rr}*100000)'
        gross = f'({dj}*{cl}$4*daysPerYear/10000000)'
        f = (f'={gross}*(1-dedRate)*mpptShare-({dj}/tripsPerRider/dauToMau*cloudPerMauMonth*12/10000000'
             f'+{dj}*emailPerJourney*daysPerYear/10000000+{gross}*gatewayOnBillings+nStates*stateFixed+coreEngineeringCr+sharedOpsCr)')
        s.cell(row=rr, column=2 + j, value=f).number_format = CR
widths(s, [22, 14, 14, 14, 14])

# ── 13. Consolidated Summary ──
s = wb.create_sheet('Consolidated Summary')
s['A1'] = 'Consolidated four-state opportunity (illustrative projections, not actual revenue)'
s['A1'].font = TITLE
header(s, 3, ['Year', 'Scenario', 'Gross collections', 'GST pass-through', 'Net distributable', 'Government 40%', 'Transit 60%', 'Transit operating profit', 'Transit profit after tax', 'Student passes', 'Other streams'])
r = 4
sum_rows = {}
for y in (1, 2, 3):
    for key, label, _ in SCEN:
        s.cell(row=r, column=1, value=y)
        s.cell(row=r, column=2, value=label)
        for j, col in enumerate('FGIJKSU'):
            s.cell(row=r, column=3 + j, value='=' + across(col, y, key)).number_format = CR
        s.cell(row=r, column=10, value="='Student Pass Revenue'!D10").number_format = CR
        s.cell(row=r, column=11, value="='Other Commercial Revenue'!B9").number_format = CR
        sum_rows[(y, key)] = r
        r += 1
widths(s, [8, 14] + [18] * 9)

# ── 14. Accelerated Rollout (ambitious target, not the planning case) ──
AC = data['ACCEL']
s = wb.create_sheet('Accelerated Rollout')
s['A1'] = 'Accelerated adoption: an ambitious target, not guaranteed revenue (₹ crore a year)'
s['A1'].font = TITLE
s['A2'] = 'Same basis as the planning case: year 1 = the first 12 months after statewide go-live. Adoption ramps linearly to the cap in the ramp period, then holds. Yield, deductions, shares and costs are unchanged.'
s['A2'].font = NOTE
s['A4'], s['A5'], s['A6'], s['A7'] = 'Ramp: months from go-live to adoption cap (R-01)', 'Adoption cap reached in year 1 (R-02)', 'Adoption, year 2 (R-02)', 'Adoption, year 3 (R-02)'
for i, (nm, v) in enumerate((('acc_ramp', AC['rampMonths']), ('acc_cap', AC['adoption'][0]), ('acc_ad2', AC['adoption'][1]), ('acc_ad3', AC['adoption'][2]))):
    inp(s.cell(row=4 + i, column=3), v)
    define(nm, f"'Accelerated Rollout'!$C${4 + i}")
s['C5'].number_format = s['C6'].number_format = s['C7'].number_format = '0%'
s['A8'] = 'Adoption by month of year 1'
s['A8'].font = Font(bold=True, color=NAVY)
header(s, 9, ['Month'] + [f'M{m}' for m in range(1, 13)] + ['Year 1 average', 'Year 2', 'Year 3'])
s['A10'] = 'Adoption'
for m in range(1, 13):
    c = s.cell(row=10, column=1 + m, value=f'=IF(acc_ramp=0,acc_cap,MIN(acc_cap,acc_cap*{m}/acc_ramp))')
    c.number_format = '0.0%'
s['N10'] = '=AVERAGE(B10:M10)'
s['O10'] = '=acc_ad2'
s['P10'] = '=acc_ad3'
for c in ('N10', 'O10', 'P10'):
    s[c].number_format = '0.0%'
define('acc_ad1', "'Accelerated Rollout'!$N$10")
s['A11'] = 'Total daily journeys, four states (lakh)'
s['N11'] = '=' + '+'.join(f'journeys_{k}' for k in KEYS)
s['N11'].number_format = CR
s['A12'] = 'Digital journeys a day (lakh)'
s['N12'] = '=N11*N10'
s['O12'] = '=N11*O10'
s['P12'] = '=N11*P10'
for c in ('N12', 'O12', 'P12'):
    s[c].number_format = CR
header(s, 16, ['Year', 'Scenario', 'Digital journeys/day (lakh)', 'Gross collections excl. GST (₹ Cr)', 'Net distributable (₹ Cr)', 'Government 40% (₹ Cr)', 'Transit 60% (₹ Cr)', 'Transit opex (₹ Cr)', 'Transit operating profit (₹ Cr)'])
acc_rows = {}
r = 17
for y, ycol in ((1, 'N'), (2, 'O'), (3, 'P')):
    for key, label, yname in SCEN:
        s.cell(row=r, column=1, value=y)
        s.cell(row=r, column=2, value=label)
        s.cell(row=r, column=3, value=f'={ycol}12').number_format = CR
        s.cell(row=r, column=4, value=f'=C{r}*100000*{yname}*daysPerYear/10000000').number_format = CR
        s.cell(row=r, column=5, value=f'=D{r}*(1-dedRate)').number_format = CR
        s.cell(row=r, column=6, value=f'=E{r}*govShare').number_format = CR
        s.cell(row=r, column=7, value=f'=E{r}*mpptShare').number_format = CR
        s.cell(row=r, column=8, value=(f'=C{r}*100000/tripsPerRider/dauToMau*cloudPerMauMonth*12/10000000+C{r}*100000*emailPerJourney*daysPerYear/10000000'
                                       f'+D{r}*gatewayOnBillings+nStates*stateFixed+coreEngineeringCr+sharedOpsCr')).number_format = CR
        s.cell(row=r, column=9, value=f'=G{r}-H{r}').number_format = CR
        acc_rows[(y, key)] = r
        r += 1
r += 1
s.cell(row=r, column=1, value='Could the year-3 revenue be earned in year 1?').font = Font(bold=True, color=NAVY)
feas = {}
rows_f = [
    ('Planning-case year-3 gross, base (₹ Cr)', "=" + across('F', 3, 'base'), 'target'),
    ('Digital journeys a day needed from day 1 in all four states (lakh)', '=(' + '+'.join(f'journeys_{k}' for k in KEYS) + ')*adopt_y3', 'digitalNeeded'),
    ('Accelerated year-1 gross, base, as a share of that target', None, 'share'),
    ('Yield per digital journey needed to reach the target at accelerated year-1 volume (₹)', None, 'yield'),
]
for label, f, nm in rows_f:
    r += 1
    s.cell(row=r, column=1, value=label)
    feas[nm] = r
    if f:
        s.cell(row=r, column=7, value=f).number_format = CR
s.cell(row=feas['share'], column=7, value=f"=D{acc_rows[(1, 'base')]}/G{feas['target']}").number_format = '0.0%'
s.cell(row=feas['yield'], column=7, value=f"=yield_b*G{feas['target']}/D{acc_rows[(1, 'base')]}").number_format = '0.00'
widths(s, [40, 14, 14, 14, 14, 14, 14, 14, 9, 9, 9, 9, 9, 14, 12, 12])

wb.calculation.fullCalcOnLoad = True  # Excel recalculates every formula when the file opens
wb.save(OUT)

# Map of expected-value keys to cells for verification.
cellmap = {}
for k in KEYS:
    for y in (1, 2, 3):
        for key, _, _ in SCEN:
            sr = srow(y, key)
            sh = SHEET[k]
            cellmap[f'{k}.y{y}.{key}.gross'] = (sh, f'F{sr}')
            cellmap[f'{k}.y{y}.{key}.gov'] = (sh, f'J{sr}')
            cellmap[f'{k}.y{y}.{key}.mppt'] = (sh, f'K{sr}')
            cellmap[f'{k}.y{y}.{key}.opex'] = (sh, f'R{sr}')
            cellmap[f'{k}.y{y}.{key}.op'] = (sh, f'S{sr}')
            cellmap[f'{k}.y{y}.{key}.pat'] = (sh, f'U{sr}')
for (y, key), rr in sum_rows.items():
    cellmap[f'ALL.y{y}.{key}.gross'] = ('Consolidated Summary', f'C{rr}')
    cellmap[f'ALL.y{y}.{key}.gov'] = ('Consolidated Summary', f'F{rr}')
    cellmap[f'ALL.y{y}.{key}.mppt'] = ('Consolidated Summary', f'G{rr}')
    cellmap[f'ALL.y{y}.{key}.op'] = ('Consolidated Summary', f'H{rr}')
    cellmap[f'ALL.y{y}.{key}.pat'] = ('Consolidated Summary', f'I{rr}')
for y, rr in be_rows.items():
    cellmap[f'breakeven.y{y}'] = ('Profitability', f'C{rr}')
for key, rr in cash_rows.items():
    cellmap[f'cash.{key}'] = ('Profitability', f'C{rr}')
for i in range(len(data['SENS_ADOPTION'])):
    for j in range(len(data['SENS_YIELD'])):
        cellmap[f'sens.{i}.{j}'] = ('Scenario Analysis', f'{get_column_letter(2 + j)}{5 + i}')
for i, rr in city_rows.items():
    for j, (key, _, _) in enumerate(SCEN):
        cellmap[f'city.{i}.{key}'] = ('Advertising Revenue', f'{get_column_letter(5 + j)}{rr}')
for (y, key), rr in acc_rows.items():
    for nm, col in (('gross', 'D'), ('gov', 'F'), ('mppt', 'G'), ('opex', 'H'), ('op', 'I')):
        cellmap[f'ACC.y{y}.{key}.{nm}'] = ('Accelerated Rollout', f'{col}{rr}')
    if key == 'base':
        cellmap[f'ACC.y{y}.digital'] = ('Accelerated Rollout', f'C{rr}')
cellmap['feas.shareOfTarget'] = ('Accelerated Rollout', f"G{feas['share']}")
cellmap['ACC.adoptionY1'] = ('Accelerated Rollout', 'N10')
cellmap['feas.yieldNeeded'] = ('Accelerated Rollout', f"G{feas['yield']}")
cellmap['feas.digitalNeeded'] = ('Accelerated Rollout', f"G{feas['digitalNeeded']}")
json.dump(cellmap, open('exports/report-xlsx-cellmap.json', 'w'), indent=1)
print(f'✓ {OUT}: {len(wb.sheetnames)} sheets: {", ".join(wb.sheetnames)}')
