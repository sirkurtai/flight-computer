(function () {
  'use strict';

  var P = window.FCProbe;
  var sensors = {
    orientation: { label: 'Pusula ve eğim (DeviceOrientation)', supported: 'DeviceOrientationEvent' in window, permission: null, started: false, eventCount: 0, lastEventAt: null, last: null, note: '' },
    motion: { label: 'İvmeölçer ve jiroskop (DeviceMotion)', supported: 'DeviceMotionEvent' in window, permission: null, started: false, eventCount: 0, lastEventAt: null, last: null, note: '' },
    gps: { label: 'GPS konumu (Geolocation)', supported: 'geolocation' in navigator, permission: null, started: false, eventCount: 0, lastEventAt: null, last: null, note: '' },
    barometer: { label: 'Barometre (PressureSensor)', supported: 'PressureSensor' in window, permission: null, started: false, eventCount: 0, lastEventAt: null, last: null, note: '' }
  };

  var $ = function (id) { return document.getElementById(id); };
  var tbody = $('rows');

  function touch(s, value) {
    s.eventCount += 1;
    s.lastEventAt = Date.now();
    s.last = value;
  }

  function needsPermissionCall(Ctor) {
    return Ctor && typeof Ctor.requestPermission === 'function';
  }

  // Called synchronously from the button tap so iOS keeps the user gesture.
  function requestOrientation() {
    var s = sensors.orientation;
    if (!s.supported) return Promise.resolve();
    var p = needsPermissionCall(window.DeviceOrientationEvent)
      ? DeviceOrientationEvent.requestPermission()
      : Promise.resolve('granted');
    return p.then(function (r) {
      s.permission = r === 'granted' ? 'granted' : 'denied';
      if (s.permission === 'granted' && !s.started) {
        window.addEventListener('deviceorientation', onOrientation);
        s.started = true;
      }
    }).catch(function (e) { s.permission = 'denied'; s.note = e.message; });
  }

  function requestMotion() {
    var s = sensors.motion;
    if (!s.supported) return Promise.resolve();
    var p = needsPermissionCall(window.DeviceMotionEvent)
      ? DeviceMotionEvent.requestPermission()
      : Promise.resolve('granted');
    return p.then(function (r) {
      s.permission = r === 'granted' ? 'granted' : 'denied';
      if (s.permission === 'granted' && !s.started) {
        window.addEventListener('devicemotion', onMotion);
        s.started = true;
      }
    }).catch(function (e) { s.permission = 'denied'; s.note = e.message; });
  }

  function onOrientation(e) {
    touch(sensors.orientation, {
      alpha: e.alpha, beta: e.beta, gamma: e.gamma,
      webkitCompassHeading: typeof e.webkitCompassHeading === 'number' ? e.webkitCompassHeading : null
    });
  }

  function onMotion(e) {
    var a = e.accelerationIncludingGravity || {};
    var r = e.rotationRate || {};
    touch(sensors.motion, { ax: a.x, ay: a.y, az: a.z, rx: r.alpha, ry: r.beta, rz: r.gamma });
  }

  function startGps() {
    var s = sensors.gps;
    if (!s.supported || s.started) return;
    s.started = true;
    navigator.geolocation.watchPosition(function (pos) {
      s.permission = 'granted';
      var c = pos.coords;
      touch(s, { lat: c.latitude, lon: c.longitude, gpsAlt: c.altitude, altAccuracy: c.altitudeAccuracy, accuracy: c.accuracy, speed: c.speed, heading: c.heading });
    }, function (err) {
      if (err.code === 1) s.permission = 'denied';
      s.note = err.message;
    }, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
  }

  function startBarometer() {
    var s = sensors.barometer;
    if (!s.supported) {
      s.note = 'Safari bu sensör için web API sunmuyor. Native uygulama gerekir.';
      return;
    }
    try {
      var sensor = new window.PressureSensor({ frequency: 1 });
      sensor.onreading = function () { touch(s, { hPa: sensor.pressure / 100 }); };
      sensor.onerror = function (e) { s.note = e.error && e.error.message || 'hata'; };
      sensor.start();
      s.started = true;
    } catch (e) { s.note = e.message; }
  }

  function startAll() {
    var p1 = requestOrientation();
    var p2 = requestMotion();
    startGps();
    startBarometer();
    return Promise.all([p1, p2]);
  }

  function fmt(v, digits) {
    if (v === null || v === undefined || typeof v !== 'number' || isNaN(v)) return '—';
    return v.toFixed(digits === undefined ? 1 : digits);
  }

  function valuesText(s) {
    var v = s.last;
    if (!v) return '—';
    if ('alpha' in v) return 'α ' + fmt(v.alpha) + ' β ' + fmt(v.beta) + ' γ ' + fmt(v.gamma) + ' | pusula ' + fmt(v.webkitCompassHeading) + '°';
    if ('ax' in v) return 'a ' + fmt(v.ax, 2) + ' ' + fmt(v.ay, 2) + ' ' + fmt(v.az, 2) + ' m/s²';
    if ('lat' in v) return fmt(v.lat, 5) + ', ' + fmt(v.lon, 5) + ' | GPS irtifa ' + fmt(v.gpsAlt, 0) + ' m (±' + fmt(v.altAccuracy, 0) + ')';
    if ('hPa' in v) return fmt(v.hPa, 1) + ' hPa';
    return '—';
  }

  function ageText(s, now) {
    if (s.lastEventAt == null) return '—';
    return Math.round((now - s.lastEventAt) / 100) / 10 + ' sn önce';
  }

  function render() {
    var now = Date.now();
    tbody.innerHTML = '';
    Object.keys(sensors).forEach(function (id) {
      var s = sensors[id];
      var status = P.sensorStatus(Object.assign({ now: now }, s));
      var tr = document.createElement('tr');
      tr.innerHTML = '<td></td><td></td><td></td><td></td>';
      tr.children[0].textContent = s.label;
      tr.children[1].textContent = status;
      tr.children[1].className = status === P.STATUS.OK ? 'ok' : 'bad';
      tr.children[2].textContent = valuesText(s) + (s.note ? ' (' + s.note + ')' : '');
      tr.children[3].textContent = ageText(s, now) + ' · ' + s.eventCount + ' olay';
      tbody.appendChild(tr);
    });
    $('secure').textContent = window.isSecureContext ? 'Güvenli bağlam: evet' : 'Güvenli bağlam: hayır (sensörler çalışmayabilir)';
  }

  function snapshot() {
    var out = {};
    Object.keys(sensors).forEach(function (id) {
      var s = sensors[id];
      out[id] = { label: s.label, supported: s.supported, permission: s.permission, started: s.started, eventCount: s.eventCount, lastEventAt: s.lastEventAt, note: s.note, lastValue: s.last };
    });
    return out;
  }

  function exportDiagnostics() {
    var now = Date.now();
    var report = P.buildReport({ now: now, userAgent: navigator.userAgent, secureContext: window.isSecureContext, sensors: snapshot() });
    var blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'fc-stage1-' + now + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  $('start').addEventListener('click', function () { startAll(); });
  $('export').addEventListener('click', exportDiagnostics);
  setInterval(render, 500);
  render();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
