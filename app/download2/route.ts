export function GET() {
  const html = `<!doctype html>
<html lang="so">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Koorsooyin bilaash ah | ArdayCaawiye</title>
  <meta name="description" content="Ka hel koorsooyin bilaash ah, casharro iyo agab waxbarasho ArdayCaawiye. Kala soo deg Google Play.">
  <style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#f5f3ff;color:#20143e;font-family:system-ui,-apple-system,BlinkMacSystemFont,sans-serif}main{max-width:520px;width:100%;background:#fff;border:1px solid #e8e0ff;border-radius:24px;padding:clamp(24px,6vw,40px);box-shadow:0 12px 42px #421a9614}strong{color:#5831bd;font-size:14px;letter-spacing:.08em}h1{font-size:clamp(30px,7vw,44px);line-height:1.12;margin:16px 0}p{font-size:16px;line-height:1.65;color:#514961}ul{padding-left:22px;line-height:1.8;color:#20143e}a.download{display:block;background:#572aca;color:#fff;text-align:center;padding:17px 12px;border-radius:12px;text-decoration:none;font-weight:700;margin:24px 0 12px}a:focus-visible{outline:3px solid #20143e;outline-offset:4px}small{display:block;color:#514961;line-height:1.55;margin:0 0 20px}a.home{color:#4720b1;font-weight:600}
  </style>
</head>
<body>
  <main>
    <strong>ARDAYCAAWIYE</strong>
    <h1>Baro koorsooyin bilaash ah</h1>
    <p>ArdayCaawiye waa barnaamij waxbarasho oo kuu fududaynaya inaad aqoontaada kobciso, meel kasta oo aad joogto.</p>
    <ul><li>Koorsooyin waxbarasho oo bilaash ah</li><li>Casharro iyo buugaag waxbarasho</li><li>Su'aalo tababar iyo imtixaannadii hore</li></ul>
    <a class="download" href="https://play.google.com/store/apps/details?id=com.ardaycaawiye.app">Kala soo deg Google Play</a>
    <small>Barnaamijka waa bilaash in la soo dejiyo; adeegyada qaarkood waxay yeelan karaan lacag. Badhanka kore wuxuu ku geynayaa bogga rasmiga ah ee Google Play.</small>
    <a class="home" href="/">Booqo bogga ArdayCaawiye</a>
  </main>
</body>
</html>`;
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
