// ===== EDIT THESE =====
const WHATSAPP = { Runda: "254717974444", Prestige: "254143001000" }; // branch numbers, country code first
const TILL = "000000"; // M-Pesa till or paybill number to show customers
// EDIT: delivery areas and fees (KES) for each branch. Use null when the branch must quote the fee (far areas).
const ZONES = {
  Runda: [["Runda and Kiambu Road (near the mall)", 150], ["Muthaiga, Thome, Garden Estate", 300], ["Other area (we will quote you)", null]],
  Prestige: [["Kilimani, Kileleshwa, Lavington", 150], ["Westlands, Upper Hill, Hurlingham", 250], ["Karen, Langata or other area (we will quote you)", null]]
};
const IMAGES = {}; // photos by dish name, e.g. "Suya": "images/suya.jpg" (put the files in an images folder)

// Menu: [name, price in KES, description, preOrder?]
const MENU = [
  { c: "Appetizers", i: [
    ["Shrimp Tostone", 600, "Bowl-shaped smashed plantain topped with marinated shrimp"],
    ["Calamari Tostone", 600, "Smashed plantain bowl topped with marinated calamari"],
    ["Nyama Tostone", 600, "Smashed plantain bowl topped with marinated shredded beef"],
    ["Avocado Tostone", 500, "Smashed plantain bowl with avocado, tomatoes and onions"],
    ["Suya", 700, "Charcoal-grilled beef skewer with 1 Cameroonian dip sauce"] ] },
  { c: "Bites", i: [
    ["Regular Wheat Puff-Puff (10)", 350, "Add iced sugar, chocolate sauce or sprinkles for KES 50"],
    ["Large Wheat Puff-Puff (20)", 500, "Add iced sugar, chocolate sauce or sprinkles for KES 50"],
    ["Regular Corn-Flour Puff-Puff (10)", 350, "Fried corn-flour dough balls"],
    ["Large Corn-Flour Puff-Puff (20)", 500, "Fried corn-flour dough balls"] ] },
  { c: "Burgers", i: [
    ["Kamerbeef Burger Meal", 1200, "With regular fries, coleslaw, 2 dip sauces and 500ml bissap"],
    ["Double Kamerbeef Burger", 1350, "With large fries, coleslaw, 2 dip sauces and 1 litre bissap"],
    ["Kamerchick Burger Meal", 1200, "With regular fries, coleslaw, 2 dip sauces and 500ml bissap"],
    ["Double Kamerchick Burger", 1350, "With large fries, coleslaw, 2 dip sauces and 500ml bissap"],
    ["Plantain Kamerbeef Burger", 1500, "Plantain-bun beef burger, coleslaw, 2 dip sauces, 500ml bissap"] ] },
  { c: "Kids", i: [
    ["Kamerkid Beef Burger Meal", 800, "With fries or puff-puff and 500ml bissap"],
    ["6 Chicken Wings Meal", 800, "With regular fries, 1 dip sauce and 500ml bissap"] ] },
  { c: "Chicken Platters", i: [
    ["Kongossa Platter", 850, "2 fried chicken pieces, fries, puff-puff or plantain, 2 dip sauces, 500ml bissap"],
    ["Sharing Kongossa Platter", 1850, "6 fried chicken pieces with sides, 2 dip sauces, 500ml bissap"],
    ["Family Kongossa Platter", 3500, "14 fried chicken pieces with sides, 2 dip sauces, 1 litre bissap"],
    ["Tobassi Platter", 850, "2 charcoal-grilled chicken pieces, side, red beans, 2 dip sauces, 500ml bissap"],
    ["Sharing Tobassi Platter", 1850, "6 charcoal-grilled chicken pieces, side, red beans, 2 dip sauces, 500ml bissap"],
    ["Family Tobassi Platter", 3500, "14 charcoal-grilled chicken pieces, side, red beans, 3 dip sauces, 1 litre bissap"],
    ["Sharing Tobassi Wings", 2000, "10 charcoal-grilled wings, side, red beans, 2 dip sauces, 500ml bissap"],
    ["Family Tobassi Wings", 3500, "20 charcoal-grilled wings, side, red beans, 3 dip sauces, 1 litre bissap"],
    ["Chicken Fingers Meal", 800, "Crumb-fried chicken fingers, 1 dip sauce, regular fries"],
    ["Fish Fingers Meal", 800, "Crumb-fried fish fingers, tartare sauce, 1 dip sauce, regular fries"],
    ["Chicken Loaded Fries", 800, "Large fries with chopped crumb-fried chicken and burger sauce"],
    ["Burger Meat Loaded Fries", 800, "Large fries or plantains with chopped burger patty and burger sauce"] ] },
  { c: "Seafood", i: [
    ["Sharing Seafood Boil", 6000, "Serves 1-2: lobster, crabs, king prawns, crayfish, calamari, corn, potatoes, rice, sauces"],
    ["Family Seafood Boil", 11900, "Serves 4-6: lobster, crabs, king prawns, crayfish, calamari, corn, potatoes, rice, sauces"],
    ["Maison Blanche Platter", 2500, "Charcoal-grilled tilapia, plantain or alloco, 3 dip sauces, 1 litre bissap"],
    ["Douala Bar Platter", 2600, "Charcoal-grilled Nile perch, smashed plantain, 3 dip sauces, 1 litre bissap"],
    ["Festin du Roi", 3900, "Grilled Nile perch with suya or nyama steak, yellow rice, plantain, beans, puff-puff, coleslaw, 1 litre bissap"],
    ["Festin de la Reine", 3800, "Grilled tilapia with suya or nyama steak, yellow rice, beans, puff-puff, coleslaw, 1 litre bissap"] ] },
  { c: "Signature Meals", i: [
    ["BHB", 800, "Cameroonian street-food breakfast: puff-puff, red beans and corn porridge"],
    ["Pain Djazz", 500, "Street-food sandwich of French baguette and red beans"],
    ["Eru", 2200, "Eru leaves stewed with spinach, palm oil, smoked fish and beef. With fufu or garri"],
    ["Ndolé", 2000, "Bitterleaf, peanut, beef and shrimp stew. Served with steamed plantain"],
    ["Koki (serves 4-6)", 6000, "Black-eyed pea and palm oil dish with steamed plantain", true],
    ["Kondre (serves 4-6)", 6000, "Plantain and goat stew with Cameroonian spices", true] ] },
  { c: "Drinks", i: [
    ["Vanilla Bissap 500ml", 350], ["Vanilla Bissap 1 litre", 600],
    ["Pineapple and Ginger Bissap 500ml", 350], ["Pineapple and Ginger Bissap 1 litre", 600],
    ["Mint Bissap 500ml", 350], ["Mint Bissap 1 litre", 600],
    ["Water 500ml", 150], ["Water 1 litre", 300] ] },
  { c: "Sides and Extras", i: [
    ["Regular Fries", 300], ["Large Fries", 400], ["Regular Alloco", 400], ["Large Alloco", 500],
    ["Smashed Fried Plantain", 500], ["Yellow Rice", 250], ["Extra Sauce", 100], ["Extra Beans", 300] ] }
];
// ======================

