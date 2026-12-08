function createTable() {
  const table = document.getElementById("myTable");
  if (!table) return;

  const rowInput = prompt("Input number of rows");
  if (rowInput === null) return;

  const colInput = prompt("Input number of columns");
  if (colInput === null) return;

  const trimmedRow = rowInput.trim();
  const trimmedCol = colInput.trim();

  if (
    trimmedRow === "" ||
    trimmedCol === "" ||
    Number.isNaN(Number(trimmedRow)) ||
    Number.isNaN(Number(trimmedCol))
  ) {
    return;
  }

  const rows = Number(trimmedRow);
  const cols = Number(trimmedCol);

  if (rows <= 0 || cols <= 0) {
    alert("Please enter positive numbers for rows and columns.");
    return;
  }

  table.innerHTML = "";

  for (let i = 0; i < rows; i++) {
    const tr = document.createElement("tr");
    for (let j = 0; j < cols; j++) {
      const td = document.createElement("td");
      td.textContent = `Row-${i} Column-${j}`;
      tr.appendChild(td);
    }
    table.appendChild(tr);
  }
}