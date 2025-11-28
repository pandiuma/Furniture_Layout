const productData = [
  {
    name: "Tea Coffee Table",
    price: 25000,
    image: "Myorder1.jpg"
  },
  {
    name: "Tea Coffee Table",
    price: 8000,
    image: "Myorder2.jpg"
  },
  {
    name: "Tea Coffee Table",
    price: 35000,
    image: "Myorder3.jpg"
  }
];
const container = document.getElementById("productList");
productData.forEach(product => {
  const item = document.createElement("div");

  item.classList.add("row", "align-items-center", "mb-4");

  item.innerHTML = `
      <div class="col-md-4">
        <img src="${product.image}" class="img-fluid rounded w-50">
      </div>
      <div class="col-md-8 product-box">
        <div class="d-flex justify-content-between fw-semibold fs-5">
          <span>${product.name}</span>
          <span>Rs.${product.price}</span>
        </div>
      </div>
  `;

  container.appendChild(item);
});
 function trackOrder() {
        alert("Tracking order...");
    }

    function invoice() {
        alert("Opening invoice...");
    }

    function cancelOrder() {
        const confirmCancel = confirm("Are you sure you want to cancel the order?");
        if (confirmCancel) {
            alert("Order canceled.");
        }
    }