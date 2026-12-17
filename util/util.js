(function () {
  var links = document.querySelectorAll("nav ul a");
  var map = {};
  links.forEach(function (a) {
    map[a.getAttribute("href").slice(1)] = a;
  });
  var secs = document.querySelectorAll("section[id]");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) {
            a.classList.remove("on");
          });
          var a = map[e.target.id];
          if (a) a.classList.add("on");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  secs.forEach(function (s) {
    io.observe(s);
  });
})();
