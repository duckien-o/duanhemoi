const modal = document.getElementById("product-detail-modal");
const closeBtn = document.querySelector(".close-modal");

const img = document.getElementById("detail-img-main");
const nameEl = document.getElementById("detail-name");
const priceEl = document.getElementById("detail-price");
const descEl = document.getElementById("detail-desc");

function openDetail(product) {
  img.src = product.image;
  nameEl.innerText = product.name;
  priceEl.innerText = Number(product.price).toLocaleString("vi-VN") + " ₫";
  descEl.innerText = product.detail || product.shortDesc;

  modal.style.display = "flex";
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

// RENDER SẢN PHẨM
const list = JSON.parse(localStorage.getItem("products")) || [];
const container = document.getElementById("productCards");

list.forEach((p, i) => {
  const col = document.createElement("div");
  col.className = "col-md-4 mb-4";

  col.innerHTML = `
    <div class="card h-100" style="cursor:pointer">
      <img src="${p.image}" class="card-img-top" style="height:300px;object-fit:cover">
      <div class="card-body">
        <h5>${p.name}</h5>
        <p class="text-danger fw-bold">${Number(p.price).toLocaleString("vi-VN")} ₫</p>
      </div>
    </div>
  `;

  col.onclick = () => openDetail(p);
  container.appendChild(col);
});
