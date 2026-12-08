#!/usr/bin/env python3
"""Generate the data charts used by the December 2026 Bay Evidence reports.

Every number below is transcribed from the primary record named next to it.
The chart files are committed; this script is kept so the figures can be
audited and regenerated. Run: python3 scripts/report-charts/generate.py
Requires matplotlib. Output: public/images/reports/*.svg
"""
import os
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.ticker

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "public", "images", "reports")
os.makedirs(OUT, exist_ok=True)

INK = "#1d232b"
ACCENT = "#8a3d2c"
MUTED = "#7b8794"
LIGHT = "#d9c7bd"
plt.rcParams.update(
    {
        "svg.fonttype": "path",
        "svg.hashsalt": "bay-evidence",
        "font.family": "DejaVu Sans",
        "font.size": 12,
        "axes.edgecolor": INK,
        "axes.labelcolor": INK,
        "xtick.color": INK,
        "ytick.color": INK,
        "axes.spines.top": False,
        "axes.spines.right": False,
        "figure.facecolor": "white",
        "axes.facecolor": "white",
        "text.parse_math": False,
    }
)


def finish(fig, name, title, source):
    fig.suptitle(title, x=0.01, ha="left", fontsize=15, fontweight="bold", color=INK)
    fig.text(0.01, 0.01, source, ha="left", va="bottom", fontsize=9, color=MUTED)
    fig.savefig(os.path.join(OUT, name), format="svg", metadata={"Date": None})
    if os.environ.get("CHART_PREVIEW_DIR"):
        fig.savefig(os.path.join(os.environ["CHART_PREVIEW_DIR"], name.replace(".svg", ".png")), dpi=70)
    plt.close(fig)


def money(v):
    return f"${v:,.1f}M"


# 1. Alameda County 2026 PIT, people counted per 1,000 residents, by jurisdiction.
# Counts: Alameda County 2026 Point-in-Time Count report, Figure 5 (sheltered and
# unsheltered by city). Population: California DOF E-1, January 1, 2026.
pit = {
    "Oakland": (1715, 2695, 429591),
    "Berkeley": (422, 458, 127654),
    "Livermore": (103, 240, 86118),
    "Fremont": (191, 661, 233974),
    "San Leandro": (87, 209, 87431),
    "Alameda (city)": (113, 129, 80023),
    "Albany": (0, 61, 20564),
    "Hayward": (188, 216, 161557),
    "Emeryville": (0, 34, 13612),
    "Unincorporated": (151, 174, 148265),
    "Union City": (0, 141, 66665),
    "Newark": (29, 42, 48962),
    "Pleasanton": (0, 96, 76149),
    "Piedmont": (0, 6, 10802),
    "Dublin": (0, 40, 74769),
}
names = list(pit)[::-1]
sh = [pit[n][0] / pit[n][2] * 1000 for n in names]
un = [pit[n][1] / pit[n][2] * 1000 for n in names]
fig, ax = plt.subplots(figsize=(10, 7.2))
fig.subplots_adjust(left=0.18, right=0.95, top=0.88, bottom=0.12)
ax.barh(names, un, color=ACCENT, label="Unsheltered")
ax.barh(names, sh, left=un, color=LIGHT, label="Sheltered (where the shelter is)")
for i, n in enumerate(names):
    ax.text(un[i] + sh[i] + 0.12, i, f"{un[i] + sh[i]:.1f}", va="center", fontsize=10, color=INK)
ax.axvline(8201 / 1666136 * 1000, color=INK, lw=1, ls="--")
ax.text(8201 / 1666136 * 1000 + 0.1, len(names) - 0.4, "County: 4.9", fontsize=10, color=INK)
ax.set_xlabel("People counted per 1,000 residents, January 2026")
ax.legend(loc="lower right", frameon=False)
finish(
    fig,
    "alameda-2026-pit-per-capita.svg",
    "Alameda County 2026 count, per 1,000 residents",
    "Bay Evidence chart. Data: Alameda County 2026 Point-in-Time Count (Figure 5); California DOF E-1 population, Jan. 1, 2026.",
)

