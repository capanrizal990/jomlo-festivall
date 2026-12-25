// 1. Menu hamburger (untuk HP)
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');
menuBtn.onclick = () => {
  const terbuka = menu.classList.toggle('buka');
  menuBtn.setAttribute('aria-expanded', terbuka);
};
menu.onclick = () => menu.classList.remove('buka');

// 2. Slider lineup artis
const slider = document.getElementById('slider');
document.getElementById('kiri').onclick = () => slider.scrollBy({ left: -300, behavior: 'smooth' });
document.getElementById('kanan').onclick = () => slider.scrollBy({ left: 300, behavior: 'smooth' });

// 3. Hitung total harga tiket
const area = document.getElementById('area');
const jumlah = document.getElementById('jumlah');
function hitungTotal() {
  const total = Number(area.value) * Number(jumlah.value);
  document.getElementById('total').textContent = 'Rp' + total.toLocaleString('id-ID');
}
area.onchange = hitungTotal;
jumlah.oninput = hitungTotal;

// 4. Validasi form dan notifikasi berhasil
document.getElementById('form').onsubmit = (e) => {
  e.preventDefault(); // supaya halaman tidak reload
  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const pesan = document.getElementById('pesan');
  const n = Number(jumlah.value);

  if (nama === '') {
    pesan.textContent = 'Nama belum diisi.';
  } else if (!email.includes('@') || !email.includes('.')) {
    pesan.textContent = 'Email belum benar, contoh: nama@email.com';
  } else if (!Number.isInteger(n) || n < 1 || n > 5) {
    pesan.textContent = 'Jumlah tiket harus 1 sampai 5.';
  } else {
    pesan.textContent = 'Berhasil! Terima kasih ' + nama + ', pesanan simulasi kamu sudah dicatat.';
  }
};