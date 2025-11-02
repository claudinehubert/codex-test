self.addEventListener('install', () => {
  console.log('Codex Test service worker installed.');
});

self.addEventListener('activate', () => {
  console.log('Codex Test service worker activated.');
});

self.addEventListener('message', (event) => {
  console.log('Received message:', event.data);
});
