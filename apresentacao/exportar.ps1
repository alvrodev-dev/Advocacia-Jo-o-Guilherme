$ErrorActionPreference='Stop'
$app=New-Object -ComObject PowerPoint.Application
$base=Join-Path $PSScriptRoot 'Proposta_Comercial_JG'
$deck=$app.Presentations.Open("$base.pptx",$true,$false,$false)
try {
 $deck.SaveAs("$base.pdf",32)
 foreach($slide in $deck.Slides){
  $slide.Export((Join-Path $PSScriptRoot "screenshots/slide$($slide.SlideIndex).png"),'PNG',1280,720)
  foreach($item in $slide.Shapes){
   if($item.HasTextFrame -and $item.TextFrame.HasText){
    $r=$item.TextFrame.TextRange
    if($r.BoundHeight -gt $item.Height+2 -or $r.BoundWidth -gt $item.Width+2){Write-Output "$($slide.SlideIndex) $($r.Text)"}
   }
  }
 }
} finally {$deck.Close()}
