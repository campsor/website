/* Season's greetings bar + popup. Hides itself after 3 January 2027 (visitor's local time). */
(function () {
  "use strict";
  const END = new Date(2027, 0, 4); // first moment it is no longer shown
  const KEY = "cc-festive-2026";    // set when the visitor closes the bar
  const root = document.documentElement;
  const bar = document.getElementById("festiveBar");
  const modal = document.getElementById("festiveModal");
  if (!bar || !modal || typeof modal.showModal !== "function") return;

  let dismissed = false;
  try { dismissed = !!localStorage.getItem(KEY); } catch (err) {}
  if (dismissed || new Date() >= END) return;

  bar.hidden = false;
  bar.getBoundingClientRect(); // commit the off-screen position so the slide-in animates
  root.classList.add("festive-on");

  document.getElementById("festiveDismiss").addEventListener("click", () => {
    root.classList.remove("festive-on");
    try { localStorage.setItem(KEY, "1"); } catch (err) {}
  });

  const snow = modal.querySelector(".festive-snow");
  document.getElementById("festiveOpen").addEventListener("click", () => {
    if (!snow.childElementCount) {
      for (let i = 0; i < 36; i++) {
        const flake = document.createElement("i");
        const size = 2 + Math.random() * 4;
        const secs = 7 + Math.random() * 8;
        flake.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
          `opacity:${0.3 + Math.random() * 0.6};animation-duration:${secs}s;animation-delay:-${Math.random() * secs}s`;
        snow.append(flake);
      }
    }
    modal.showModal();
    root.classList.add("festive-open");
  });
  document.getElementById("festiveClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); }); // outside the panel
  modal.addEventListener("close", () => root.classList.remove("festive-open"));       // also fires on Esc
})();
