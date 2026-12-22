# true-solar-time-bazi-audit Documentation

**true-solar-time-bazi-audit** is a zero-dependency Node.js test suite and astronomical reference for verifying **True Solar Time (真太阳时)** and **Historical IANA Daylight Saving Time (DST)** adjustments in classical Chinese Four Pillars of Destiny (BaZi) charting.

This open-source audit suite documents the transparent calculation formulas used by [ExactFate Free BaZi Calculator](https://exactfate.com/).

## Why Boundary Verification Matters

Conventional online BaZi calculators frequently feed raw civil wall-clock timestamps straight into two-hour *Shichen* (时辰) lookup tables. When a birth occurs near an odd hour (`01:00`, `03:00`, ..., `23:00`) or midnight, ignoring longitude offset, astronomical Equation of Time, or historical Daylight Saving Time flips the **Hour Pillar**—and in midnight edge cases, shifts the **Day Pillar** as well.

## Interactive Tools & Source

- Full Four Pillars, Day Master, Ten Gods & Luck Pillars: [ExactFate](https://exactfate.com/)
- Step-by-step longitude, EoT & historical DST breakdown: [True Solar Time Calculator](https://exactfate.com/true-solar-time-calculator)
- 2027 Fire Goat Year all-four-pillar check: [2027 Fan Tai Sui Calculator](https://exactfate.com/2027-fan-tai-sui)
- Source repository: [naive-one/true-solar-time-bazi-audit on GitHub](https://github.com/naive-one/true-solar-time-bazi-audit)
