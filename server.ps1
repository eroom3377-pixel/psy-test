$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8082/")
try {
    $listener.Start()
    Write-Host "Server started. Access at http://localhost:8082/"
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $urlPath = $request.Url.LocalPath
        if ($urlPath -eq "/") { $urlPath = "/index.html" }
        
        # URL 디코딩 처리
        $decodedPath = [System.Uri]::UnescapeDataString($urlPath)
        $filePath = Join-Path "c:\Users\freed\antigravity\psy test" $decodedPath.Substring(1)
        
        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            
            # MIME 타입 설정
            if ($filePath.EndsWith(".html")) { 
                $response.ContentType = "text/html; charset=utf-8" 
            }
            elseif ($filePath.EndsWith(".css")) { 
                $response.ContentType = "text/css" 
            }
            elseif ($filePath.EndsWith(".js")) { 
                $response.ContentType = "application/javascript" 
            }
            elseif ($filePath.EndsWith(".png")) { 
                $response.ContentType = "image/png" 
            }
            
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes("File Not Found")
            $response.OutputStream.Write($errBytes, 0, $errBytes.Length)
        }
        $response.OutputStream.Close()
    }
} catch {
    Write-Error $_
} finally {
    $listener.Close()
}
