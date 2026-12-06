Add-Type -AssemblyName System.Drawing
$bitmap = New-Object Drawing.Bitmap 512,512
$g = [Drawing.Graphics]::FromImage($bitmap)
$g.SmoothingMode = 'AntiAlias'
$path = New-Object Drawing.Drawing2D.GraphicsPath
$radius = 308
$path.AddArc(0,0,$radius,$radius,180,90)
$path.AddArc(204,0,$radius,$radius,270,90)
$path.AddArc(204,204,$radius,$radius,0,90)
$path.AddArc(0,204,$radius,$radius,90,90)
$path.CloseFigure()
$g.FillPath((New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(47,91,255))),$path)
$g.TranslateTransform(256,256)
$g.RotateTransform(45)
$front = [Drawing.PointF[]]@((New-Object Drawing.PointF 0,-144),(New-Object Drawing.PointF 66,0),(New-Object Drawing.PointF -66,0))
$back = [Drawing.PointF[]]@((New-Object Drawing.PointF -66,0),(New-Object Drawing.PointF 66,0),(New-Object Drawing.PointF 0,144))
$g.FillPolygon([Drawing.Brushes]::White,$front)
$g.FillPolygon((New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(102,255,255,255))),$back)
$bitmap.Save((Join-Path (Get-Location) 'public/apple-touch-icon.png'),[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bitmap.Dispose()
