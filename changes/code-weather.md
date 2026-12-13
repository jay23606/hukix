- New `/weather [path]` command (fixes #369). Forecasts risk per
  module — sunny/cloudy/rainy/stormy with a 0–100 score from file
  size, TODO/FIXME markers, longest line and branch density —
  riskiest first, defaulting to the project root and skipping
  vendored/generated directories. Clean errors for a missing path,
  a path outside the project, and a tree with no source files.
  New `TestCodeWeather` selftests cover the ranking and errors.
