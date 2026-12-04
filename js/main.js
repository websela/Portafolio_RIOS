document.documentElement.classList.add("js");
var P = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v18l15-9z"/></svg>';
/* r: h = horizontal 16:9, v = vertical 9:16 */
var TH = {};
function thumb(b, id) {
  var m = new Image(),
    s = ["maxresdefault", "hqdefault"],
    k = 0,
    u = TH[id] ? [TH[id]] : [];
  m.alt = "";
  m.className = "th";
  function nx() {
    var x = u.shift();
    if (!x && k < 2) x = "https://i.ytimg.com/vi/" + id + "/" + s[k++] + ".jpg";
    if (x) m.src = x;
  }
  m.onload = function () {
    if (m.naturalWidth > 160) {
      b.insertBefore(m, b.firstChild);
      b.classList.add("has");
    } else nx();
  };
  m.onerror = nx;
  nx();
}
var G1 = [
  { id: "RLl9hp1M964", t: "MCP Dropi Noticias", r: "h" },
  { id: "etDixuueTJQ", t: "Lanzamiento Dropi", r: "h" },
  { id: "PSRIZHNWdfk", t: "Hackaton Dropi", r: "v" },
  { id: "B7QIMbMZjU8", t: "Reel 300 órdenes", r: "v" },
  { id: "9i3SJw_nLzI", t: "Cuarenta mil órdenes", r: "v" },
  { id: "uwr5_Hxha34", t: "Dropi Card", r: "v" },
  { id: "5eNUGMFnQeA", t: "Día de la Madre", r: "h" },
];
var G2 = [
  {
    id: "4ZC7nxepapM",
    t: "Apertura Dropi en Bogotá",
    r: "h",
    s: "Grabación, realización audiovisual y fotografía",
  },
  { id: "4qTIuIyVaA0", t: "Expo Winners, día 1", r: "v", s: "Cubrimiento del evento" },
  { id: "KOUrzdkhyxg", t: "Ecomwom", r: "v", s: "Cubrimiento de la transmisión en vivo" },
];
function build(el, L) {
  L.forEach(function (v, i) {
    var f = document.createElement("figure");
    f.className = "vi rv " + v.r;
    var n = ("0" + (i + 1)).slice(-2),
      h;
    if (v.id) {
      h =
        '<button class="vp" type="button" aria-label="Reproducir ' +
        v.t +
        '"><span class="n">' +
        n +
        '</span><span class="pl">' +
        P +
        "</span></button>";
    } else {
      h =
        '<div class="vp">' +
        (v.img
          ? '<img src="' + v.img + '" alt="Fotograma del video Día de la Madre" loading="lazy">'
          : "") +
        "</div>";
    }
    f.innerHTML =
      h + "<figcaption>" + v.t + (v.s ? "<small>" + v.s + "</small>" : "") + "</figcaption>";
    var b = f.querySelector("button");
    if (b) thumb(b, v.id);
    if (b)
      b.onclick = function () {
        var d = document.createElement("iframe");
        d.className = "fr";
        d.title = v.t;
        d.loading = "lazy";
        d.allowFullscreen = true;
        d.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
        d.src =
          "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0&playsinline=1";
        b.replaceWith(d);
      };
    el.appendChild(f);
  });
}
build(document.getElementById("g1"), G1);
build(document.getElementById("g2"), G2);
var mb = document.querySelector(".mb"),
  nv = document.getElementById("nav");
mb.onclick = function () {
  var o = nv.classList.toggle("open");
  mb.setAttribute("aria-expanded", o);
};
nv.addEventListener("click", function (e) {
  if (e.target.tagName == "A") {
    nv.classList.remove("open");
    mb.setAttribute("aria-expanded", "false");
  }
});
var els = document.querySelectorAll(".rv");
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  els.forEach(function (e) {
    io.observe(e);
  });
} else {
  els.forEach(function (e) {
    e.classList.add("in");
  });
}