# 2. Alameda County shelter and homelessness vendor-pool contract ceilings.
# Board letter for Dec. 8, 2026 item 9 (Nov. 15, 2026) gives the history of
# MC 901811 and MC 902012; item 19 (Dec. 2, 2026) proposes MC 902826.
fig, ax = plt.subplots(figsize=(10, 5.2))
fig.subplots_adjust(left=0.46, right=0.95, top=0.84, bottom=0.18)
rows = [
    ("MC 901811 vendor pool, approved May 2019", 30.0, MUTED),
    ("MC 901811 after Aug. 2020 amendment", 50.0, MUTED),
    ("MC 901811 after 14 more amendments, Oct. 2023", 93.532272, MUTED),
    ("MC 902012 shelter pool, approved June 2021", 1.2, INK),
    ("MC 902012 after Nov. 17, 2026 amendment", 53.781282, INK),
    ("MC 902012 proposed Dec. 8, 2026", 54.524748, INK),
    ("MC 902826 bed-night pool, proposed Dec. 8, 2026", 49.952956, ACCENT),
]
labels = [r[0] for r in rows][::-1]
vals = [r[1] for r in rows][::-1]
ax.barh(labels, vals, color=[r[2] for r in rows][::-1])
for i, v in enumerate(vals):
    ax.text(v + 1, i, money(v), va="center", fontsize=10.5)
ax.set_xlim(0, 112)
ax.set_xlabel("Not-to-exceed ceiling, $ millions (a ceiling is not spending)")
finish(
    fig,
    "alameda-shelter-contract-ceilings.svg",
    "Alameda County homelessness contract pools, by ceiling",
    "Bay Evidence chart. Data: Alameda County Board of Supervisors, Dec. 8, 2026 agenda items 9 and 19.",
)

# 3. Measure W: Home Together Fund lifetime plan vs. allocations approved so far.
# May 19, 2026 County Administrator presentation, Measure W Essential Services Fund.
plan = [("Housing", 604), ("Shelter", 243), ("Prevention", 169), ("Capital", 152), ("Access", 116), ("Admin", 73), ("Coordinate", 47)]
fy26 = {"Capital": 68, "Shelter": 18, "Coordinate": 14, "Housing": 10, "Admin": 5, "Access": 1, "Prevention": 0}
fy27 = {"Housing": 97, "Capital": 93, "Shelter": 35, "Prevention": 22, "Access": 17, "Coordinate": 14, "Admin": 9}
fig, ax = plt.subplots(figsize=(10, 5.6))
fig.subplots_adjust(left=0.14, right=0.97, top=0.84, bottom=0.2)
x = range(len(plan))
w = 0.27
ax.bar([i - w for i in x], [p[1] for p in plan], w, color=LIGHT, label="Lifetime plan ($1.40B)")
ax.bar([i for i in x], [fy27[p[0]] for p in plan], w, color=MUTED, label="FY2026-27 budget")
ax.bar([i + w for i in x], [fy26[p[0]] for p in plan], w, color=ACCENT, label="FY2025-26 Board-approved allocations")
ax.set_xticks(list(x))
ax.set_xticklabels([p[0] for p in plan])
ax.set_ylabel("Millions of dollars")
ax.legend(frameon=False, loc="upper right")
finish(
    fig,
    "measure-w-home-together-fund-plan.svg",
    "Measure W Home Together Fund: plan vs. money approved",
    "Bay Evidence chart. Data: Alameda County Administrator, Measure W presentation to the Board, May 19, 2026.",
)

# 4. HHAP rounds 1 to 6, amounts accepted by Alameda County (County and CoC funds
# administered by AC Health) and allocated to the City of Oakland.
rounds = ["Round 1", "Round 2", "Round 3", "Round 4", "Round 5", "Round 6"]
county = [18.20466805, 8.473531, 23.212489, 25.11254525, 27.49710071, 11.150027]
oak = [19.69754819, 9.311568, 24.06682252, 26.04461538, 28.44656583, 23.02945586]
fig, ax = plt.subplots(figsize=(10, 5.2))
fig.subplots_adjust(left=0.1, right=0.97, top=0.84, bottom=0.2)
xi = range(len(rounds))
ax.bar([i - 0.2 for i in xi], county, 0.4, color=MUTED, label="Alameda County and CoC (accepted by the Board)")
ax.bar([i + 0.2 for i in xi], oak, 0.4, color=ACCENT, label="City of Oakland (allocated)")
ax.set_xticks(list(xi))
ax.set_xticklabels(rounds)
ax.set_ylabel("Millions of dollars")
ax.legend(frameon=False, loc="upper left")
finish(
    fig,
    "hhap-rounds-alameda-oakland.svg",
    "State HHAP homelessness grants, rounds 1 to 6",
    "Bay Evidence chart. Data: Alameda County Board agenda Dec. 8, 2026, item 13; Oakland report 27-0214. County Round 6 = initial disbursement.",
)