const $ = (id) => document.getElementById(id);
const kes = (n) => "KES " + n.toLocaleString("en-KE");
const cart = {}; // name -> {price, qty, pre}

// Build the menu and category links
MENU.forEach((cat, ci) => {
  const a = document.createElement("a");
  a.href = "#cat" + ci; a.textContent = cat.c; $("cats").appendChild(a);
  const sec = document.createElement("section");
  sec.innerHTML = `<h2 id="cat${ci}">${cat.c}</h2>`;
  cat.i.forEach(([name, price, desc, pre]) => {
    const row = document.createElement("div");
    row.className = "item";
    row.innerHTML = `<div><h3></h3>${desc ? "<p></p>" : ""}${pre ? '<span class="tag">Pre-order: at least 24 hours ahead</span>' : ""}</div>
      <div class="buy"><span class="price">${kes(price)}</span><button class="add">Add</button></div>`;
    row.querySelector("h3").textContent = name;
    if (IMAGES[name]) { const im = new Image(); im.src = IMAGES[name]; im.alt = name; im.loading = "lazy"; im.onerror = () => im.remove(); row.insertBefore(im, row.firstChild); }
    if (desc) row.querySelector("p").textContent = desc;
    row.querySelector(".add").onclick = () => { add(name, price, pre); $("cart").classList.add("open"); };
    sec.appendChild(row);
  });
  $("menu").appendChild(sec);
});

function add(name, price, pre) {
  cart[name] = cart[name] || { price, qty: 0, pre: !!pre };
  cart[name].qty++; draw();
}
function change(name, d) {
  cart[name].qty += d;
  if (cart[name].qty <= 0) delete cart[name];
  draw();
}
function total() { return Object.values(cart).reduce((s, l) => s + l.price * l.qty, 0); }
function fee() { // 0 for pickup, a number for a priced area, null when the branch must quote
  return f.type.value !== "Delivery" ? 0 : ZONES[f.branch.value][f.zone.value][1];
}

