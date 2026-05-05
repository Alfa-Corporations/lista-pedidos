// Inputs y listas
const inputBuy = document.getElementById("inputBuy");
const listBuy = document.getElementById("listBuy");
const addBuyBtn = document.getElementById("addBuyBtn");

const inputWarehouse = document.getElementById("inputWarehouse");
const listWarehouse = document.getElementById("listWarehouse");
const addWarehouseBtn = document.getElementById("addWarehouseBtn");

const exportBtn = document.getElementById("exportBtn");
const whatsappBtn = document.getElementById("whatsappBtn");

// Arrays
let productsBuy = [];
let productsWarehouse = [];

// 🔹 Cargar datos
function loadProducts() {
  productsBuy = JSON.parse(localStorage.getItem("productsBuy")) || [];
  productsWarehouse = JSON.parse(localStorage.getItem("productsWarehouse")) || [];
  render();
}

// 🔹 Guardar datos
function saveProducts() {
  localStorage.setItem("productsBuy", JSON.stringify(productsBuy));
  localStorage.setItem("productsWarehouse", JSON.stringify(productsWarehouse));
}

// 🔹 Render reutilizable
function renderList(array, element) {
  element.innerHTML = "";
  
  array.forEach((product, index) => {
    const li = document.createElement("li");
    
    li.innerHTML = `
      <span>${product}</span>
      <button>✕</button>
    `;
    
    li.querySelector("button").addEventListener("click", () => {
      array.splice(index, 1);
      saveProducts();
      render();
    });
    
    element.appendChild(li);
  });
}

// 🔹 Render general
function render() {
  renderList(productsBuy, listBuy);
  renderList(productsWarehouse, listWarehouse);
}

// 🔹 Agregar productos
addBuyBtn.addEventListener("click", () => {
  const value = inputBuy.value.trim();
  if (!value) return;
  
  productsBuy.push(value);
  inputBuy.value = "";
  
  saveProducts();
  render();
});

addWarehouseBtn.addEventListener("click", () => {
  const value = inputWarehouse.value.trim();
  if (!value) return;
  
  productsWarehouse.push(value);
  inputWarehouse.value = "";
  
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

// 🔹 WhatsApp (ahora incluye ambas listas)
whatsappBtn.addEventListener("click", () => {
  if (!productsBuy.length && !productsWarehouse.length) return;
  
  let text = "🛒 Lista de productos\n\n";
  
  if (productsBuy.length) {
    text += "🛒 Comprar:\n";
    productsBuy.forEach((p, i) => {
      text += `${i + 1}. ${p}\n`;
    });
    text += "\n";
  }
  
  if (productsWarehouse.length) {
    text += "🏪 Bodega:\n";
    productsWarehouse.forEach((p, i) => {
      text += `${i + 1}. ${p}\n`;
    });
  }
  
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
});

const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll(".view");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.view;

    // Cambiar tabs
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    // Cambiar vistas
    views.forEach(view => {
      view.classList.remove("active");
    });

    document.getElementById(`view-${target}`).classList.add("active");
  });
});

// 🔹 Inicializar
loadProducts();