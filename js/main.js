/* Kinanti Portfolio scripts, extracted from index.html */

/* --- script 1 --- */
      (function () {
        var DESIGN_WIDTH = 1512;

        function fitToViewport() {
          var viewportWidth = document.documentElement.clientWidth;
          // The zoom only exists to fit the fixed 1512px desktop canvas
          // into narrower desktop windows. At 1240px and below, the
          // responsive stylesheet lays the page out fluidly, and zooming
          // there shrinks that layout to a fraction of its real size.
          var scale =
            viewportWidth > 1240
              ? Math.min(1, viewportWidth / DESIGN_WIDTH)
              : 1;
          document.documentElement.style.zoom = scale;

          // The page is scaled with CSS zoom, so 100vh no longer matches the
          // visible viewport. Convert the viewport height into design pixels.
          var viewportHeight = window.innerHeight / scale;
          document.documentElement.style.setProperty("--hero-vh", viewportHeight + "px");

          var hero = document.querySelector(".hero-section");
          if (!hero) return;

          var frame19 = hero.querySelector('.pn-frame-19');
          var actions = hero.querySelector('.pn-frame-26');
          if (!frame19 || !actions) return;

          // Shrink the decorative offset on shorter screens so the hero always
          // fills exactly one viewport instead of overflowing past it.
          var styles = getComputedStyle(hero);
          var fixedHeight =
            parseFloat(styles.paddingTop) +
            parseFloat(styles.paddingBottom) +
            parseFloat(styles.gap) +
            frame19.offsetHeight +
            actions.offsetHeight;
          var offset = Math.max(0, Math.min(411, viewportHeight - fixedHeight));
          document.documentElement.style.setProperty("--hero-offset", offset + "px");
        }

        fitToViewport();
        window.addEventListener("resize", fitToViewport);
        window.addEventListener("load", fitToViewport);
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(fitToViewport);
        }
      })();
    

/* --- script 2 --- */
      (function () {
        var container = document.querySelector(".experience-cards");
        if (!container) return;

        var cards = container.querySelectorAll(".exp-card, .exp-ornament");
        if (!cards.length) return;

        function dropCards() {
          cards.forEach(function (card) {
            card.classList.add("is-dropped");
          });
        }

        if (!("IntersectionObserver" in window)) {
          dropCards();
          return;
        }

        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                dropCards();
                observer.disconnect();
              }
            });
          },
          { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
        );

        observer.observe(container);
      })();
    

/* --- script 3 --- */
      (function () {
        var stack = document.querySelector(".project-stack");
        if (!stack) return;

        if (
          window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          return;
        }

        var items = Array.prototype.slice
          .call(stack.children)
          .filter(function (wrap) {
            return wrap.classList.contains("project-card");
          })
          .map(function (wrap) {
            return {
              wrap: wrap,
              parts: Array.prototype.slice.call(wrap.children),
              pinTop: 0,
              sticky: false,
              lastY: null
            };
          });

        var ZONE = 260;
        var scale = 1;
        var ticking = false;

        function measure() {
          var zoomValue = parseFloat(
            getComputedStyle(document.documentElement).zoom
          );
          scale = isNaN(zoomValue) || !zoomValue ? 1 : zoomValue;

          items.forEach(function (item) {
            var cs = getComputedStyle(item.wrap);
            var top = parseFloat(cs.top);
            item.pinTop = (isNaN(top) ? 0 : top) * scale;
            item.sticky = cs.position === "sticky";
          });
        }

        function setOffset(item, y) {
          y = Math.round(y * 100) / 100;
          if (item.lastY === y) return;
          item.lastY = y;
          item.parts.forEach(function (part) {
            part.style.translate = y ? "0 " + y + "px" : "";
          });
        }

        function update() {
          ticking = false;
          if (!stack.getClientRects().length) return;

          items.forEach(function (item) {
            var y = 0;

            if (item.sticky) {
              var distance =
                item.wrap.getBoundingClientRect().top - item.pinTop;
              var range = ZONE * scale;

              if (distance > 0 && distance < range) {
                // Magnetic pull, strengthened: inside the zone the card
                // is drawn toward its pin point with a squared falloff
                // scaled by 1.6, so mid-approach it rides up to about
                // 60px ahead of the raw scroll position, then settles
                // flush as it pins. The pull is capped at 85% of the
                // remaining distance, so the card never overshoots
                // past its stop.
                var t = distance / range;
                var remaining = 1 - t;
                y = -Math.min(
                  distance * remaining * remaining * 1.6,
                  distance * 0.85
                );
              }
            }

            setOffset(item, y);
          });
        }

        function schedule() {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(update);
        }

        measure();
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", function () {
          measure();
          schedule();
        });
      })();
    

