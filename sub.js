/* 下層ページの小さな動き：ヘッダーの影・進み具合の線・表示のアニメーション。動きを減らす設定では何もしない */
(function () {
  'use strict';
  var D = document.documentElement;
  var hd = document.querySelector('.hd');
  var bar = document.querySelector('.bar0');
  var tick = false;
  function upd() {
    tick = false;
    var y = window.pageYOffset || D.scrollTop || 0;
    if (hd) hd.classList.toggle('s', y > 8);
    if (bar) {
      var h = (D.scrollHeight - window.innerHeight) || 1;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / h)) + ')';
    }
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  window.addEventListener('resize', upd);
  upd();
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  var sel = '.ph,.lead,.toc,main>h2,.pains li,.flow,.jobs li,.split>div,.ex,.chart,.tbl,.steps li,.qa,.rel li,.map,.cards li,.scales>div,.warn,.help,.cta,.author';
  var els = [].slice.call(document.querySelectorAll(sel));
  if (!els.length) return;
  D.classList.add('pj');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (el, i) {
    var sib = el.parentElement ? [].indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty('--d', Math.min(sib, 5) * 0.06 + 's');
    el.classList.add('rv');
    io.observe(el);
  });
})();
