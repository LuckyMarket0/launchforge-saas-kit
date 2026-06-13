Add-Type -AssemblyName System.Drawing

function Resize-Image {
    param(
        [string]$InPath,
        [string]$OutPath,
        [int]$Width,
        [int]$Height
    )

    $img = [System.Drawing.Image]::FromFile($InPath)
    $bmp = New-Object System.Drawing.Bitmap $Width, $Height
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.Clear([System.Drawing.Color]::FromArgb(9, 9, 11))

    $scale = [Math]::Max($Width / $img.Width, $Height / $img.Height)
    $newW = [int]($img.Width * $scale)
    $newH = [int]($img.Height * $scale)
    $x = [int](($Width - $newW) / 2)
    $y = [int](($Height - $newH) / 2)
    $g.DrawImage($img, $x, $y, $newW, $newH)

    $g.Dispose()
    $img.Dispose()
    $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

$desktop = [Environment]::GetFolderPath('Desktop')
$coverIn = Join-Path $desktop 'launchforge-gumroad-cover.png'
$thumbIn = Join-Path $desktop 'launchforge-gumroad-thumbnail.png'

if (-not (Test-Path $coverIn)) {
    $coverIn = 'C:\Users\user\.cursor\projects\c-Users-user-Desktop-zero-new-test\assets\launchforge-gumroad-cover.png'
}
if (-not (Test-Path $thumbIn)) {
    $thumbIn = 'C:\Users\user\.cursor\projects\c-Users-user-Desktop-zero-new-test\assets\launchforge-gumroad-thumbnail.png'
}

$coverOut = Join-Path $desktop 'launchforge-gumroad-cover-1280x720.png'
$thumbOut = Join-Path $desktop 'launchforge-gumroad-thumbnail-600x600.png'

Resize-Image -InPath $coverIn -OutPath $coverOut -Width 1280 -Height 720
Resize-Image -InPath $thumbIn -OutPath $thumbOut -Width 600 -Height 600

foreach ($p in @($coverOut, $thumbOut)) {
    $i = [System.Drawing.Image]::FromFile($p)
    Write-Host "$p -> $($i.Width)x$($i.Height)"
    $i.Dispose()
}

Write-Host 'Done. Upload cover to Cover section, thumbnail to Thumbnail section.'
