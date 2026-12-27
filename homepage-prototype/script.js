(() => {
  "use strict";
  const button = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!button || !nav) return;
  const mobile = window.matchMedia("(max-width: 760px)");
  function setMenu(open) {
    button.setAttribute("aria-expanded", String(open));
    nav.hidden = mobile.matches && !open;
  }
  function sync() {
    button.hidden = !mobile.matches;
    setMenu(!mobile.matches);
  }
  const toggleMenu = () => setMenu(button.getAttribute("aria-expanded") !== "true");
  button.addEventListener("click", toggleMenu);
  button.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!event.repeat) toggleMenu();
    }
  });
  nav.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !mobile.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    location.hash = link.hash;
    target.setAttribute("tabindex", "-1");
    target.focus({preventScroll: true});
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && mobile.matches && button.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      button.focus();
    }
  });
  if (mobile.addEventListener) mobile.addEventListener("change", sync);
  else mobile.addListener(sync);
  sync();
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const update = () => {
    const current = location.hash || "#home";
    links.forEach(link => {
      if (link.getAttribute("href") === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  window.addEventListener("hashchange", update);
  update();
})();
