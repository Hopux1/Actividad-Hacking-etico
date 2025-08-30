// Colecta metadatos seguros expuestos por el navegador (sin técnicas invasivas)
(function () {
  const $ = (id) => document.getElementById(id);
  function fillBasics() {
    const w = window.screen.width;
    const h = window.screen.height;
    $('screen_resolution').value = `${w}x${h}`;
    try { $('timezone').value = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { $('timezone').value = ''; }
    $('language').value = navigator.language || navigator.userLanguage || '';
  }
  function askGeo() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        $('geo_lat').value = pos.coords.latitude;
        $('geo_lon').value = pos.coords.longitude;
      },
      () => {},
      { enableHighAccuracy: false, timeout: 3000, maximumAge: 0 }
    );
  }
  fillBasics();
  askGeo();
})();
