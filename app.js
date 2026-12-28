const API_BASE = new URLSearchParams(window.location.search).get('api') || 'http://localhost:3000';

const form = document.getElementById('product-form');
const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');
const formStatus = document.getElementById('form-status');
const detailStatus = document.getElementById('detail-status');
const productList = document.getElementById('product-list');
const refreshBtn = document.getElementById('refresh-btn');

function formatRupiah(price) {
  return `Rp${Number(price).toLocaleString('id-ID')}`;
}

function setStatus(element, text, type = '') {
  element.textContent = text;
  element.className = `status${type ? ` ${type}` : ''}`;
}

async function requestJson(path, options) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || `Request gagal (${response.status})`);
  }
  return data;
}

async function showDetail(id) {
  try {
    const product = await requestJson(`/products/${id}`);
    setStatus(detailStatus, `GET /products/${id} → 200: ${product.name} (${formatRupiah(product.price)})`, 'success');
  } catch (error) {
    setStatus(detailStatus, `GET /products/${id} → ${error.message}`, 'error');
  }
}

function renderProducts(products) {
  productList.innerHTML = '';

  if (products.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'Belum ada produk.';
    productList.appendChild(empty);
    return;
  }

  for (const product of products) {
    const row = document.createElement('div');
    row.className = 'product';

    const info = document.createElement('p');
    info.className = 'product-info';
    const name = document.createElement('span');
    name.className = 'product-name';
    name.textContent = product.name;
    const meta = document.createElement('span');
    meta.className = 'product-meta';
    meta.textContent = `#${product.id}`;
    info.append(name, meta);

    const price = document.createElement('span');
    price.className = 'product-price';
    price.textContent = formatRupiah(product.price);

    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className = 'danger';
    detailBtn.textContent = 'Lihat Detail';
    detailBtn.addEventListener('click', () => showDetail(product.id));

    row.append(info, price, detailBtn);
    productList.appendChild(row);
  }
}

async function loadProducts() {
  try {
    const products = await requestJson('/products');
    renderProducts(products);
  } catch (error) {
    productList.textContent = '';
    setStatus(detailStatus, error.message, 'error');
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  setStatus(formStatus, '');

  try {
    const created = await requestJson('/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: nameInput.value.trim(),
        price: Number(priceInput.value),
      }),
    });
    setStatus(formStatus, `POST /products → 201: ${created.name} ditambahkan (id ${created.id})`, 'success');
    form.reset();
    await loadProducts();
  } catch (error) {
    setStatus(formStatus, `POST /products gagal: ${error.message}`, 'error');
  }
});

refreshBtn.addEventListener('click', loadProducts);

loadProducts();
