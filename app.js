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

// 🔹 Guardar histórico de una lista
function saveHistory(type, products) {
  if (!products.length) return;

  const historyKey =
    type === "buy"
      ? "historyBuy"
      : "historyWarehouse";

  const history =
    JSON.parse(localStorage.getItem(historyKey)) || [];

  history.push({
    id: Date.now(),
    date: new Date().toISOString(),
    products: [...products]
  });

  localStorage.setItem(
    historyKey,
    JSON.stringify(history)
  );
}

// 🔹 Obtener la lista que está activa
function getActiveList() {
  const activeTab = document.querySelector(".tab.active");

  const type = activeTab?.dataset.view || "buy";

  return {
    type,
    products:
      type === "buy"
        ? productsBuy
        : productsWarehouse
  };
}

// 🔹 Limpiar solamente la lista correspondiente
function clearList(type) {
  if (type === "buy") {
    productsBuy = [];
  } else {
    productsWarehouse = [];
  }

  saveProducts();
  render();
}

// 🔹 Guardar en histórico y después limpiar
function archiveAndClear(type, products) {
  if (!products.length) return false;

  // Guardar copia en el histórico
  saveHistory(type, products);

  // Limpiar solamente la lista enviada/descargada
  clearList(type);

  return true;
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

// 🔹 Agregar productos a COMPRA
addBuyBtn.addEventListener("click", () => {
  const value = inputBuy.value.trim();

  if (!value) return;

  productsBuy.push(value);

  inputBuy.value = "";

  saveProducts();
  render();
});

// 🔹 Agregar productos a BODEGA
addWarehouseBtn.addEventListener("click", () => {
  const value = inputWarehouse.value.trim();

  if (!value) return;

  productsWarehouse.push(value);

  inputWarehouse.value = "";

  saveProducts();
  render();
});

// 🔹 EXPORTAR / DESCARGAR
// Solo descarga la lista que está activa
exportBtn.addEventListener("click", async () => {
  const { type, products } = getActiveList();

  // Si la lista activa está vacía, no hacer nada
  if (!products.length) return;

  // Seleccionar solamente la vista activa
  const element =
    type === "buy"
      ? document.getElementById("view-buy")
      : document.getElementById("view-warehouse");

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: "#ffffff"
  });

  const link = document.createElement("a");

  link.href = canvas.toDataURL();

  // Nombre diferente dependiendo de la lista
  link.download =
    type === "buy"
      ? "lista-compra.png"
      : "lista-bodega.png";

  link.click();

  // Después de descargar:
  // 1. Guardar en histórico
  // 2. Limpiar solamente esa lista
  archiveAndClear(type, products);
});

// 🔹 WHATSAPP
// Solo envía la lista que está activa
whatsappBtn.addEventListener("click", () => {
  const { type, products } = getActiveList();

  // Si la lista activa está vacía, no hacer nada
  if (!products.length) return;

  // Título dependiendo de la lista
  const title =
    type === "buy"
      ? "🛒 Lista de compra"
      : "🏪 Lista de bodega";

  let text = `${title}\n\n`;

  // Agregar productos
  products.forEach((product, index) => {
    text += `${index + 1}. ${product}\n`;
  });

  const url =
    `https://wa.me/?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");

  // Después de enviar:
  // 1. Guardar en histórico
  // 2. Limpiar solamente esa lista
  archiveAndClear(type, products);
});

// 🔹 TABS
const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll(".view");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.view;

    // Cambiar tab activo
    tabs.forEach(t => {
      t.classList.remove("active");
    });

    tab.classList.add("active");

    // Cambiar vista
    views.forEach(view => {
      view.classList.remove("active");
    });

    document
      .getElementById(`view-${target}`)
      .classList.add("active");
  });
});

// 🔹 Inicializar
loadProducts();