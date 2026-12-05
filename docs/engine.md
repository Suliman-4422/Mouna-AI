# Run-out engine (models 1 and 2)

- **Model 1 – baseline** (`private.engine_baseline`): sum over household members of the norm for their age group and sex.
- **Model 2 – learning** (`private.engine_observed`): average daily use from the household's last 5 finished (not thrown) packs:
  `initial_qty / max(days between added and finished, 1)`.
- **Blend** (`engine_blend`): `w = n / (n + 3)`; rate = `(1 − w)·baseline + w·observed`. With no history it is the baseline;
  after a few packs it follows the household.
- **Days left** (`engine_days`): `remaining / rate`, 2 decimals. `basis` is `no_data`, `similar_homes` or `learning`.
- `pantry_predictions()` returns this for every product in your pantry.

Python copy: `engine/engine.py`, tests `engine/tests/` (`python -m pytest -q engine/tests`). `parity_cases.json` holds cases
computed by the SQL functions; the Python copy must give the same numbers (14 tests pass).
