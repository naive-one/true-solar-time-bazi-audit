# true-solar-time-bazi-audit

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-naive-one-true-solar-time-bazi-audit-e6896626/badge.svg)](https://www.tensorblock.co/mcp/servers/github-naive-one-true-solar-time-bazi-audit-e6896626)

Zero-dependency Node.js CLI & reference test suite for verifying **True Solar Time (真太阳时)** and **Historical IANA Daylight Saving Time (DST)** boundary shifts in classical Chinese BaZi (Four Pillars of Destiny) charting.

> Prefer a visual browser workbench with full Four Pillars, 10-year Luck Pillars, and 2027 Ding Wei Fan Tai Sui checks? Try **[ExactFate Free BaZi Calculator](https://exactfate.com/)** or the standalone **[True Solar Time & Historical DST Calculator](https://exactfate.com/true-solar-time-calculator)**.

## Why standard wall-clock BaZi calculators flip Hour Pillars

Traditional Chinese two-hour *Shichen* (时辰) boundaries are anchored to **local apparent solar noon** (12:00 midpoint of Wu Hour 午时), not administrative timezone clocks. Three cumulative offsets routinely push a birth timestamp across an odd-hour boundary (`01:00`, `03:00`, ..., `23:00`) or midnight Day Pillar boundary:

$$T_{\text{solar}} = T_{\text{civil}} - \text{DST} + (\lambda - \lambda_{\text{std}}) \times 4\text{ min/deg} + \text{EoT}$$

1. **Historical Daylight Saving Time (`DST`)**: e.g., Mainland China observed summer DST from **1986 to 1991** (adding +60 minutes to hospital birth certificates).
2. **Longitude vs. Standard Meridian (`λ − λ_std`)**: 4 minutes per degree of longitude (e.g., Singapore sits at `103.82°E` on a `120°E` UTC+8 clock: **−64.7 minutes** permanently; Madrid sits at `−3.70°W` on a `15°E` CET clock: **−74.8 minutes** in winter and **−134.8 minutes** in summer).
3. **Astronomical Equation of Time (`EoT`)**: Earth's elliptical orbit and `23.4°` axial obliquity add **−14m 15s** (mid-February) to **+16m 25s** (early November), computed here via Spencer's (1971) Fourier series (~10-second accuracy).

## Quick start (Node.js 20+, zero dependencies)

```bash
node audit.mjs
```

### Verified boundary test cases

| Case | Civil Clock | Historical DST | Longitude Offset | EoT (Spencer 1971) | True Solar Time | Hour Branch Flip |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Beijing · 1990-07-15 | `13:10` | `−60m` | `−14.37m` | `−5.78m` | `11:50` | `Wei (未)` → **`Wu (午)`** |
| Singapore · 1995-02-12 | `11:30` | `0m` | `−64.72m` | `−14.23m` | `10:11` | `Wu (午)` → **`Si (巳)`** |
| Madrid · 1998-07-20 | `01:45` | `−60m` | `−74.82m` | `−6.26m` | `23:24` (prev day) | `Chou (丑)` → **`Zi (子)`** |
| Chengdu · 1988-08-10 | `13:20` | `−60m` | `−63.73m` | `−5.26m` | `11:11` | `Wei (未)` → **`Wu (午)`** |

## Related References

- [ExactFate — Free BaZi Calculator with Verifiable True Solar Time](https://exactfate.com/)
- [ExactFate — 2027 Ding Wei Fan Tai Sui Calculator (All 4 Pillars)](https://exactfate.com/2027-fan-tai-sui)
- [ExactFate — True Solar Time & Historical DST Calculator](https://exactfate.com/true-solar-time-calculator)

- **MCPServers.org Listing**: https://mcpservers.org/servers/naive-one/true-solar-time-bazi-audit
- **Website Launches Directory**: https://websitelaunches.com/site/exactfate.com

## License

MIT

- [Documentation on Read the Docs](https://true-solar-time-bazi-audit.readthedocs.io/en/latest/)
- [True Solar Time, 1986-1991 DST & 2027 Fan Tai Sui Quick Reference (Telegraph)](https://telegra.ph/True-Solar-Time-China-1986-1991-DST--2027-Ding-Wei-Fan-Tai-Sui-Reference-12-22)
- [Historical DST & Longitude Offsets in BaZi Hour Pillars (Blog)](https://exactfate.blogspot.com/2026/12/why-china-1986-1991-historical-dst-and.html)
- **GitBook True Solar Time Reference (DR 92)**: https://exactfate.gitbook.io/exactfate-docs/
- **HackMD Technical Note (Solar Time & Zi Wei Dou Shu)**: https://hackmd.io/@UpYjLkomQzS3xExGvHc8CQ/SJQc6NKbme

## Model Context Protocol (MCP) Server

Run this repository directly as a zero-dependency stdio MCP server for Claude Desktop, Cursor, or any MCP client:

```json
{
  "mcpServers": {
    "true-solar-time-audit": {
      "command": "node",
      "args": ["mcp-server.mjs"]
    }
  }
}
```

- **GitHub Pages Quick Reference**: https://naive-one.github.io/true-solar-time-bazi-audit/
- **Interactive BaZi Calculator**: https://exactfate.com/
- **Zi Wei Dou Shu (Purple Star Astrology) Calculator**: https://exactfate.com/zi-wei-dou-shu-calculator
- **Chinese Date Selection (Tong Shu Calendar)**: https://exactfate.com/chinese-date-selection
- **Chinese Wedding Date Calculator (2026–2027 Couples)**: https://exactfate.com/chinese-wedding-date-calculator
- **BaZi Compatibility Calculator (Dual-Chart Synastry)**: https://exactfate.com/bazi-compatibility-calculator
- **2027 Chinese Zodiac (Fire Goat) Guide**: https://exactfate.com/2027-chinese-zodiac
- **Hashnode Engineering Note**: https://exactfate.hashnode.dev/why-historical-dst-and-true-solar-time-shift-both-bazi-hour-pillars-and-zi-wei-dou-shu-12-palace-charts
- **2026–2027 Tong Shu & Wedding Date Selection Reference (Telegraph)**: https://telegra.ph/20262027-Chinese-Date-Selection--Wedding-Ze-Ri-Reference-Lichun-Year-Breakers--Dual-Partner-Screening-12-26
