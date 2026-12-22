// 언어 전환 (영어 기본, 한국어 선택). 선택한 언어는 브라우저에 저장됩니다.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('[data-lang-toggle]');
  if (!btn) return;

  function apply(lang) {
    if (lang === 'ko') root.setAttribute('data-lang', 'ko');
    else root.removeAttribute('data-lang');
    root.lang = lang;
    btn.setAttribute('aria-label', lang === 'ko' ? 'Switch to English' : '한국어로 보기');
  }

  apply(root.getAttribute('data-lang') === 'ko' ? 'ko' : 'en');

  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-lang') === 'ko' ? 'en' : 'ko';
    apply(next);
    try { localStorage.setItem('lang', next); } catch (e) {}
  });
})();
