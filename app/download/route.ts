export function GET() {
  const html = `<!doctype html>
<html lang="so">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ArdayCaawiye | Kala soo deg</title>
<meta name="description" content="ArdayCaawiye: imtixaannadii hore, casharro, buugaag iyo koorsooyin waxbarasho.">
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#f5f3ff;color:#19113c;min-height:100vh;display:grid;place-items:center;padding:24px}main{width:100%;max-width:520px;background:white;border-radius:24px;padding:32px;box-shadow:0 12px 40px #33208015;text-align:center}strong{color:#5b32cb;text-transform:uppercase;letter-spacing:2px;font-size:14px}h1{font-size:clamp(26px,6vw,36px);line-height:1.2;margin:18px 0}p{line-height:1.65;color:#554f72}a.download{display:block;margin:24px 0 12px;background:#572aca;color:white;border-radius:12px;padding:17px;font-weight:700;text-decoration:none}a.download:focus-visible{outline:3px solid #19113c;outline-offset:4px}a.home{color:#572aca;font-size:14px}small{display:block;color:#554f72;margin:12px 0 22px}
</style>
</head>
<body><main><strong>ArdayCaawiye</strong><h1>Waxbarashadaada horumari</h1><p>Ka hel imtixaannadii hore iyo jawaabahooda, casharro, buugaag, hagayaal iyo koorsooyin waxbarasho.</p><a class="download" href="https://play.google.com/store/apps/details?id=com.ardaycaawiye.app">Kala soo deg Google Play</a><small>Markaad gujiso, waxaad furaysaa bogga rasmiga ah ee Google Play.</small><a class="home" href="/">Booqo bogga ArdayCaawiye</a></main></body>
</html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
