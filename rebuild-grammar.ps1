# rebuild-grammar.ps1

Remove-Item `
  .\grammars\select_gcode `
  -Recurse `
  -Force `
  -ErrorAction SilentlyContinue

Remove-Item `
  .\grammars\select_gcode.wasm `
  -Force `
  -ErrorAction SilentlyContinue

Write-Host "Grammar cache removed."
Write-Host "Run: Developer: Rebuild Dev Extension"