/* --- script 4 --- */
      (function () {
        var group = document.querySelector(
          '.pn-frame-8849 > .pn-frame-8857'
        );
        if (!group) return;

        var phones = group.querySelectorAll(".superindo-phone");
        if (!phones.length) return;

        var shown = false;
        var observer = null;

        function showPhones() {
          if (shown) return;
          shown = true;
          phones.forEach(function (phone) {
            phone.classList.add("is-in");
          });
          if (observer) observer.disconnect();
          window.removeEventListener("scroll", check);
          window.removeEventListener("resize", check);
        }

        function check() {
          var rect = group.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
            showPhones();
          }
        }

        if ("IntersectionObserver" in window) {
          observer = new IntersectionObserver(
            function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) showPhones();
              });
            },
            { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
          );
          observer.observe(group);
        }

        window.addEventListener("scroll", check, { passive: true });
        window.addEventListener("resize", check);
        check();
      })();
    

/* --- script 5 --- */
      (function () {
        var group = document.querySelector(
          '.pn-frame-8849 > .pn-frame-8856'
        );
        if (!group) return;

        var phones = group.querySelectorAll(".ayosehat-phone");
        if (!phones.length) return;

        var shown = false;
        var observer = null;

        function showPhones() {
          if (shown) return;
          shown = true;
          phones.forEach(function (phone) {
            phone.classList.add("is-in");
          });
          if (observer) observer.disconnect();
          window.removeEventListener("scroll", check);
          window.removeEventListener("resize", check);
        }

        function check() {
          var rect = group.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
            showPhones();
          }
        }

        if ("IntersectionObserver" in window) {
          observer = new IntersectionObserver(
            function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) showPhones();
              });
            },
            { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
          );
          observer.observe(group);
        }

        window.addEventListener("scroll", check, { passive: true });
        window.addEventListener("resize", check);
        check();
      })();
    

/* --- script 6 --- */
      (function () {
        var section = document.querySelector(".how-section");
        if (!section) return;

        var shown = false;
        var observer = null;

        function animateSection() {
          if (shown) return;
          shown = true;
          section.classList.add("is-animated");
          if (observer) observer.disconnect();
          window.removeEventListener("scroll", check);
          window.removeEventListener("resize", check);
        }

        function check() {
          var rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
            animateSection();
          }
        }

        if ("IntersectionObserver" in window) {
          observer = new IntersectionObserver(
            function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) animateSection();
              });
            },
            { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
          );
          observer.observe(section);
        }

        window.addEventListener("scroll", check, { passive: true });
        window.addEventListener("resize", check);
        check();
      })();
    

/* --- script 7 --- */
      (function () {
        var card = document.querySelector('#contact .pn-brand');
        if (!card) return;

        var targets = [
          card,
          document.querySelector("#contact .contact-blue-sticker"),
        ].filter(Boolean);

        function playAlert() {
          targets.forEach(function (element) {
            element.classList.remove("is-alerting");
            void element.offsetWidth;
            element.classList.add("is-alerting");
          });
        }

        function isCardVisible() {
          var rect = card.getBoundingClientRect();
          return rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
        }

        function alertWhenVisible() {
          if (isCardVisible()) {
            playAlert();
            return;
          }

          var onScroll = function () {
            if (!isCardVisible()) return;
            window.removeEventListener("scroll", onScroll);
            playAlert();
          };

          window.addEventListener("scroll", onScroll, { passive: true });
          window.setTimeout(function () {
            window.removeEventListener("scroll", onScroll);
          }, 2500);
        }

        targets.forEach(function (element) {
          element.addEventListener("animationend", function () {
            element.classList.remove("is-alerting");
          });
        });

        document.addEventListener("click", function (event) {
          var link = event.target.closest('a[href="#contact"]');
          if (!link) return;
          alertWhenVisible();
        });
      })();
    

