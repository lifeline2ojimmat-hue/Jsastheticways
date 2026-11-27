/* ==========================================================
   PRODUCTS  —  edit this file on GitHub to change the shop.
   Every line below is ONE product. Save (Commit) and Vercel
   updates the website by itself in about 1-2 minutes.

   ADD a product : copy any one line, paste it at the end of the
                   list (before the closing ]), change the values,
                   and keep a comma after every line except the last.
   REMOVE        : delete that product's line.
   CHANGE        : edit the value (price, name, image ...).

   Fields
     name        product name shown on the card
     price       number only, no rupee sign   (899)
     category    oversized | graphic | washed | backprint | pants | new-drop
     image       picture path, upload the file to the assets folder
                 first  ("assets/product-46.png")
     rating      4.1 to 5.0
     reviews     number of reviews (41) or text ("New")
     sizes       sizes to show ["S","M","L","XL"]  (add "XXL" if needed)
     defaultSize size that is pre-selected ("L")
     badge       optional small tag, e.g. "NEW 46"   (leave out if none)
     alt         optional picture description (defaults to name)
     number      optional, only for new-drop items
   ========================================================== */
window.PRODUCTS = [
  { name: "Raspberry Graphic Longsleeve", price: 899, category: "graphic", image: "assets/product-12.png", rating: 4.3, reviews: 41, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Flip Studios Tee", price: 799, category: "graphic", image: "assets/product-13.jpeg", rating: 4.5, reviews: 63, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Time Stand Still Tie-Dye Tee", price: 849, category: "washed", image: "assets/product-14.png", rating: 4.6, reviews: 58, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Veirdo Original Raglan Tee", price: 799, category: "graphic", image: "assets/product-15.webp", rating: 4.4, reviews: 47, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Striped Rugby Polo", price: 949, category: "graphic", image: "assets/product-16.png", rating: 4.5, reviews: 39, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Skull Back-Print Tee", price: 849, category: "backprint", image: "assets/product-17.webp", rating: 4.7, reviews: 92, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Playing Victim Crop Tee", price: 799, category: "graphic", image: "assets/product-18.jpeg", rating: 4.2, reviews: 28, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Black Excellence Shirt", price: 999, category: "graphic", image: "assets/product-19.png", rating: 4.6, reviews: 54, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Spider-Man Back-Print Tee", price: 849, category: "backprint", image: "assets/product-20.webp", rating: 4.8, reviews: 121, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Mesh 90 Jersey Polo", price: 899, category: "graphic", image: "assets/product-21.png", rating: 4.3, reviews: 36, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Veirdo Repeat Back-Print Tee", price: 849, category: "backprint", image: "assets/product-22.webp", rating: 4.5, reviews: 67, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "CRIIX Washed Tee", price: 849, category: "washed", image: "assets/product-23.png", rating: 4.4, reviews: 45, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Warning Graphic Tee", price: 749, category: "graphic", image: "assets/product-24.webp", rating: 4.3, reviews: 33, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Wide Leg Jeans - Dark Wash", price: 1399, category: "pants", image: "assets/product-25.jpeg", rating: 4.5, reviews: 58, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Wide Leg Jeans - Sun Bleached", price: 1399, category: "pants", image: "assets/product-26.png", rating: 4.6, reviews: 64, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Wide Leg Jeans - Light Blue", price: 1349, category: "pants", image: "assets/product-27.png", rating: 4.4, reviews: 42, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Ripped Wide Leg Jeans", price: 1449, category: "pants", image: "assets/product-28.png", rating: 4.5, reviews: 51, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Black Wide Leg Jeans", price: 1349, category: "pants", image: "assets/product-29.png", rating: 4.6, reviews: 73, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Khaki Track Pants", price: 999, category: "pants", image: "assets/product-30.webp", rating: 4.3, reviews: 29, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Belted Wide Leg Jeans", price: 1399, category: "pants", image: "assets/product-31.png", rating: 4.5, reviews: 47, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Brown Track Pants", price: 999, category: "pants", image: "assets/product-32.webp", rating: 4.2, reviews: 24, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Light Wash Belted Jeans", price: 1349, category: "pants", image: "assets/product-33.png", rating: 4.4, reviews: 38, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Navy Cargo Pants", price: 1249, category: "pants", image: "assets/product-34.webp", rating: 4.5, reviews: 44, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "FAAAAHHH! Oversized Tee", price: 799, category: "oversized", image: "assets/product-1.png", rating: 4.5, reviews: 128, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "LA 32 Star Oversized Tee", price: 749, category: "oversized", image: "assets/product-2.png", rating: 4.2, reviews: 76, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "The Original Veirdo Tee — Sand", price: 849, category: "graphic", image: "assets/product-3.png", alt: "The Original Veirdo Tee - Sand", rating: 4.7, reviews: 214, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "The Original Veirdo Tee — Teal", price: 849, category: "graphic", image: "assets/product-4.png", alt: "The Original Veirdo Tee - Teal", rating: 4.6, reviews: 98, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Cryptic Bat Washed Tee", price: 699, category: "washed", image: "assets/product-5.png", rating: 4.4, reviews: 65, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Walk In Da Room Tee", price: 749, category: "backprint", image: "assets/product-6.png", alt: "Walk In Da Room Back-Print Tee", rating: 4.8, reviews: 301, sizes: ["S", "M", "L", "XL"], defaultSize: "L" },
  { name: "Nirvana Back Print Tee", price: 899, category: "backprint", image: "assets/product-7.png", rating: 4.9, reviews: 187, sizes: ["S", "M", "L", "XL"], defaultSize: "L", badge: "New" },
  { name: "Cryptic Glyph Tee", price: 849, category: "washed", image: "assets/product-8.png", rating: 4.3, reviews: 54, sizes: ["S", "M", "L", "XL"], defaultSize: "L", badge: "New" },
  { name: "God's Favourite Tee", price: 699, category: "graphic", image: "assets/product-9.png", rating: 4.5, reviews: 142, sizes: ["S", "M", "L", "XL"], defaultSize: "L", badge: "New" },
  { name: "Acid Bath Clown Tee", price: 799, category: "graphic", image: "assets/product-10.png", rating: 4.1, reviews: 39, sizes: ["S", "M", "L", "XL"], defaultSize: "L", badge: "New" },
  { name: "Black Parade Tee", price: 849, category: "washed", image: "assets/product-11.png", rating: 4.6, reviews: 88, sizes: ["S", "M", "L", "XL"], defaultSize: "L", badge: "New" },
  { name: "Blessed 07 Graphic Tee", price: 899, category: "new-drop", image: "assets/product-35.jpg", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 35", number: 35 },
  { name: "LA Los Angeles Quarter-Zip Pullover", price: 899, category: "new-drop", image: "assets/product-36.webp", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 36", number: 36 },
  { name: "FLAP Racing Helmet Graphic Tee", price: 899, category: "new-drop", image: "assets/product-37.jpeg", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 37", number: 37 },
  { name: "Inferno Flame Graphic Long-Sleeve Tee", price: 899, category: "new-drop", image: "assets/product-38.jpeg", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 38", number: 38 },
  { name: "Original Weird Duck Graphic Tee", price: 899, category: "new-drop", image: "assets/product-39.webp", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 39", number: 39 },
  { name: "Weirdo Original Green Graphic Tee", price: 899, category: "new-drop", image: "assets/product-40.webp", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 40", number: 40 },
  { name: "Purple & Olive Striped Rugby Polo", price: 899, category: "new-drop", image: "assets/product-41.png", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 41", number: 41 },
  { name: "Skull Back-Print Oversized Tee", price: 899, category: "new-drop", image: "assets/product-42.webp", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 42", number: 42 },
  { name: "Playing Victim Graphic Tee", price: 899, category: "new-drop", image: "assets/product-43.jpeg", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 43", number: 43 },
  { name: "Crux Flame Graphic Oversized Tee", price: 899, category: "new-drop", image: "assets/product-44.png", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 44", number: 44 },
  { name: "Warning Patch Textured Green Tee", price: 899, category: "new-drop", image: "assets/product-45.webp", rating: 5.0, reviews: "New", sizes: ["S", "M", "L", "XL", "XXL"], defaultSize: "L", badge: "NEW 45", number: 45 }
];
