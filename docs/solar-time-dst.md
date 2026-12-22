# Equation of Time (Spencer 1971) & Historical DST

To convert a civil birth certificate timestamp into **True Solar Time** (local apparent solar time), three independent adjustments must be applied cleanly:

```text
T_solar = T_civil - DST + (longitude - standard_meridian) * 4 min/deg + EoT(day_of_year)
```

## 1. Historical Daylight Saving Time (`DST`)

A common blind spot for births between **1986 and 1991 in Mainland China** is summer Daylight Saving Time (`+60 minutes` on hospital clocks). Ignoring historical DST shifts every summer birth in that 6-year span by a full hour before longitude or EoT is even considered.

| Year | Mainland China DST Window (UTC+9 in effect) |
| :--- | :--- |
| 1986 | May 4 – September 14 |
| 1987 | April 12 – September 13 |
| 1988 | April 10 – September 11 |
| 1989 | April 16 – September 17 |
| 1990 | April 15 – September 16 |
| 1991 | April 14 – September 15 |

## 2. Longitude vs. Standard Timezone Meridian

Political timezones often span dozens of degrees of longitude. Every `1°` west of the timezone's standard meridian delays local solar noon by **4 minutes**:

- **Singapore** (`103.82°E` on `120°E` UTC+8): **−64.7 minutes** year-round.
- **Chengdu** (`104.07°E` on `120°E` UTC+8): **−63.7 minutes** year-round.
- **Madrid** (`−3.70°W` on `15°E` CET): **−74.8 minutes** in winter, **−134.8 minutes** during summer CEST.

## 3. Astronomical Equation of Time (`EoT`)

Because Earth's orbit is elliptical and tilted `23.4°`, apparent solar noon drifts between **−14m 15s** (mid-February) and **+16m 25s** (early November). Using **Spencer's (1971) Fourier series** reproduces solar noon to within ~10 seconds across the entire calendar year.

Verify any city and date interactively in the [ExactFate True Solar Time Calculator](https://exactfate.com/true-solar-time-calculator).
