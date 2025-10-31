document.addEventListener('DOMContentLoaded', () => {
  const products = [
    { nombre: 'Pizza', precio: 25000, img: 'https://via.placeholder.com/300x200?text=Pizza' },
    { nombre: 'Hamburguesa', precio: 18000, img: 'https://via.placeholder.com/300x200?text=Hamburguesa' },
    { nombre: 'Sushi', precio: 30000, img: 'https://via.placeholder.com/300x200?text=Sushi' },
    { nombre: 'Ensalada', precio: 12000, img: 'https://via.placeholder.com/300x200?text=Ensalada' }
  ];

  const productList = document.getElementById('product-list');
  const cartList = document.getElementById('cart-list');
  const cartTotal = document.getElementById('cart-total');
  let carrito = [];

  // Renderizar productos
  products.forEach((p, index) => {
    const col = document.createElement('div');
    col.className = 'col-md-3 mb-4';

    col.innerHTML = `
      <div class="card h-100 shadow">
        <img src="${p.img}" class="card-img-top" alt="${p.nombre}">
        <div class="card-body text-center">
          <h5 class="card-title">${p.nombre}</h5>
          <p class="text-success fw-bold">$${p.precio.toLocaleString()}</p>
          <button class="btn btn-primary w-100" data-index="${index}">Agregar al carrito</button>
        </div>
      </div>
    `;

    productList.appendChild(col);
  });

  // Agregar productos al carrito
  productList.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      const index = e.target.getAttribute('data-index');
      carrito.push(products[index]);
      renderCarrito();
    }
  });

  // Renderizar carrito
  function renderCarrito() {
    cartList.innerHTML = '';
    let total = 0;

    carrito.forEach((item, i) => {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      li.innerHTML = `
        ${item.nombre} - $${item.precio.toLocaleString()}
        <button class="btn btn-danger btn-sm" data-index="${i}">Eliminar</button>
      `;
      cartList.appendChild(li);
      total += item.precio;
    });

    cartTotal.textContent = `Total: $${total.toLocaleString()}`;
  }

  // Eliminar productos del carrito
  cartList.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      const index = e.target.getAttribute('data-index');
      carrito.splice(index, 1);
      renderCarrito();
    }
  });
});
