const API_URL = "https://fakestoreapi.com/products";

const productsEl = document.getElementById("");
const statusEl = document.getElementById("");
const form = document.getElementById("");

const idInput = document.getElementById("");
const titleInput = document.getElementById("");
const priceInput = document.getElementById("");
const categoryInput = document.getElementById("");
const descInput = document.getElementById("");


// Debounced search input handler
const searchInput = document.getElementById("search-input");

let debounceTimeout;
searchInput.addEventListener("input", function () {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(async () => {
        const query = searchInput.value.trim().toLowerCase();
        statusEl.textContent = "Searching...";
        // add logic to fetch and filter products based on query
        renderProducts([]);
        statusEl.textContent = "";
    }, 300);
});

/* ======================
   READ (GET)
====================== */
async function fetchProducts() {
  statusEl.textContent = "";

  const res = await fetch(API_URL);
  const data = await res.json();

  renderProducts(data);
  statusEl.textContent = "";
}

function renderProducts(products) {
  productsEl.innerHTML = products
    .map((p) => `
    <div class="bg-white p-4 rounded shadow">
      <img src="" alt="" class="w-full h-40 object-contain mb-2 rounded" />
      <h3 class="font-semibold mb-1"></h3>
      <p class="text-sm text-gray-600"></p>
      <p class="text-xs text-gray-500 mb-2"></p>

      <div class="flex gap-2">
        <button
          onclick="editProduct()"
          class="flex-1 bg-yellow-400 text-sm py-1 rounded">
          Edit
        </button>
        <button
          onclick="deleteProduct()"
          class="flex-1 bg-red-500 text-white text-sm py-1 rounded">
          Delete
        </button>
      </div>
    </div>`,
    )
    .join("");
}

/* ======================
   CREATE & UPDATE
====================== */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const product = {
   
  };

  const id = idInput.value;

  statusEl.textContent = id ? "Updating product..." : "Creating product...";

  if (id) {
    // UPDATE
    
  } else {
    // CREATE
    
  }

  form.reset();
  idInput.value = "";
  alert(id ? "Product updated successfully!" : "Product created successfully!");
});

/* ======================
   EDIT
====================== */
async function editProduct(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const p = await res.json();

  // Fill form with product data
  idInput.value = p.id;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ======================
   DELETE
====================== */
async function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  statusEl.textContent = "Deleting product...";

  alert("Product deleted successfully!");
}

// Init
fetchProducts();
