// === 1. Array of Object Produk ===
let produk = [
  { nama: "Nike Air Force 1", harga: 1300000, stok: 5 },
  { nama: "Adidas Samba", harga: 1150000, stok: 3 },
  { nama: "Converse High", harga: 800000, stok: 7 }
];

// === 2. Menampilkan produk ke halaman ===
function tampilkanProduk() {
  const container = document.getElementById("daftar-produk");
  container.innerHTML = "";

  produk.forEach((item, index) => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-3";

    col.innerHTML = `
      <div class="card h-100 text-center shadow-sm">
        <div class="card-body">
          <h5 class="card-title">${item.nama}</h5>
          <p class="card-text mb-1">Harga: Rp ${item.harga.toLocaleString()}</p>
          <p>Stok: <span id="stok-${index}">${item.stok}</span></p>
          <div class="d-flex justify-content-center">
            <button class="btn btn-success btn-sm me-2" id="tambah-${index}">Tambah</button>
            <button class="btn btn-danger btn-sm" id="kurang-${index}">Kurangi</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);

    // === 3. Event Listener tombol ===
    document.getElementById(`tambah-${index}`).addEventListener("click", () => ubahStok(index, 1));
    document.getElementById(`kurang-${index}`).addEventListener("click", () => ubahStok(index, -1));
  });
}

// === 4. Fungsi ubah stok ===
function ubahStok(index, perubahan) {
  if (produk[index].stok + perubahan >= 0) {
    produk[index].stok += perubahan;
    document.getElementById(`stok-${index}`).textContent = produk[index].stok;
  } else {
    alert("Stok tidak boleh kurang dari 0!");
  }
}

// === 5. Jalankan saat halaman dimuat ===
tampilkanProduk();
