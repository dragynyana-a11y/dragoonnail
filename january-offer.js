(function () {
  'use strict';
  var deadline = Date.parse('2027-01-01T00:00:00+03:00');
  var timer;
  function refresh() {
    clearTimeout(timer);
    var active = Date.now() < deadline;
    document.querySelectorAll('[data-january-offer]').forEach(function (el) { el.hidden = !active; });
    var remaining = deadline - Date.now();
    if (remaining > 0) timer = setTimeout(refresh, Math.min(remaining, 2147483647));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
}());
