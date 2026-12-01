/* إحصائيات أولامي — عدّاد زيارات خفيف. التركيب على أي صفحة:
   <script src="https://honda27.github.io/awlami-stats/stats.js" defer></script>
   يسجّل زيارة واحدة لكل صفحة في الجلسة. لا يجمع أي بيانات شخصية. */
(function () {
  'use strict';
  if (location.protocol === 'file:') return;
  try {
    if (sessionStorage.getItem('awl_stats_' + location.pathname)) return;
    sessionStorage.setItem('awl_stats_' + location.pathname, '1');
  } catch (e) {}
  var PROJECT = 'olami-family';
  var url = 'https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/siteStats';
  var site = location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/[^/]*$/, '');
  var doc = {
    fields: {
      site: { stringValue: location.hostname.replace(/^www\./, '') },
      path: { stringValue: location.pathname.slice(0, 200) },
      page: { stringValue: (document.title || '').slice(0, 120) },
      ref:  { stringValue: (document.referrer || '').slice(0, 200) },
      mob:  { booleanValue: /Mobi|Android/i.test(navigator.userAgent) },
      ts:   { timestampValue: new Date().toISOString() }
    }
  };
  try {
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(doc), keepalive: true })
      .catch(function () {});
  } catch (e) {}
})();
