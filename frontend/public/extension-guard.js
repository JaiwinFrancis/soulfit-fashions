(function () {
  function isExtensionSource(source, stack) {
    var combined = String(source || '') + ' ' + String(stack || '');
    return (
      combined.indexOf('chrome-extension://') !== -1 ||
      combined.indexOf('moz-extension://') !== -1 ||
      combined.indexOf('safari-extension://') !== -1
    );
  }

  window.addEventListener(
    'error',
    function (event) {
      var stack =
        event && event.error && event.error.stack ? event.error.stack : '';
      if (isExtensionSource(event && event.filename, stack)) {
        event.preventDefault();
        if (typeof event.stopImmediatePropagation === 'function') {
          event.stopImmediatePropagation();
        }
      }
    },
    true
  );

  window.addEventListener(
    'unhandledrejection',
    function (event) {
      var reason = event && event.reason;
      var stack =
        reason && reason.stack ? reason.stack : String(reason || '');
      if (isExtensionSource('', stack)) {
        event.preventDefault();
        if (typeof event.stopImmediatePropagation === 'function') {
          event.stopImmediatePropagation();
        }
      }
    },
    true
  );
})();
