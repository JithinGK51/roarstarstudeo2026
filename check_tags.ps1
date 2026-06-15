$content = Get-Content "s:\R\about\index.html" -Raw
$openMatches = [regex]::Matches($content, "<(div|section)(?:\s|>|$)")
$closeMatches = [regex]::Matches($content, "</(div|section)>")

Write-Host "Total open tags: " $openMatches.Count
Write-Host "Total close tags: " $closeMatches.Count

$stack = [System.Collections.Generic.List[PSCustomObject]]::new()
$lines = Get-Content "s:\R\about\index.html"
for ($i = 0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    $ln = $i + 1
    
    # Matches <div or <section
    $lineOpen = [regex]::Matches($line, "<(div|section)(?:\s|>|$)")
    foreach ($m in $lineOpen) {
        $stack.Add([PSCustomObject]@{tag=$m.Groups[1].Value; line=$ln})
    }
    
    # Matches </div> or </section>
    $lineClose = [regex]::Matches($line, "</(div|section)>")
    foreach ($m in $lineClose) {
        if ($stack.Count -gt 0) {
            $stack.RemoveAt($stack.Count - 1)
        } else {
            Write-Host "Excess close tag: </" $m.Groups[1].Value "> at line " $ln
        }
    }
}

Write-Host "Remaining unclosed tags: " $stack.Count
foreach ($s in $stack) {
    Write-Host "Unclosed <" $s.tag "> opened at line " $s.line
}
