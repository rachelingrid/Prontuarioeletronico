const C='prontuario-v2';
const F=['./','index.html','manifest.json','lib/pdf.min.js','lib/pdf.worker.min.js','lib/pdf-lib.min.js','lib/tess/tesseract.min.js','lib/tess/worker.min.js','lib/tess/tesseract-core-simd-lstm.wasm.js','lib/tess/tesseract-core-lstm.wasm.js','lib/tess/lang/por.traineddata.gz'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Rede primeiro (pega atualizações); sem internet usa o cache
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;})
  .catch(()=>caches.match(e.request,{ignoreSearch:true})));});