/* --- script 8 --- */
      (function () {
        var clock = document.querySelector("[data-live-clock]");
        if (!clock) return;

        var formatter = null;
        try {
          formatter = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Jakarta",
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23",
          });
        } catch (error) {
          formatter = null;
        }

        function updateClock() {
          var now = new Date();
          var hours;
          var minutes;

          if (formatter) {
            var parts = formatter.formatToParts(now);
            parts.forEach(function (part) {
              if (part.type === "hour") hours = part.value;
              if (part.type === "minute") minutes = part.value;
            });
          }

          if (hours === undefined || minutes === undefined) {
            var utc = now.getTime() + now.getTimezoneOffset() * 60000;
            var jakarta = new Date(utc + 7 * 3600000);
            hours = String(jakarta.getUTCHours()).padStart(2, "0");
            minutes = String(jakarta.getUTCMinutes()).padStart(2, "0");
          }

          clock.textContent = hours + "." + minutes + " GMT+7";
        }

        updateClock();
        window.setInterval(updateClock, 1000);
      })();
    

/* --- script 9 --- */
      (function () {
        var nav = document.querySelector('.site-header');
        if (!nav) return;

        function updateNavPadding() {
          var scrolled = window.scrollY > 8;
          nav.classList.toggle("is-stuck", scrolled);
        }

        window.addEventListener("scroll", updateNavPadding, { passive: true });
        updateNavPadding();
      })();
    

/* --- script 10 --- */
      (function () {
        function normalize(path) {
          return path.replace(/\.html$/, "").replace(/\/$/, "");
        }

        document.addEventListener("click", function (event) {
          var target = event.target;
          var link = target && target.closest ? target.closest("a[href]") : null;
          if (!link || link.target || link.hasAttribute("download")) return;

          var url;
          try {
            url = new URL(link.getAttribute("href"), window.location.href);
          } catch (e) {
            return;
          }
          if (url.origin !== window.location.origin || url.hash) return;
          if (normalize(url.pathname) !== normalize(window.location.pathname)) return;

          // A link to the page already open (back-to-top, logo, the current
          // nav item) would normally reload the page. Glide to the top
          // instead, instantly when the user prefers reduced motion.
          // While the inertial engine (script 12) is active it owns all
          // scrolling, so hand the glide to it first.
          event.preventDefault();
          if (window.__kpSmoothTo && window.__kpSmoothTo(0)) return;
          var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        });
      })();

/* --- script 11 --- */
      (function () {
        // Smooth scrolling for in-page anchor links (for example #contact).
        // The stylesheet already sets scroll-behavior: smooth on html; this
        // handler makes the glide explicit on every page, keeps the URL
        // hash in sync without the browser's instant jump, and honours
        // reduced motion. scrollIntoView respects the scroll-padding-top
        // set in the CSS, so targets stop below the sticky header.
        function normalize(path) {
          return path.replace(/\.html$/, "").replace(/\/$/, "");
        }

        document.addEventListener("click", function (event) {
          var target = event.target;
          var link = target && target.closest ? target.closest("a[href]") : null;
          if (!link || link.target || link.hasAttribute("download")) return;

          var url;
          try {
            url = new URL(link.getAttribute("href"), window.location.href);
          } catch (e) {
            return;
          }
          if (url.origin !== window.location.origin) return;
          if (normalize(url.pathname) !== normalize(window.location.pathname)) return;
          if (!url.hash || url.hash === "#") return;

          var el = document.getElementById(url.hash.slice(1));
          if (!el) return;

          event.preventDefault();
          // While the inertial engine (script 12) is active it owns all
          // scrolling: hand it the target position, honouring the same
          // scroll-padding offset scrollIntoView would have used.
          var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
          var y = el.getBoundingClientRect().top + window.scrollY - pad;
          if (window.__kpSmoothTo && window.__kpSmoothTo(y)) {
            try {
              history.pushState(null, "", url.hash);
            } catch (e) {}
            return;
          }
          var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
          try {
            history.pushState(null, "", url.hash);
          } catch (e) {}
        });
      })();

