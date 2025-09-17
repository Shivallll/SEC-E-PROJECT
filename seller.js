// Sidebar Navigation
document.querySelectorAll(".sidebar a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("data-section");

    document.querySelectorAll(".dashboard-section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(target).classList.add("active");
  });
});

// Add Product
const addProductForm = document.getElementById('addProductForm');
const productList = document.getElementById('productList');

addProductForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('productName').value;
  const price = document.getElementById('productPrice').value;
  const category = document.getElementById('productCategory').value;
  const desc = document.getElementById('productDesc').value;
  const image = document.getElementById('productImage').value;

  const productCard = document.createElement('div');
  productCard.classList.add('order-card');
  productCard.innerHTML = `
    <img src="${image}" alt="${name}" style="width:100px;border-radius:8px;">
    <h4>${name}</h4>
    <p><strong>Price:</strong> $${price}</p>
    <p><strong>Category:</strong> ${category}</p>
    <p>${desc}</p>
  `;
  
  productList.appendChild(productCard);

  // Save to localStorage
  let products = JSON.parse(localStorage.getItem('retailerProducts')) || [];
  products.push({ name, price, category, desc, image });
  localStorage.setItem('retailerProducts', JSON.stringify(products));

  updateAnalytics();
  addProductForm.reset();
});

// Orders (dummy data for now)
const orders = [
  { id: 1, product: "Shoes", qty: 2 },
  { id: 2, product: "Watch", qty: 1 }
];

const orderList = document.getElementById("orderList");
orders.forEach(order => {
  const orderCard = document.createElement("div");
  orderCard.classList.add("order-card");
  orderCard.innerHTML = `
    <h4>Order #${order.id}</h4>
    <p>Product: ${order.product}</p>
    <p>Quantity: ${order.qty}</p>
    <button class="approve">Approve</button>
    <button class="reject">Reject</button>
  `;
  orderList.appendChild(orderCard);
});

// Payments (dummy data)
const payments = [
  { id: "ORD101", amount: 120, status: "Completed" },
  { id: "ORD102", amount: 250, status: "Pending" },
  { id: "ORD103", amount: 90, status: "Refunded" }
];

const paymentTable = document.getElementById("paymentTable");
payments.forEach(p => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${p.id}</td>
    <td>$${p.amount}</td>
    <td>${p.status}</td>
  `;
  paymentTable.appendChild(row);
});

// Analytics
function updateAnalytics() {
  const products = JSON.parse(localStorage.getItem('retailerProducts')) || [];
  document.getElementById("totalProducts").textContent = products.length;
  document.getElementById("pendingOrders").textContent = orders.length;
  document.getElementById("completedPayments").textContent = payments.filter(p => p.status === "Completed").length;
}
updateAnalytics();

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("isRetailerLoggedIn");
  alert("Logged out!");
  window.location.href = "retailer-login.html";
});