# 5. CalFresh work-rule exposure, Alameda County (SSA presentation, June 8, 2026).
steps = [("All CalFresh recipients", 169000), ("Aged 18 to 64", 83000), ("Potential ABAWDs (not exempt)", 37000), ("Non-exempt ABAWDs (time limit applies)", 23000)]
fig, ax = plt.subplots(figsize=(10, 4.8))
fig.subplots_adjust(left=0.4, right=0.93, top=0.82, bottom=0.18)
ax.xaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, _: f"{v / 1000:.0f}K"))
ax.barh([s[0] for s in steps][::-1], [s[1] for s in steps][::-1], color=[ACCENT, MUTED, MUTED, LIGHT])
for i, (n, v) in enumerate(steps[::-1]):
    ax.text(v + 2000, i, f"{v:,}", va="center", fontsize=11)
ax.set_xlim(0, 195000)
ax.set_xlabel("People, as of May 21, 2026 (County estimates)")
finish(
    fig,
    "alameda-calfresh-abawd-exposure.svg",
    "Who the new CalFresh time limit can reach",
    "Bay Evidence chart. Data: Alameda County Social Services Agency, presentation to the Joint Health/Social Services Committee, June 8, 2026.",
)

# 6. CA-502 CoC annual renewal demand by component (July 13, 2026 Health Committee).
comp = [("Permanent supportive housing (25)", 41.512056), ("Rapid rehousing (7)", 8.063466), ("Joint TH and RRH (3)", 5.66761), ("Coordinated entry (5)", 4.10216), ("Outreach (3)", 2.066492), ("HMIS (2)", 1.929645), ("Transitional housing (2)", 1.226545)]
fig, ax = plt.subplots(figsize=(10, 5.2))
fig.subplots_adjust(left=0.33, right=0.93, top=0.84, bottom=0.18)
ax.barh([c[0] for c in comp][::-1], [c[1] for c in comp][::-1], color=ACCENT)
for i, (n, v) in enumerate(comp[::-1]):
    ax.text(v + 0.4, i, money(v), va="center", fontsize=11)
ax.set_xlim(0, 50)
ax.set_xlabel("Annual renewal amount, $ millions. 47 grants; grant counts in parentheses")
finish(
    fig,
    "ca502-coc-renewals-by-component.svg",
    "What Alameda County's $64.6M in HUD CoC renewals pays for",
    "Bay Evidence chart. Data: Alameda County Health, CoC NOFO update to the Board Health Committee, July 13, 2026.",
)

# 7. Where unsheltered people were sleeping, 2024 vs 2026 (County PIT report).
loc = ["Vehicle or RV", "Tent or makeshift", "Street or outdoors", "Other"]
y26 = [47, 28, 18, 7]
y24 = [54, 21, None, None]
fig, ax = plt.subplots(figsize=(10, 4.8))
fig.subplots_adjust(left=0.1, right=0.97, top=0.84, bottom=0.2)
xi = range(len(loc))
ax.bar([i - 0.2 for i in xi], [v if v is not None else 0 for v in y24], 0.4, color=LIGHT, label="2024")
ax.bar([i + 0.2 for i in xi], y26, 0.4, color=ACCENT, label="2026")
for i in xi:
    ax.text(i + 0.2, y26[i] + 1, f"{y26[i]}%", ha="center", fontsize=11)
    if y24[i] is not None:
        ax.text(i - 0.2, y24[i] + 1, f"{y24[i]}%", ha="center", fontsize=11)
    else:
        ax.text(i - 0.2, 1, "n/r", ha="center", fontsize=9, color=MUTED)
ax.set_xticks(list(xi))
ax.set_xticklabels(loc)
ax.set_ylabel("Share of unsheltered people")
ax.set_ylim(0, 62)
ax.legend(frameon=False)
finish(
    fig,
    "alameda-unsheltered-sleeping-locations.svg",
    "Where unsheltered people in Alameda County slept",
    "Bay Evidence chart. Data: Alameda County 2026 Point-in-Time Count report. n/r: 2024 share not restated in the 2026 report.",
)

