const appInstall = (() => {
  let installEvent;
  let installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  let offlineReady = false;

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installEvent = event;
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    installEvent = null;
  });

  if (window.isSecureContext && 'serviceWorker' in navigator) {
    const checkOffline = () => {
      offlineReady = false;
      navigator.serviceWorker.controller?.postMessage('quorum:offline-check');
    };
    navigator.serviceWorker.addEventListener('message', event => {
      if (event.source === navigator.serviceWorker.controller && event.data === 'quorum:offline-ready') {
        offlineReady = true;
      }
    });
    navigator.serviceWorker.addEventListener('controllerchange', checkOffline);
    checkOffline();
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  return {
    get installed() { return installed; },
    get offlineReady() { return offlineReady; },
    async prompt() {
      if (!installEvent) return false;
      const pending = installEvent;
      installEvent = null;
      try {
        await pending.prompt();
        return true;
      } catch {
        return false;
      }
    }
  };
})();