/* --- script 12 --- */
      (function () {
        // Inertial smooth scrolling for the mouse wheel, the lerp engine
        // pattern: wheel deltas accumulate into a target position and a
        // requestAnimationFrame loop eases the real scroll position
        // toward it, 10% of the remaining distance per frame, snapping
        // the last 0.4px. Active only on wide screens with a fine
        // pointer and no reduced-motion preference; touch, mobile,
        // keyboard and scrollbar keep native scrolling. While active it
        // owns all scrolling on the page: scripts 10 and 11 hand their
        // glides to it through window.__kpSmoothTo, and the kp-smooth
        // class on <html> switches the CSS scroll-behavior off so the
        // two smoothing layers never fight.
        var mqFine = window.matchMedia("(pointer: fine)");
        var mqWide = window.matchMedia("(min-width: 721px)");
        var mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

        var target = window.scrollY,
          current = target,
          applied = target,
          raf = 0;

        function active() {
          return mqFine.matches && mqWide.matches && !mqReduce.matches;
        }

        function maxScroll() {
          return Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
        }

        function loop() {
          raf = 0;
          if (Math.abs(window.scrollY - applied) > 2) {
            // Something else scrolled (scrollbar drag, a native jump):
            // resync to it and let it be.
            target = current = applied = window.scrollY;
            return;
          }
          current += (target - current) * 0.1;
          if (Math.abs(target - current) < 0.4) current = target;
          window.scrollTo(0, current);
          applied = window.scrollY;
          if (current !== target) raf = requestAnimationFrame(loop);
        }

        function kick() {
          if (!raf) raf = requestAnimationFrame(loop);
        }

        function cancel() {
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
        }

        function insideScrollable(node) {
          for (
            ;
            node && node.nodeType === 1 && node !== document.body;
            node = node.parentElement
          ) {
            if (
              node.scrollHeight > node.clientHeight + 1 &&
              /(auto|scroll)/.test(getComputedStyle(node).overflowY)
            ) {
              return true;
            }
          }
          return false;
        }

        window.addEventListener(
          "wheel",
          function (event) {
            if (!active()) return;
            if (
              event.ctrlKey ||
              event.defaultPrevented ||
              Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
              document.documentElement.style.overflow === "hidden" ||
              insideScrollable(event.target)
            ) {
              return;
            }
            event.preventDefault();
            if (!raf) target = current = applied = window.scrollY;
            var delta =
              event.deltaMode === 1
                ? event.deltaY * 16
                : event.deltaMode === 2
                  ? event.deltaY * window.innerHeight
                  : event.deltaY;
            target = Math.max(0, Math.min(maxScroll(), target + delta));
            kick();
          },
          { passive: false }
        );

        window.addEventListener("keydown", cancel, true);
        window.addEventListener("pointerdown", cancel, true);

        // Glide to an absolute Y through the engine. Returns false when
        // the engine is not active here, so callers fall back to their
        // own native glide.
        window.__kpSmoothTo = function (y) {
          if (!active()) return false;
          if (!raf) current = applied = window.scrollY;
          target = Math.max(0, Math.min(maxScroll(), y));
          kick();
          return true;
        };

        function syncClass() {
          document.documentElement.classList.toggle("kp-smooth", active());
          if (!active()) cancel();
        }
        syncClass();
        [mqFine, mqWide, mqReduce].forEach(function (mq) {
          if (mq.addEventListener) mq.addEventListener("change", syncClass);
        });
      })();

