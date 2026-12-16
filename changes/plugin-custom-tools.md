- Plugin bundles can now contribute custom tools (fixes
  #384): `tools/*.json` in a bundle (`name`, `description`,
  `command`, `parameters`, `required`, `read_only`,
  `timeout`) registers for the model as
  `plugin__<plugin>__<tool>` beside the MCP dynamic tools.
  Arguments arrive as JSON on stdin, never interpolated
  into the command; stdout is the result; non-zero exit /
  timeout / spawn failure is a model-readable error.
  Non-`read_only` tools are blocked in plan mode and
  dry-run; project plugins load only in a trusted folder.
  `hukix plugins validate` checks tool definitions.
