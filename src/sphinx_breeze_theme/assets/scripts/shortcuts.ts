document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    // Only our own trigger: DocSearch replaces it and handles Ctrl+K itself.
    const link = document.querySelector<HTMLElement>(".bz-search-trigger");
    if (link) {
      e.preventDefault();
      link.click();
    }
  }
});
