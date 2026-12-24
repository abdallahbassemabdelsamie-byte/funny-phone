// This is the only file you need to edit to manage products.
//
// Copy the example below, paste it between [ and ], and remove the //
//
//   { name: "USB-C Cable", description: "1-meter charging cable", price: 150, category: "Accessories", image: "images/usb-c.jpg" },
//
// category: "Mice", "Keyboards", "Headsets", "Mousepads" or "Accessories"
//        Stock phones? Use "Phones & Accessories" and its tab appears.
// image: optional. Delete it if there is no photo. For photos, make an
//        "images" folder next to index.html and match the file name exactly.
// price: a number only, with no quotes, commas or "EGP".
// Keep a comma after each product. Save, then refresh the page.

// ===== YOUR WHATSAPP NUMBER =====
// Put it between the quotes: country code first, digits only (no +, spaces or
// leading 0). An Egyptian mobile starts with 20, for example "201XXXXXXXXX".
// Leave it empty to hide the WhatsApp buttons.
const WHATSAPP_NUMBER = "201080349037";

const allProducts = [
{
  name: "Redragon K552 Mechanical Keyboard",
  description: "Compact wired mechanical keyboard for gaming.",
  price: 1500,
  category: "Keyboards",
  image: "images/k552 kb.jpg",
  },
{
    name: "Logitech G102",
    description: "Wired RGB gaming mouse",
    price: 850,
    category: "Mice",
    image: "images/g102 mouse.jpg",
  },
];
const playstationProducts = [
  {
    name: "DualSense Controller",
    description: "Wireless controller for PS5",
    price: 4900,
    category: "Controllers",
    image: "images/ps5 controller.jpg",
  },
];
const isPlayStationPage = document.body.dataset.catalog === "playstation";
const products = isPlayStationPage ? playstationProducts : allProducts;