# 8. Evictions: Alameda County unlawful-detainer filings and Oakland notices.
fy = ["13-14", "14-15", "15-16", "16-17", "17-18", "18-19", "19-20", "20-21", "21-22", "22-23", "23-24", "24-25"]
ud = [6000, 5544, 4857, 4275, 4123, 3963, 2692, 373, 844, 2164, 6340, 6019]
ofy = ["18-19", "19-20", "20-21", "21-22", "22-23", "23-24", "24-25", "25-26"]
notices = [6714, 4696, 881, 807, 719, 5515, 5042, 5599]
fig, (a1, a2) = plt.subplots(1, 2, figsize=(11, 4.9))
fig.subplots_adjust(left=0.07, right=0.98, top=0.8, bottom=0.2, wspace=0.25)
a1.bar(fy, ud, color=[ACCENT if v == max(ud) else MUTED for v in ud])
a1.set_title("Alameda County unlawful-detainer filings", fontsize=11, loc="left")
a1.tick_params(axis="x", rotation=60, labelsize=9)
a2.bar(ofy, notices, color=[ACCENT if f == "25-26" else MUTED for f in ofy])
a2.set_title("Oakland eviction notices filed with the Rent Program", fontsize=11, loc="left")
a2.tick_params(axis="x", rotation=60, labelsize=9)
for a in (a1, a2):
    a.set_xlabel("Fiscal year (July to June)", fontsize=9)
finish(
    fig,
    "alameda-oakland-evictions-trend.svg",
    "Eviction cases and notices are back near pre-pandemic levels",
    "Bay Evidence chart. Data: Judicial Council of California filings data and Court Statistics Reports 2025-2026; City of Oakland report 27-0162, Table 22.",
)

# 9. CA-502 system performance measures (HCD HHAP SPM workbook, July 2026 release).
cy = ["2022", "2023", "2024", "2025"]
spm = [
    ("People served (M1a)", [14110, 16329, 17604, 17512], "{:,.0f}"),
    ("First-time homeless (M2)", [6699, 6806, 7404, 6826], "{:,.0f}"),
    ("Exits to permanent housing (M3)", [2382, 3055, 2940, 3052], "{:,.0f}"),
    ("Average days homeless (M4)", [141, 139, 147, 162], "{:,.0f}"),
    ("Returns within 6 months (M5, %)", [13.3, 12.8, 15.0, 11.4], "{:.1f}"),
    ("Outreach to housing placements (M6)", [273, 406, 394, 283], "{:,.0f}"),
]
fig, axes = plt.subplots(2, 3, figsize=(11, 6.4))
fig.subplots_adjust(left=0.06, right=0.98, top=0.84, bottom=0.12, hspace=0.55, wspace=0.3)
for ax, (t, vals, fmt) in zip(axes.flat, spm):
    ax.bar(cy, vals, color=[MUTED, MUTED, MUTED, ACCENT])
    ax.set_title(t, fontsize=10.5, loc="left")
    ax.set_yticks([])
    ax.spines["left"].set_visible(False)
    for i, v in enumerate(vals):
        ax.text(i, v * 1.01, fmt.format(v), ha="center", va="bottom", fontsize=8.5)
    ax.set_ylim(0, max(vals) * 1.22)
finish(
    fig,
    "ca502-system-performance-measures.svg",
    "Oakland, Berkeley/Alameda County CoC: system performance, 2022 to 2025",
    "Bay Evidence chart. Data: California HCD, HHAP system performance measures by CoC (HDIS), CA-502, calendar years.",
)

# 10. Oakland Homelessness Strategic Action Plan: annual need vs available funding.
cat = ["Permanent housing", "Interim housing", "Targeted prevention", "Encampment", "Access & coordination"]
need = [217.4, 129.3, 24.8, 18.7, 16.0]
city = [20.3, 30.7, 3.6, 13.7, 1.9]
cnty = [28.4, 15.3, 0, 0, 8.0]
gap = [168.7, 83.3, 21.2, 5.0, 6.1]
fig, ax = plt.subplots(figsize=(10, 5.4))
fig.subplots_adjust(left=0.24, right=0.95, top=0.84, bottom=0.2)
yi = list(range(len(cat)))[::-1]
ax.barh(yi, city, color=INK, label="City funding available")
ax.barh(yi, cnty, left=city, color=MUTED, label="County funding available (estimated)")
ax.barh(yi, gap, left=[c + k for c, k in zip(city, cnty)], color=LIGHT, label="Annual gap")
for y, n in zip(yi, need):
    ax.text(n + 2, y, f"${n:,.1f}M needed", va="center", fontsize=10)
ax.set_yticks(yi)
ax.set_yticklabels(cat)
ax.set_xlim(0, 270)
ax.set_xlabel("Millions of dollars per year")
ax.legend(frameon=False, loc="lower right")
finish(
    fig,
    "oakland-hsap-funding-gap.svg",
    "Oakland plan to halve unsheltered homelessness: $406M a year, $284M short",
    "Bay Evidence chart. Data: City of Oakland, 2026 Homelessness Strategic Action Plan agenda report (Feb. 20, 2026), Table 3.",
)
print("wrote charts to", os.path.abspath(OUT))
