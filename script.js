// 1. Array data produk
const products = [
  {
    name: "Basic T-Shirt",
    price: 120000,
    description: "Kaos casual untuk aktivitas sehari-hari.",
    category: "Fashion",
    image: "https://placehold.co/400x300?text=T-Shirt",
  },
  {
    name: "Wireless Headphone",
    price: 350000,
    description: "Headphone wireless dengan kualitas suara jernih.",
    category: "Electronics",
    image: "https://placehold.co/400x300?text=Headphone",
  },
  {
    name: "Classic Watch",
    price: 250000,
    description: "Jam tangan dengan desain minimalis.",
    category: "Accessories",
    image: "https://placehold.co/400x300?text=Watch",
  },
  {
    name: "Hoodie Premium",
    price: 220000,
    description: "Hoodie nyaman dengan desain modern.",
    category: "Fashion",
    image: "https://placehold.co/400x300?text=Hoodie",
  },
  {
    name: "Smart Speaker",
    price: 450000,
    description: "Speaker pintar dengan suara berkualitas.",
    category: "Electronics",
    image: "https://placehold.co/400x300?text=Speaker",
  },
  {
    name: "Sling Bag",
    price: 175000,
    description: "Tas simpel untuk menemani aktivitasmu.",
    category: "Accessories",
    image: "https://placehold.co/400x300?text=Bag",
  },
];

// 2. Mengambil elemen HTML
const productList = document.getElementById("product-list");
const filterButtons = document.querySelectorAll(".filter-btn");

// 3. Function untuk menampilkan produk
function displayProducts(data) {
  productList.innerHTML = "";

  data.forEach((product) => {
    productList.innerHTML += `
            <div class="col-12 col-sm-6 col-lg-4">
                <div class="card product-card h-100">
                    <img src="${product.image}" class="card-img-top"
                        alt="${product.name}">

                    <div class="card-body">
                        <span class="badge bg-secondary">
                            ${product.category}
                        </span>

                        <h5 class="card-title mt-2">
                            ${product.name}
                        </h5>

                        <p class="card-text text-secondary">
                            ${product.description}
                        </p>

                        <h5 class="text-primary">
                            Rp ${product.price.toLocaleString("id-ID")}
                        </h5>

                        <button class="btn btn-dark w-100">
                            Lihat Produk
                        </button>
                    </div>
                </div>
            </div>
        `;
  });
}

// 4. Menampilkan seluruh produk pertama kali
displayProducts(products);

// 5. Fitur filter kategori
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    let filteredProducts;

    if (category === "All") {
      filteredProducts = products;
    } else {
      filteredProducts = products.filter((product) => {
        return product.category === category;
      });
    }

    // Menampilkan hasil filter
    displayProducts(filteredProducts);

    // Mengatur tampilan tombol aktif
    filterButtons.forEach((btn) => {
      btn.classList.remove("btn-dark");
      btn.classList.add("btn-outline-dark");
    });

    button.classList.remove("btn-outline-dark");
    button.classList.add("btn-dark");
  });
});
