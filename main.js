(function () {
  // 目录高亮、滚动后的顶栏边线、入场动画，以及复制邮箱。
  var bar = document.querySelector(".topbar");
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function spy() {
    var marker = Math.min(180, window.innerHeight * 0.33);
    var current = null;
    var nearBottom = window.scrollY > 80 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
    if (nearBottom && sections.length) {
      current = sections[sections.length - 1];
    } else {
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= marker) current = section;
      });
    }
    links.forEach(function (link) {
      var on = current && link.getAttribute("href") === "#" + current.id;
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    if (bar) bar.classList.toggle("is-scrolled", window.scrollY > 4);
  }

  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        spy();
        ticking = false;
      });
    },
    { passive: true }
  );
  spy();

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!reduceMotion.matches && "IntersectionObserver" in window && reveals.length) {
    document.documentElement.classList.add("js-reveal");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    reveals.forEach(function (node) {
      observer.observe(node);
    });
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value).catch(function () {
        fallbackCopy(value);
      });
    }
    try {
      fallbackCopy(value);
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  function fallbackCopy(value) {
    var input = document.createElement("textarea");
    input.value = value;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.left = "-999px";
    document.body.appendChild(input);
    input.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(input);
    if (!ok) throw new Error("copy failed");
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (btn) {
    var label = btn.textContent;
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-copy")).then(
        function () {
          btn.textContent = "已复制";
          btn.classList.add("is-copied");
        },
        function () {
          btn.textContent = "请手动复制";
          btn.classList.remove("is-copied");
        }
      ).then(function () {
        window.setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove("is-copied");
        }, 1600);
      });
    });
  });
})();
