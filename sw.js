self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(location.origin)||r.url.includes('/admin'))return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open('ni-1').then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r)))});
