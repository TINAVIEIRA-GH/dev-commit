// Service worker: guarda os arquivos do jogo no aparelho para ele abrir rápido e funcionar offline.
// Ao mudar qualquer arquivo do jogo, aumente a VERSAO para os jogadores receberem a atualização.
const VERSAO = "dev-commit-v10";
const ARQUIVOS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./perguntas/banco.js", "./perguntas/atualidades.js", "./perguntas/curiosidades.js",
  "./mascotes/bit.png", "./mascotes/debug.png", "./mascotes/kernel.png", "./mascotes/mundo.png",
  "./sons/debug.mp3", "./sons/kernel.mp3",
  "./icones/icone-192.png", "./icones/icone-512.png", "./icones/icone-maskable-512.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(chaves => Promise.all(chaves.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Busca primeiro na internet (pega perguntas novas); se estiver sem internet, usa a cópia guardada.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== self.location.origin) return;   // contador de visitas e outros sites: não guarda
  e.respondWith(
    fetch(e.request).then(resp => {
      const copia = resp.clone();
      caches.open(VERSAO).then(c => c.put(e.request, copia));
      return resp;
    }).catch(() => caches.match(e.request))
  );
});
