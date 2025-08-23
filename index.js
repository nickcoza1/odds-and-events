let bank = [];
let odds = [];
let evens = [];

function isNumberLike(value) {
  if (value === null || value === undefined) return false;
  const n = Number(value);
  return Number.isFinite(n);
}

function sortOne() {
  if (bank.length === 0) return;
  const n = bank.shift();
  if (Math.abs(n) % 2 === 1) {
    odds.push(n);
  } else {
    evens.push(n);
  }
}

function sortAll() {
  while (bank.length) sortOne();
}

function Header() {
  const h = document.createElement("h1");
  h.textContent = "Odds and Events";
  return h;
}

function NumberForm() {
  const wrap = document.createElement("div");

  const form = document.createElement("form");
  form.setAttribute("autocomplete", "off");

  const label = document.createElement("label");
  label.textContent = "Number: ";

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "e.g. 7";
  input.name = "numInput";

  const addBtn = document.createElement("button");
  addBtn.type = "submit";
  addBtn.textContent = "Add number";

  const note = document.createElement("small");
  note.textContent = " (integers only; decimals will be rounded)";

  label.appendChild(input);
  form.appendChild(label);
  form.appendChild(addBtn);
  form.appendChild(note);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    if (!isNumberLike(raw)) {
      alert("Please enter a valid number.");
      return;
    }
    const n = Math.round(Number(raw));
    bank.push(n);
    input.value = "";
    render(); 
  });

  wrap.appendChild(form);
  return wrap;
}

function Controls() {
  const wrap = document.createElement("div");
  wrap.style.margin = "8px 0";

  const sort1 = document.createElement("button");
  sort1.textContent = "Sort 1";

  const sortAllBtn = document.createElement("button");
  sortAllBtn.textContent = "Sort All";
  sortAllBtn.style.marginLeft = "6px";

  sort1.addEventListener("click", () => {
    if (bank.length === 0) return;
    sortOne();
    render();
  });

  sortAllBtn.addEventListener("click", () => {
    if (bank.length === 0) return;
    sortAll();
    render();
  });

  wrap.appendChild(sort1);
  wrap.appendChild(sortAllBtn);
  return wrap;
}

function List(title, arr) {
  const wrap = document.createElement("div");
  const h = document.createElement("h3");
  h.textContent = title;

  const p = document.createElement("p");
  p.textContent = arr.length ? arr.join(", ") : "(empty)";

  wrap.appendChild(h);
  wrap.appendChild(p);
  return wrap;
}

function BankView() {
  return List("Number Bank", bank);
}

function Buckets() {
  const wrap = document.createElement("div");
  const left = List("Odd", odds);
  const right = List("Even", evens);

  wrap.style.display = "flex";
  wrap.style.gap = "16px";
  wrap.appendChild(left);
  wrap.appendChild(right);
  return wrap;
}

function App() {
  const root = document.createElement("div");
  root.appendChild(Header());
  root.appendChild(NumberForm());
  root.appendChild(BankView());
  root.appendChild(Controls());
  root.appendChild(Buckets());
  return root;
}

function render() {
  const mount = document.getElementById("app");
  mount.innerHTML = "";
  mount.appendChild(App());
}

render();
