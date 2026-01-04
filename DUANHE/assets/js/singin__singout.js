// ==========================
// CHUYỂN FORM ĐĂNG NHẬP → ĐĂNG KÝ
// ==========================
document.addEventListener("DOMContentLoaded", function () {
    const linkDangKy = document.getElementById("link_dangky");
    const loginForm = document.getElementById("body_singin");
    const registerForm = document.getElementById("dangki__ne");

    if (linkDangKy) {
        linkDangKy.addEventListener("click", function (e) {
            e.preventDefault();
            loginForm.style.display = "none";
            registerForm.style.display = "block";
        });
    }
});

// ==========================
// HÀM ĐĂNG NHẬP (SỬA LOGIC + CHUYỂN TRANG)
// ==========================
function dangnhap() {
    const name = document.getElementById("name").value.trim();
    const password = document.getElementById("password").value.trim();

    // Kiểm tra tài khoản (demo)
    if (name !== "" && password !== "123456" && password !== "" && password !== "@#$%^&*(") {
        alert("Đăng nhập thành công!");

        // Lưu trạng thái đăng nhập
        localStorage.setItem("isLogin", "true");
        localStorage.setItem("username", name);

        // 👉 CHUYỂN TRANG THẬT
        window.location.href = "trangchu.html";
    } else {
        alert("Tên đăng nhập hoặc mật khẩu sai!");
    }
}

// ==========================
// HIỂN / ẨN Ô TÌM KIẾM
// ==========================
function link__seach() {
    const input = document.getElementById("seach__input");
    if (!input) return;

    const currentDisplay = window.getComputedStyle(input).display;

    if (currentDisplay === "none") {
        input.style.display = "block";
        input.focus();
    } else {
        input.style.display = "none";
    }
}

// ==========================
// TĂNG SỐ LƯỢNG GIỎ HÀNG
// ==========================
function link__buy() {
    const cartElement = document.getElementById("shopping__cart-h3");
    if (!cartElement) return;

    let currentCount = parseInt(cartElement.innerText) || 0;
    currentCount += 1;
    cartElement.innerText = currentCount;
}

// ==========================
// FETCH SẢN PHẨM (BACKEND)
// ==========================
fetch("http://localhost:3000/products")
    .then(res => res.json())
    .then(data => {
        console.log("Danh sách sản phẩm:", data);
    })
    .catch(err => {
        console.error("Lỗi load sản phẩm:", err);
    });


    document.addEventListener("DOMContentLoaded", function () {
    const productContainer = document.querySelector(".conten__3");
    const products = JSON.parse(localStorage.getItem("products")) || [];

    products.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";
        card.style.width = "320px";
        card.style.margin = "50px 60px 50px 40px";
        card.style.left = "50px";
        

        card.innerHTML = `
        
            <img src="${p.image}" class="card-img-top" alt="">
            <div class="card-body">
                <h5 class="card-title">${p.name}</h5>
                <p class="card-text">${p.shortDesc}</p>
                <p class="card-text" style="color: red; font-weight: bold;">${p.price} VNĐ</p>

                <a onclick="link__buy()" class="btn btn-primary">Buy</a>

                <i style="position: relative; margin-left: 150px; font-size: 20px; top: -29px;"
                   class="fa-solid fa-cart-shopping"></i>

                <div style="font-size: 0.7rem; position: absolute; left: 150px; color: #ECA61A;"
                     class="star__card">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>
            </div>
      
        `;

        productContainer.appendChild(card);
    });
});

function loadProducts(){
    return JSON.parse(localStorage.getItem("products")) || [];
}

function renderProducts(){
    const list = loadProducts();
    const container = document.getElementById("productCards");
    container.innerHTML = "";

    list.forEach((p, i) => {
        container.innerHTML += `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div class="card product-card h-100"
                onclick="goDetail(${i})">
                <img src="${p.image}" class="card-img-top">
                <div class="card-body">
                    <h6>${p.name}</h6>
                    <p class="text-danger fw-bold">
                        ${Number(p.price).toLocaleString("vi-VN")} VNĐ
                    </p>
                </div>
            </div>
        </div>`;
    });
}

function goDetail(index){
    window.location.href = `product-detail.html?id=${index}`;
}

renderProducts();
const modal = document.getElementById("product-detail-modal");
const closeBtn = document.querySelector(".close-modal");

function showDetail(name, price, desc, img) {
  document.getElementById("detail-name").innerText = name;
  document.getElementById("detail-price").innerText = price.toLocaleString("vi-VN") + " đ";
  document.getElementById("detail-desc").innerText = desc;
  document.getElementById("detail-img-main").src = "./assets/img/" + img;

  modal.style.display = "block";
}

closeBtn.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(e) {
  if (e.target == modal) {
    modal.style.display = "none";
  }
}

function updateQty(delta) {
  const qtyEl = document.getElementById("qty");
  let val = parseInt(qtyEl.innerText);
  val = Math.max(1, val + delta);
  qtyEl.innerText = val;
}
// ==========================
document.addEventListener('DOMContentLoaded', () => {
    const carouselElement = document.getElementById('carouselExample');

    if (carouselElement) {
        const carousel = new bootstrap.Carousel(carouselElement, {
            interval: 3000, // 3000 = 3s mỗi slide
            ride: 'carousel'
        });
    }
});
