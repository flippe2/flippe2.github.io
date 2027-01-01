// Navigation seule. Les fichiers du jeu gardent leur politique de cache HTTP.
// Les données 3D validées ont leur propre cache dans reserve.js.
self.addEventListener('fetch',event=>{
  if(event.request.mode!=='navigate'||new URL(event.request.url).origin!==self.location.origin)return;
  event.respondWith(fetch(event.request).catch(()=>new Response(`<!doctype html>
    <html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
    <title>BéliBex hors ligne</title>
    <style>body{display:grid;place-items:center;margin:0;min-height:100vh;color:#17385f;background:#eaf6ff;font:18px system-ui;text-align:center}main{padding:1em}a{display:inline-block;background:#ffce45;color:#403414;border-radius:18px;padding:.7em 1.2em;font-weight:bold;text-decoration:none}</style>
    <main><h1>BéliBex</h1><p>Il faut une connexion pour charger le jeu.</p><a href="">Réessayer</a></main></html>`,
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