function draw() {
  const lines = $("lines"); lines.innerHTML = "";
  Object.entries(cart).forEach(([name, l]) => {
    const li = document.createElement("li");
    li.innerHTML = `<span></span><span><button>−</button> ${l.qty} <button>+</button> ${kes(l.price * l.qty)}</span>`;
    li.firstChild.textContent = name;
    const [minus, plus] = li.querySelectorAll("button");
    minus.onclick = () => change(name, -1); plus.onclick = () => change(name, 1);
    lines.appendChild(li);
  });
  $("count").textContent = Object.values(cart).reduce((s, l) => s + l.qty, 0);
  const fe = fee();
  const ft = f.type.value !== "Delivery" ? "Pickup, no delivery fee" : fe === null ? "Delivery fee: we will quote you" : `Delivery fee ${kes(fe)}`;
  $("feeLine").textContent = `Items ${kes(total())} · ${ft}`;
  $("total").textContent = kes(total() + (fe || 0)) + (fe === null ? " + delivery" : "");
}

$("openCart").onclick = () => $("cart").classList.add("open");
$("closeCart").onclick = () => $("cart").classList.remove("open");

const f = $("form");
function fillZones() {
  f.zone.innerHTML = "";
  ZONES[f.branch.value].forEach(([label], i) => f.zone.add(new Option(label, i)));
}
function updateForm() {
  const del = f.type.value === "Delivery";
  $("addr").style.display = del ? "block" : "none";
  $("zoneLbl").style.display = del ? "block" : "none";
  f.pay.options[1].disabled = del; // cash is for pickup only
  if (del) f.pay.value = "M-Pesa";
  $("payNote").textContent = del
    ? `Delivery orders are paid by M-Pesa before dispatch. We confirm your total and any delivery fee on WhatsApp, then you pay to till ${TILL}.`
    : f.pay.value === "M-Pesa" ? `Pay by M-Pesa to till ${TILL} after we confirm your order.` : "Pay in cash when you collect your order.";
  draw();
}
f.branch.onchange = () => { fillZones(); updateForm(); };
f.type.onchange = f.pay.onchange = f.zone.onchange = updateForm;
fillZones(); updateForm();

f.onsubmit = (e) => {
  e.preventDefault();
  if (!Object.keys(cart).length) return alert("Your cart is empty. Add something from the menu first.");
  if (f.type.value === "Delivery" && !f.address.value.trim()) return alert("Please enter your delivery address.");
  const lines = Object.entries(cart).map(([n, l]) => `• ${l.qty} x ${n} (${kes(l.price * l.qty)})`);
  const pre = Object.values(cart).some((l) => l.pre) ? "\nNote: contains pre-order items (24 hours notice)." : "";
  const msg = `New order from the website\nName: ${f.name.value}\nPhone: ${f.phone.value}\n${f.type.value}` +
    (f.type.value === "Delivery" ? `: ${f.address.value}, area: ${f.zone.selectedOptions[0].text}` : "") +
    `\nPayment: ${f.pay.value}\n\n${lines.join("\n")}\n\nItems: ${kes(total())}\nDelivery: ${f.type.value !== "Delivery" ? "none (pickup)" : fee() === null ? "fee to be quoted by the branch" : kes(fee())}\nTotal: ${fee() === null ? kes(total()) + " + delivery fee" : kes(total() + fee())}${pre}`;
  window.open(`https://wa.me/${WHATSAPP[f.branch.value]}?text=${encodeURIComponent(msg)}`, "_blank");
};

// ===== Table booking =====
const bk = $("bookForm");
bk.date.min = new Date().toISOString().split("T")[0];
bk.onsubmit = (e) => {
  e.preventDefault();
  const msg = `Table booking request\nName: ${bk.bname.value}\nPhone: ${bk.bphone.value}\nBranch: ${bk.bbranch.selectedOptions[0].text}` +
    `\nDate: ${bk.date.value}\nTime: ${bk.time.value}\nGuests: ${bk.guests.value}` + (bk.note.value ? `\nNote: ${bk.note.value}` : "");
  window.open(`https://wa.me/${WHATSAPP[bk.bbranch.value]}?text=${encodeURIComponent(msg)}`, "_blank");
};
