'use strict';

self.addEventListener('install', event => {
  console.log('installing…');
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('activating…');
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  let request = event.request;

  if(request.headers.get('Accept').indexOf('text/html') !== -1){
    event.respondWith( fetch(request) );
    return;
  }

  if(request.headers.get('Accept').indexOf('image') !== -1){
    let widths = [200, 240, 280, 320, 360];
    let rand = widths[Math.floor(Math.random() * widths.length)];
    event.respondWith(
      fetch( 'images/override-' + rand + 'x300.svg' )
    );
  }

});
