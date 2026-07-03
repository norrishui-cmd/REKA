const searchInput = document.querySelector("#resource-search");
const rows = Array.from(document.querySelectorAll("#resource-table tbody tr"));

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    rows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      row.hidden = query.length > 0 && !text.includes(query);
    });
  });
}
