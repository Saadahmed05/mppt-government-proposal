# Open a .pptx in PowerPoint (hidden), save it as PDF and export each slide as PNG.
# Usage: pptx-export.ps1 <deck.pptx> <out.pdf> <png-dir>
param([string]$Pptx, [string]$Pdf, [string]$PngDir)
$ErrorActionPreference = 'Stop'
$app = New-Object -ComObject PowerPoint.Application
try {
  # Open(FileName, ReadOnly, Untitled, WithWindow)
  $deck = $app.Presentations.Open($Pptx, -1, 0, 0)
  try {
    $deck.SaveAs($Pdf, 32)   # ppSaveAsPDF
    $i = 0
    foreach ($s in $deck.Slides) {
      $i++
      $s.Export((Join-Path $PngDir ('{0:D2}.png' -f $i)), 'PNG', 1600, 900)
    }
    Write-Output "PowerPoint: $i slides exported"
  } finally { $deck.Close() }
} finally {
  $app.Quit()
  [System.Runtime.InteropServices.Marshal]::ReleaseComObject($app) | Out-Null
}
