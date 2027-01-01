# Measure-DiskSpace.ps1 — Jeesitiimi
# PowerShell 7 on Windows. Reads volume statistics, writes only a new CSV log.
# No admin rights, cleanup, erasure, overwrite or Revo invocation.
[CmdletBinding()]
param(
    [ValidatePattern('^[A-Za-z]:?$')]
    [string]$Drive = 'C:',
    [ValidateRange(1, 60)]
    [int]$IntervalSeconds = 2,
    [ValidateRange(1, 3600)]
    [int]$DurationSeconds = 600,
    [string]$OutputDirectory = $env:TEMP
)

$ErrorActionPreference = 'Stop'
if (-not $IsWindows) { throw 'This script requires PowerShell 7 on Windows.' }
$root = $Drive.TrimEnd(':').ToUpperInvariant() + ':\'
$driveInfo = [System.IO.DriveInfo]::new($root)
if (-not $driveInfo.IsReady) { throw "Drive is not ready: $root" }

# Use an existing local directory. Do not write to arbitrary provider paths.
if ($OutputDirectory -notmatch '^[A-Za-z]:\\') {
    throw 'OutputDirectory must be an existing absolute local drive path.'
}
$directory = Get-Item -LiteralPath $OutputDirectory
if (-not $directory.PSIsContainer -or $directory.PSProvider.Name -ne 'FileSystem') {
    throw 'OutputDirectory must be an existing filesystem directory.'
}
$logDrive = [System.IO.DriveInfo]::new([System.IO.Path]::GetPathRoot($directory.FullName))
if ($logDrive.DriveType -ne [System.IO.DriveType]::Fixed) {
    throw 'Use an existing directory on a fixed local drive.'
}
if ($logDrive.Name -eq $root) {
    Write-Warning 'The log is on the measured drive; its small writes can affect the measurements.'
}

$culture = [System.Globalization.CultureInfo]::InvariantCulture
$stamp = [DateTimeOffset]::Now.ToString('yyyy-MM-dd_HH-mm-ss', $culture)
$unique = [Guid]::NewGuid().ToString('N').Substring(0, 8)
$path = Join-Path $directory.FullName "DiskSpace-$stamp-$unique.csv"
$stream = [System.IO.File]::Open($path, [System.IO.FileMode]::CreateNew,
    [System.IO.FileAccess]::Write, [System.IO.FileShare]::Read)
$writer = $null
try {
    $writer = [System.IO.StreamWriter]::new($stream, [System.Text.UTF8Encoding]::new($false))
    $writer.AutoFlush = $true
    $writer.WriteLine('Timestamp;ElapsedSeconds;FreeBytes;UsedBytes;TotalBytes;FreeGiB;FreePercent;ChangeMiB')
    $clock = [System.Diagnostics.Stopwatch]::StartNew()
    $initial = $null
    Write-Host "Log: $path (Ctrl+C to stop)"
    while ($true) {
        $current = [System.IO.DriveInfo]::new($root)
        $total = $current.TotalSize
        $free = $current.TotalFreeSpace
        if ($total -le 0) { throw 'Volume size is zero or unavailable.' }
        if ($null -eq $initial) { $initial = $free }
        $elapsed = $clock.Elapsed.TotalSeconds
        $timestamp = [DateTimeOffset]::Now.ToString('o', $culture)
        $line = [string]::Format($culture,
            '{0};{1:F3};{2};{3};{4};{5:F3};{6:F2};{7:F2}',
            [object[]]@($timestamp, $elapsed, $free, ($total - $free), $total,
                ($free / 1GB), (100.0 * $free / $total), (($free - $initial) / 1MB)))
        $writer.WriteLine($line)
        Write-Host ("Free: {0:F3} GiB" -f ($free / 1GB))
        if ($elapsed -ge $DurationSeconds) { break }
        $remaining = $DurationSeconds - $clock.Elapsed.TotalSeconds
        if ($remaining -gt 0) {
            Start-Sleep -Milliseconds ([int][Math]::Ceiling(1000 * [Math]::Min($IntervalSeconds, $remaining)))
        }
    }
} finally {
    if ($null -ne $writer) { $writer.Dispose() } else { $stream.Dispose() }
}
