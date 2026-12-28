// Garde une copie de l'appli pour l'ouvrir sans internet.
const V='escapade-13',F=['./','index.html','manifest.webmanifest','icone.svg','leaflet.js','leaflet.css','japon.js','carte-fr.js','firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
// Notifications : affiche ce que le relais envoie, et ouvre le bon voyage quand on touche la notification.
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>{const safari=/^((?!chrome|android).)*safari/i.test(navigator.userAgent);if(d.onglet==='chat'&&!safari&&d.titre!=='Escapade'&&l.some(c=>c.focused))return;
  return self.registration.showNotification(d.titre||'Escapade',{body:d.texte||'Il y a du nouveau dans ton voyage.',icon:'icone-192.png',badge:'icone-192.png',lang:'fr',data:{v:d.v||'',onglet:d.onglet||'chat'}})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};
 e.waitUntil(self.clients.matchAll({type:'window'}).then(async l=>{if(l[0]){await l[0].focus().catch(()=>{});return l[0].postMessage(d)}return self.clients.openWindow('./'+(d.v?'#o-'+d.v+'-'+d.onglet:''))}))});
