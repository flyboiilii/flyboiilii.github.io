(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[358],{1690:(e,s,n)=>{Promise.resolve().then(n.t.bind(n,7150,23)),Promise.resolve().then(n.t.bind(n,1959,23)),Promise.resolve().then(n.t.bind(n,7989,23)),Promise.resolve().then(n.t.bind(n,3886,23)),Promise.resolve().then(n.t.bind(n,9766,23)),Promise.resolve().then(n.t.bind(n,5278,23)),Promise.resolve().then(n.t.bind(n,8924,23)),Promise.resolve().then(n.t.bind(n,4431,23)),Promise.resolve().then(n.bind(n,622))},9393:()=>{}},e=>{var s=s=>e(e.s=s);e.O(0,[441,255],()=>(s(1666),s(1690))),_N_E=e.O()}]);
;/* Reel match (25 Dec). Runs after the page has loaded, touches only classes, styles and the counters' text. */
(function () {
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function grove() {
    var beds = document.querySelector(".pk-beds"); if (!beds || beds.dataset.reel) return; beds.dataset.reel = "1";
    var rows = Array.prototype.slice.call(beds.querySelectorAll("li"));
    rows.forEach(function (li) { Array.prototype.forEach.call(li.querySelectorAll("em"), function (e, k) { e.style.setProperty("--k", k); }); });
    if (calm || !("IntersectionObserver" in window)) return;
    var r = beds.getBoundingClientRect(); if (r.top < innerHeight * .75 && r.bottom > 0) return; /* already in view: keep it as it is */
    beds.classList.add("reel-wait");
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; io.disconnect();
      beds.classList.remove("reel-wait"); beds.classList.add("reel-go");
      rows.forEach(function (li) {
        var b = li.querySelector("b"); if (!b) return; var to = parseInt(b.textContent, 10); if (!to) return;
        var n = li.querySelectorAll("em").length, ms = Math.max(500, n * 18 + 350), t0 = performance.now();
        (function tick(t) { var p = Math.max(0, Math.min(1, (t - t0) / ms)), e = 1 - Math.pow(1 - p, 3); b.textContent = String(Math.round(e * to)); if (p < 1) requestAnimationFrame(tick); else b.textContent = String(to); })(t0);
      });
    }, { threshold: .3 });
    io.observe(beds);
  }
  var was = 0, fired = false;
  function burst(pic) {
    if (calm) return;
    pic.classList.remove("pk-reel-pop"); void pic.offsetWidth; pic.classList.add("pk-reel-pop");
    var crown = pic.querySelector(".is-well"); if (!crown) return;
    var pr = pic.getBoundingClientRect(), cr = crown.getBoundingClientRect();
    var cx = cr.left - pr.left + cr.width / 2, cy = cr.top - pr.top + cr.height * .55, w = cr.width;
    var box = document.createElement("div"); box.className = "pk-reel-leaves";
    for (var i = 0; i < 22; i++) {
      var a = Math.random() * Math.PI * 2, d = w * (.55 + Math.random() * .9), s = document.createElement("span");
      s.style.cssText = "--x0:" + (cx + Math.cos(a) * w * .18) + "px;--y0:" + (cy + Math.sin(a) * w * .14) + "px;--dx:" + Math.cos(a) * d + "px;--dy:" + (Math.sin(a) * d * .7 + w * .25) + "px;--r:" + (Math.random() * 540 - 270) + "deg;--d:" + Math.random() * 120 + "ms";
      box.appendChild(s);
    }
    pic.appendChild(box); setTimeout(function () { box.remove(); }, 1600);
  }
  function watch() {
    var pic = document.querySelector(".pk-picture"); if (!pic) return;
    var w = parseFloat(pic.style.getPropertyValue("--well")); if (isNaN(w)) w = pic.getAttribute("data-n") === "3" ? 1 : 0;
    if (w >= .45 && was < .45 && !fired) { fired = true; burst(pic); }
    if (w < .1) fired = false;
    was = w;
  }
  function start() {
    grove(); watch();
    addEventListener("scroll", function () { requestAnimationFrame(watch); }, { passive: true });
    new MutationObserver(watch).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-n"] });
  }
  function later() { setTimeout(start, 400); }
  if (document.readyState === "complete") later(); else addEventListener("load", later);
})();
