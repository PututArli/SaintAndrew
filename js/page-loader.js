// Unobtrusive top progress bar when async page data takes more than 160ms.
(function () {
  var BAR_ID = 'sa-top-progress';
  var hidden = false;
  var showTimer = null;
  var maxTimer = null;

  function showBar() {
    if (hidden || document.getElementById(BAR_ID) || !document.body) return;
    var bar = document.createElement('div');
    bar.id = BAR_ID;
    bar.setAttribute('aria-hidden', 'true');
    bar.style.cssText = [
      'position:fixed', 'top:0', 'left:0', 'height:3px', 'width:68%',
      'z-index:100000', 'background:linear-gradient(90deg,#855E08,#E5C158)',
      'transition:width 0.35s ease, opacity 0.25s ease', 'pointer-events:none'
    ].join(';');
    document.body.appendChild(bar);
  }

  function hide() {
    if (hidden) return;
    hidden = true;
    clearTimeout(showTimer);
    clearTimeout(maxTimer);
    var bar = document.getElementById(BAR_ID);
    if (!bar) return;
    bar.style.width = '100%';
    bar.style.opacity = '0';
    setTimeout(function () {
      if (bar.parentNode) bar.parentNode.removeChild(bar);
    }, 280);
  }

  showTimer = setTimeout(showBar, 160);
  maxTimer = setTimeout(hide, 1800);
  window.hidePageLoader = hide;
})();
