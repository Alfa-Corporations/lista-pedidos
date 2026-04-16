const input = document.getElementById("productInput");
const list = document.getElementById("productList");

const addBtn = document.getElementById("addBtn");
const exportBtn = document.getElementById("exportBtn");
const whatsappBtn = document.getElementById("whatsappBtn");

let products = [];

// 🔹 Cargar datos guardados
function loadProducts() {
  const data = localStorage.getItem("products");
  products = data ? JSON.parse(data) : [];
  render();
}

// 🔹 Guardar datos
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// 🔹 Renderizar lista
function render() {
  list.innerHTML = "";

  products.forEach((product, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${product}</span>
      <button data-index="${index}">✕</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      products.splice(index, 1);
      saveProducts();
      render();
    });

    list.appendChild(li);
  });
}

// 🔹 Agregar producto
addBtn.addEventListener("click", () => {
  const value = input.value.trim();
  if (!value) return;

  products.push(value);
  input.value = "";

  saveProducts();
  render();
});

// 🔹 Exportar imagen
exportBtn.addEventListener("click", async () => {
  const element = document.getElementById("captureArea");

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: "#ffffff"
  });

  const link = document.createElement("a");
  link.href = canvas.toDataURL();
  link.download = "lista.png";
  link.click();
});

// 🔹 WhatsApp
whatsappBtn.addEventListener("click", () => {
  if (!products.length) return;

  let text = "Lista de productos:\n\n";

  products.forEach((p, i) => {
    text += `${i + 1}. ${p}\n`;
  });

  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
});

// 🔹 Inicializar
loadProducts();