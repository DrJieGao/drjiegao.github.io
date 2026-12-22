(() => {
  const input = document.getElementById("query");
  const groups = Array.from(document.querySelectorAll(".pub"), section => ({
    section,
    link: document.querySelector('.index a[href="#' + section.id + '"]'),
    rows: Array.from(section.querySelectorAll("ol > li"))
  }));
  function update() {
    const terms = input.value.toLowerCase().trim().split(/\s+/);
    let total = 0;
    for (const {section, link, rows} of groups) {
      let matches = 0;
      for (const row of rows) {
        const text = row.textContent.toLowerCase();
        row.hidden = !terms.every(term => text.includes(term));
        if (!row.hidden) matches++;
      }
      section.hidden = link.hidden = matches === 0;
      total += matches;
    }
    document.getElementById("results").textContent = total ?
      total + (total === 1 ? " matching entry" : " matching entries") :
      "No matches. Try a shorter phrase or clear the search.";
  }
  input.addEventListener("input", update);
  document.getElementById("reset").addEventListener("click", () => {
    input.value = "";
    update();
    input.focus();
  });
  document.querySelectorAll(".jumps a").forEach(a => a.addEventListener("click", () => {
    if (["#journals", "#conferences"].includes(a.hash)) {
      input.value = "";
      update();
    }
  }));
  document.getElementById("filter").hidden = false;
  update();
})();
