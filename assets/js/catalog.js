(() => {
  const search = document.querySelector(".gear-search");
  const categories = document.querySelector(".categories");
  if (!categories) return;

  const input = search.querySelector("input");
  const status = search.querySelector('[role="status"]');
  const normalize = (text) => text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");
  const packages = new Set(Array.from(document.querySelectorAll(".item p a"), (link) => normalize(link.textContent)));
  const groups = Array.from(categories.querySelectorAll("a"), (link) => {
    const section = document.getElementById(link.hash.slice(1)).closest(".category");
    const items = Array.from(section.querySelectorAll(".item"), (row) => {
      const details = Array.from(row.firstElementChild.children, (node) => normalize(node.textContent));
      return { row, terms: [normalize(link.textContent), ...details] };
    });
    const back = document.createElement("a");
    back.href = "#gear-query";
    back.textContent = "Back to search";
    section.append(back);
    return { link, section, items };
  });
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  function filter() {
    const phrase = normalize(input.value);
    const words = packages.has(phrase) ? [phrase] : input.value.split(/\s+/).map(normalize).filter(Boolean);
    let count = 0;
    for (const { link, section, items } of groups) {
      const before = count;
      for (const { row, terms } of items) {
        row.hidden = !words.every((word) => terms.some((term) => term.includes(word)));
        if (!row.hidden) count++;
      }
      section.hidden = link.hidden = before === count;
    }
    categories.hidden = count === 0;
    status.textContent = count
      ? `${count} of ${total} ${total === 1 ? "listing" : "listings"}`
      : "No matching equipment. Try another term or clear the search.";
  }

  function clear() {
    input.value = "";
    filter();
    input.focus();
  }

  input.addEventListener("input", filter);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") clear();
  });
  search.querySelector("button").addEventListener("click", clear);
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest("[hidden]")) {
      input.value = "";
      filter();
      target.scrollIntoView();
    }
  });

  search.hidden = false;
  filter();
})();
