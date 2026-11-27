/* ==========================================================
   SITE SETTINGS  —  edit on GitHub, Commit, Vercel updates.
   ========================================================== */
window.SITE_CONFIG = {
  // WhatsApp number for orders and help: country code first,
  // no "+" and no spaces  (India example: 919707286520)
  whatsapp: "919707286520",

  // Discount coupons. type: "percent" (value = % off)
  //                    or  "flat"    (value = rupees off)
  // Codes are typed by customers in CAPITAL letters.
  coupons: {
    "JSNEW15": { type: "percent", value: 15 },
    "FLAT100": { type: "flat", value: 100 }
  },

  // Size Guide table. Remove the two slashes at the start of each line below
  // and put YOUR real measurements. Until then, customers see a
  // "message us on WhatsApp" box instead.
  // sizeGuide: {
  //   headers: ["Size", "Chest (in)", "Length (in)"],
  //   rows: [["S", "", ""], ["M", "", ""], ["L", "", ""], ["XL", "", ""]],
  //   note: "Measurements in inches."
  // }
};
