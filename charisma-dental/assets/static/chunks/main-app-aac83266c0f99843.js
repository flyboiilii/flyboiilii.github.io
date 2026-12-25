(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[358],{9393:()=>{},9683:(e,s,n)=>{Promise.resolve().then(n.t.bind(n,7150,23)),Promise.resolve().then(n.t.bind(n,1959,23)),Promise.resolve().then(n.t.bind(n,7989,23)),Promise.resolve().then(n.t.bind(n,3886,23)),Promise.resolve().then(n.t.bind(n,9766,23)),Promise.resolve().then(n.t.bind(n,5278,23)),Promise.resolve().then(n.t.bind(n,8924,23)),Promise.resolve().then(n.t.bind(n,4431,23)),Promise.resolve().then(n.bind(n,622))}},e=>{var s=s=>e(e.s=s);e.O(0,[441,255],()=>(s(1666),s(9683))),_N_E=e.O()}]);
;/* Reel match (25 Dec): gold sparks when the implant crown lands (Charisma only). Adds one overlay inside the 3D box, never blocks dragging. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var armed = true, last = 0;
  function sparks(host) {
    var w = host.clientWidth, h = host.clientHeight, cx = w * .5, cy = h * .34, box = document.createElement("div");
    box.className = "ch-reel-sparks";
    for (var i = 0; i < 36; i++) {
      var a = -Math.PI * (.05 + Math.random() * .9), d = Math.min(w, h) * (.2 + Math.random() * .4), s = document.createElement("i");
      if (i % 4 === 3) a = Math.random() * Math.PI * 2;
      s.style.cssText = "--x:" + (cx + (Math.random() - .5) * w * .22) + "px;--y:" + (cy + (Math.random() - .5) * h * .05) + "px;--s:" + (3 + Math.random() * 4).toFixed(1) + "px;--dx:" + (Math.cos(a) * d * 1.3).toFixed(1) + "px;--dy:" + (Math.sin(a) * d).toFixed(1) + "px;--r:" + (Math.random() * 360 + 180).toFixed(0) + "deg;--d:" + (Math.random() * 90).toFixed(0) + "ms";
      box.appendChild(s);
    }
    var left = box.children.length; box.addEventListener("animationend", function () { if (--left <= 0) box.remove(); }); host.appendChild(box); setTimeout(function () { box.remove(); }, 6000);
  }
  function check() {
    var sec = document.getElementById("guide-implant"); if (!sec || !sec.classList.contains("seq-live")) return;
    var pin = sec.querySelector(".seq-pin"), host = sec.querySelector("[data-sequence-host]"); if (!pin || !host || !host.querySelector("canvas")) return;
    var span = sec.offsetHeight - pin.offsetHeight; if (span <= 0) return;
    var p = -sec.getBoundingClientRect().top / span;
    if (p < .8) armed = true;
    if (armed && p >= .96 && last < .96 && p < 1.15) { armed = false; setTimeout(function () { sparks(host); }, 180); }
    last = p;
  }
  function start() { check(); addEventListener("scroll", function () { requestAnimationFrame(check); }, { passive: true }); }
  if (document.readyState === "complete") setTimeout(start, 400); else addEventListener("load", function () { setTimeout(start, 400); });
})();
