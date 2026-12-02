import { defineComponent } from "../component";

const STORAGE_KEY = "breeze-sidebar-scroll";

defineComponent(".bz-sidebar-primary", el => {
  const saved = sessionStorage.getItem(STORAGE_KEY);
  if (saved) el.scrollTop = +saved;

  const current = el.querySelector<HTMLElement>("a.current:not([href^='#'])")
    ?? el.querySelector<HTMLElement>("a.current");

  if (current) {
    const box = el.getBoundingClientRect();
    const link = current.getBoundingClientRect();
    if (link.top < box.top || link.bottom > box.bottom) {
      el.scrollTop += link.top - box.top - (box.height - link.height) / 2;
    }
  }

  const save = () => sessionStorage.setItem(STORAGE_KEY, String(el.scrollTop));
  window.addEventListener("pagehide", save);

  return () => window.removeEventListener("pagehide", save);
});
