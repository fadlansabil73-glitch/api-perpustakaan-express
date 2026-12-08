const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Data awal daftar buku perpustakaan
let buku = [
  { id: 1, judul: "Pemrograman Web Modern", penulis: "Whena Wijanarko", stok: 5 },
  { id: 2, judul: "Dasar Pemodelan 3D Blender", penulis: "Fadlan Khoiru Sabil", stok: 3 },
  { id: 3, judul: "Algoritma & Struktur Data", penulis: "Budi Santoso", stok: 8 }
];
let nextId = 4;

// Validasi input buku
const validasiBuku = d => d &&
  typeof d.judul === "string" && d.judul.trim() !== "" &&
  typeof d.penulis === "string" && d.penulis.trim() !== "" &&
  typeof d.stok === "number" && Number.isInteger(d.stok) && d.stok >= 0;

// 1. READ: GET seluruh daftar buku
app.get("/buku", (req, res) => {
  res.json(buku);
});

// 2. READ: GET satu buku berdasarkan ID
app.get("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = buku.find(b => b.id === id);
  if (!item) return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  res.json(item);
});

// 3. CREATE: POST tambah buku baru
app.post("/buku", (req, res) => {
  if (!validasiBuku(req.body)) {
    return res.status(400).json({ pesan: "Input buku tidak valid" });
  }
  const { judul, penulis, stok } = req.body;
  const dataBaru = {
    id: nextId++,
    judul: judul.trim(),
    penulis: penulis.trim(),
    stok
  };
  buku.push(dataBaru);
  res.status(201).json({ pesan: "Buku berhasil ditambahkan", data: dataBaru });
});

// 4. UPDATE: PUT ubah data buku berdasarkan ID
app.put("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = buku.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  if (!validasiBuku(req.body)) return res.status(400).json({ pesan: "Input buku tidak valid" });

  const { judul, penulis, stok } = req.body;
  buku[index] = {
    id,
    judul: judul.trim(),
    penulis: penulis.trim(),
    stok
  };
  res.json({ pesan: "Data buku berhasil diperbarui", data: buku[index] });
});

// 5. DELETE: Hapus buku berdasarkan ID
app.delete("/buku/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!buku.find(b => b.id === id)) {
    return res.status(404).json({ pesan: "Buku tidak ditemukan" });
  }
  buku = buku.filter(b => b.id !== id);
  res.json({ pesan: "Buku berhasil dihapus" });
});

app.listen(3000, () => {
  console.log("Server Perpustakaan berjalan di http://localhost:3000");
});