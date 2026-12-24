const categories = isPlayStationPage
  ? ["Controllers", "Games", "Consoles", "Accessories"]
  : ["Mice", "Keyboards", "Headsets", "Mousepads", "Accessories"];
const optional = "Phones & Accessories"; // its tab appears only when a product uses it
const list = (typeof products !== "undefined" && Array.isArray(products) ? products : []).filter((p) => {
  const ok = p && p.name && Number.isFinite(p.price);
  if (!ok) console.warn("Skipped a product. It needs a name and a numeric price:", p);
  return ok;
});
if (list.some((p) => p.category === optional)) categories.push(optional);
const tablist = document.querySelector(".tabs");
const panel = document.getElementById("panel");
const grid = document.getElementById("grid");
const empty = document.getElementById("empty");

function make(tag, text = "", className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

const whatsapp = typeof WHATSAPP_NUMBER === "string" ? WHATSAPP_NUMBER : "";
const hasWhatsapp = /^[1-9]\d{7,14}$/.test(whatsapp);
if (whatsapp && !hasWhatsapp) console.warn("WHATSAPP_NUMBER must be digits only, starting with the country code.");

function card(product) {
  const price = product.price.toLocaleString("en-EG") + " EGP";
  const item = make("li", "", "product");
  if (product.image) {
    const img = make("img");
    img.alt = product.name;
    img.onerror = () => img.remove(); // missing file: fall back to a text card
    img.src = product.image;
    item.append(img);
  }
  const info = make("div", "", "info");
  info.append(
    make("h3", product.name),
    make("p", product.description || ""),
    make("p", price, "price")
  );
  if (hasWhatsapp) {
    const link = make("a", "Ask on WhatsApp", "button primary");
    const message = `Hi Funny Phone! Is the ${product.name} available for ${price}?`;
    link.href = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message);
    link.target = "_blank";
    link.rel = "noopener";
    info.append(link);
  }
  item.append(info);
  return item;
}

function select(tab) {
  for (const other of tabs) {
    other.setAttribute("aria-selected", other === tab);
    other.tabIndex = other === tab ? 0 : -1;
  }
  const name = tab.textContent;
  const shown = list.filter((p) =>
    name === "All" || (categories.includes(p.category) ? p.category : "Accessories") === name
  );
  grid.replaceChildren(...shown.map(card));
  empty.textContent = list.length ? "No products in this category yet" : "Products are coming soon";
  empty.hidden = shown.length > 0;
  panel.setAttribute("aria-labelledby", tab.id);
  panel.classList.remove("switching");
  void panel.offsetWidth; // restart the fade
  panel.classList.add("switching");
}

const tabs = ["All", ...categories].map((name, index) => {
  const tab = make("button", name);
  tab.type = "button";
  tab.id = "tab-" + index;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", "panel");
  tab.addEventListener("click", () => select(tab));
  tablist.append(tab);
  return tab;
});

tablist.addEventListener("keydown", (event) => {
  const i = tabs.indexOf(document.activeElement);
  const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
  if (i < 0 || next === undefined) return;
  event.preventDefault();
  const tab = tabs[(next + tabs.length) % tabs.length];
  tab.focus();
  select(tab);
});

select(tabs[0]);
