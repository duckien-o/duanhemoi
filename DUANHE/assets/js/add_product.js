document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('productForm');
    const imageInput = document.getElementById('image');
    const imgPreview = document.getElementById('imgPreview');
    const clearBtn = document.getElementById('clearForm');
    const productTable = document.getElementById('productTable');

    function readImage(file){
        return new Promise(resolve => {
            const reader = new FileReader();
            reader.onload = e => resolve(e.target.result);
            reader.readAsDataURL(file);
        });
    }

    imageInput.addEventListener('change', async e => {
        const file = e.target.files[0];
        if(file && file.type.startsWith('image/')){
            imgPreview.src = await readImage(file);
        }
    });

    function loadProducts(){
        return JSON.parse(localStorage.getItem('products')) || [];
    }

    function saveProducts(list){
        localStorage.setItem('products', JSON.stringify(list));
    }

    /* ===== SUBMIT ===== */
    form.addEventListener('submit', async e => {
        e.preventDefault();

        const name = form.name.value.trim();
        const price = Number(form.price.value);
        const shortDesc = form.shortDesc.value.trim();
        const detail = form.detail.value.trim();
        const file = imageInput.files[0];

        if(!name || !price || !shortDesc || !detail || !file){
            alert('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        const image = await readImage(file);

        const products = loadProducts();
        products.push({ name, price, shortDesc, detail, image });
        saveProducts(products);

        renderTable();

        form.reset();
        imgPreview.src = '';
        alert('✅ Thêm sản phẩm thành công');
    });

    clearBtn.addEventListener('click', () => {
        form.reset();
        imgPreview.src = '';
    });

    /* ===== BẢNG QUẢN LÝ ===== */
    function renderTable(){
        const list = loadProducts();
        productTable.innerHTML = '';

        if(list.length === 0){
            productTable.innerHTML =
                '<tr><td colspan="5">Chưa có sản phẩm</td></tr>';
            return;
        }

        list.forEach((p, i) => {
            productTable.innerHTML += `
                <tr>
                    <td>${i + 1}</td>
                    <td>
                        <img src="${p.image}"
                             style="width:60px;height:60px;object-fit:cover">
                    </td>
                    <td>${p.name}</td>
                    <td>${Number(p.price).toLocaleString('vi-VN')} VNĐ</td>
                    <td>
                        <button class="btn btn-warning btn-sm"
                            onclick="editProduct(${i})">✏️</button>
                        <button class="btn btn-danger btn-sm"
                            onclick="deleteProduct(${i})">🗑️</button>
                    </td>
                </tr>
            `;
        });
    }
    deleteAllBtn.addEventListener('click', () => {
        const list = loadProducts();
        if (list.length === 0) {
            alert('Không có sản phẩm để xóa');
            return;
        }
        if (!confirm('Bạn có chắc muốn xóa tất cả sản phẩm?')) return;

        localStorage.removeItem('products');
        renderTable();
        alert('✅ Đã xóa tất cả sản phẩm');
    });

    /* ===== BẢNG QUẢN LÝ ===== */
   

    window.deleteProduct = function(index){
        if(!confirm('Xóa sản phẩm này?')) return;
        const list = loadProducts();
        list.splice(index, 1);
        saveProducts(list);
        renderTable();
    }

    window.editProduct = function(index){
        const list = loadProducts();
        const p = list[index];

        form.name.value = p.name;
        form.price.value = p.price;
        form.shortDesc.value = p.shortDesc;
        form.detail.value = p.detail;
        imgPreview.src = p.image;

        list.splice(index, 1);
        saveProducts(list);
        renderTable();

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* ===== LOAD LẦN ĐẦU ===== */
    renderTable();

   
});
  

