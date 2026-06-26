PANDUAN MENGGANTI ASET (PLACEHOLDER)
======================================

1. HERO VIDEO
   - File: assets/hero-video.mp4
   - Ganti dengan video sinematik produk (autoplay, muted, loop)
   - Rekomendasi: durasi 10-20 detik, ukuran < 15MB, resolusi 1920x1080
   - Saat ini menggunakan gambar fallback dari Unsplash jika video tidak ada

2. HERO POSTER (gambar yang tampil sebelum video load)
   - File: assets/hero-poster.jpg

3. FOTO PRODUK MENU (6 buah)
   - Saat ini menggunakan gambar placeholder dari Unsplash (URL langsung di index.html)
   - Cari "src=" pada bagian <!-- Card Produk --> di index.html, lalu ganti URL
     dengan path foto produk asli, contoh: src="assets/produk-1.jpg"

4. FOTO ABOUT US (pemilik/dapur produksi)
   - Cari komentar "TODO: ganti dengan foto asli pemilik" di index.html

5. FOTO GALERI (7 foto)
   - Cari section <section id="gallery"> di index.html, ganti masing-masing src

6. GOOGLE MAPS EMBED
   - Buka Google Maps, cari lokasi usaha asli > Share > Embed a map > copy kode iframe
   - Ganti src pada <iframe> di section #lokasi

7. NOMOR WHATSAPP & EMAIL
   - Cari "6281234567890" di seluruh file index.html (ada di beberapa tempat:
     navbar CTA, menu card, contact section, footer, floating WA button)
   - Ganti dengan nomor WA asli format: 62xxxxxxxxxx (tanpa tanda + atau 0 di depan)
   - Ganti "halo@bandengprestopremium.id" dengan email asli

8. FAVICON & OG IMAGE
   - assets/favicon.png (icon tab browser, ukuran 32x32 atau 64x64)
   - assets/og-image.jpg (gambar preview saat link dibagikan ke medsos, 1200x630)

9. SOCIAL MEDIA LINKS
   - Cari "footer-social" di index.html, ganti href="#" dengan link asli
     Instagram, Facebook, TikTok, YouTube
