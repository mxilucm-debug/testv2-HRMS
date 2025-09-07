# Fix Prisma schema spacing issues
$content = Get-Content prisma\schema.prisma
$content = $content -replace 'status\s+String', 'status      String'
$content | Set-Content prisma\schema.prisma