{
const $ = id => document.getElementById(id);
const rs = n => "Rs " + n.toLocaleString("en-US");
const base = document.body.dataset.base || "";      /* "../" on product pages */
const src = i => `${base}img/${i}.webp`;
const page = id => `${base}product/${id}.html`;
const cut = i => /^(set|flat|cut)-/.test(i) ? " cut" : ""; /* product cut out on the plain ground */
const label = { set: "Dress set", yoke: "Yoke with sleeve strips", hair: "Hair accessory", stick: "Handmade stick" };
const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const today = new Date(Date.now() + 5 * 36e5).toISOString().slice(0, 10);   /* Pakistan date */
const sale = typeof SALE === "object" && SALE.on && (!SALE.ends || today <= SALE.ends) ? SALE : null;
const free = !!sale?.freeDelivery;
const now = p => sale ? Math.round(p.price * (100 - sale.percent) / 100) : p.price;
/* the price to pay, with the old price struck through during a sale */
const tag = (p, q = 1) => `<span class="price">${rs(now(p) * q)}${sale ? ` <s><i>was </i>${rs(p.price * q)}</s>` : ""}</span>`;
const priceLine = (p, q) => `Price: ${rs(now(p) * q)}${sale ? ` (${sale.name} ${sale.percent}% off, was ${rs(p.price * q)})` : ""}`;
const deliveryLine = free ? "\nDelivery: Free in Pakistan" : "";
const find = id => PRODUCTS.find(p => p.id === id);
const icon = $("waicon").innerHTML;
const types = [["all", "All"], ["set", "Dress sets"], ["yoke", "Yokes"], ["hair", "Hair"], ["stick", "Sticks"]];
const group = { "dress-sets": "set", yokes: "yoke", hair: "hair", "all-sticks": "stick" };
const bagDlg = $("bag");
const step = (n, k = "") => `<div class="step"><button data-d="-1" ${k} aria-label="One less">−</button><output>${n}</output><button data-d="1" ${k} aria-label="One more">+</button></div>`;
let type = "all", bag = [];

/* the bag stays on this visitor's own device */
try { bag = (JSON.parse(localStorage.getItem("zorvesh-bag")) || []).filter(b => find(b.id)?.colours[b.c] && b.q > 0); } catch {}
function save() {
  try { localStorage.setItem("zorvesh-bag", JSON.stringify(bag)); } catch {}
  $("count").textContent = bag.reduce((s, b) => s + b.q, 0);
}

function draw() {
  $("tabs").innerHTML = types.map(([k, n]) => `<button aria-pressed="${k === type}" data-k="${k}">${n}</button>`).join("");
  $("grid").innerHTML = types.slice(1).filter(([k]) => type === "all" || k === type).map(([k, title]) => `
    <section class="group" aria-label="${title}">${type === "all" ? `<h3>${title}</h3>` : ""}<div class="grid">${PRODUCTS.filter(p => p.type === k).map((p, n, all) => card(p, all.length === 1)).join("")}${k === "set" ? ask : ""}</div></section>`).join("");
}
const card = (p, alone) => { /* a product alone in its group gets a wide card */
  const c = p.colours[0];
  return `<article class="item${alone ? " wide" : ""}">
      <div class="pic${cut(c.img)}"><img src="${src(c.img)}" alt="${p.name} ${label[p.type].toLowerCase()}, ${c.name}" loading="lazy">${c.worn ? `<img class="alt" src="${src(c.worn)}" alt="" loading="lazy">` : ""}${sale ? `<span class="off">${sale.percent}% off</span>` : ""}</div><div class="cap">
      <h4><a href="${page(p.id)}">${p.name}</a></h4>
      <div class="row">${tag(p)}${p.colours.length > 1 ? `<span>${p.colours.length} colours</span>` : ""}</div>${alone ? `<p>${p.text}</p>` : ""}</div>
    </article>`;
};
const ask = `<a class="ask" href="${wa("Salam Zorvesh, I want a piece in another colour.")}" target="_blank" rel="noopener"><b>Another colour?</b><span>Tell us on WhatsApp</span></a>`;

/* the public address of a product, sent in the WhatsApp message */
function address(id, c) {
  const live = /(github\.io|zorvesh\.com)$/.test(location.hostname);
  return (live ? new URL(page(id), document.baseURI).href : `${SITE}product/${id}.html`) + (c ? `?colour=${c + 1}` : "");
}

/* ---------- single product page ---------- */
function showProduct(id) {
  const box = $("product"), p = find(id);
  if (!p) return;
  let q = 1, c = Math.min(Math.max(new URLSearchParams(location.search).get("colour") - 1 || 0, 0), p.colours.length - 1);
  const pics = [...new Set([...p.colours.map(x => x.img), ...p.colours.map(x => x.worn), ...p.colours.map(x => x.close), ...p.colours.map(x => x.photo), ...(p.more || [])].filter(Boolean))];
  const title = types.find(([k]) => k === p.type)[1], hash = Object.keys(group).find(k => group[k] === p.type);
  const cloth = p.type === "set" || p.type === "yoke";
  document.title = `${p.name} ${label[p.type].toLowerCase()} | Zorvesh`;
  box.innerHTML = `
    <div class="crumbs" role="navigation" aria-label="You are here"><a href="${base}index.html#shop">Shop</a><span>/</span><a href="${base}index.html#${hash}">${title}</a><span>/</span><b>${p.name}</b></div>
    <div class="pp">
      <div class="gallery">
        <button class="big" aria-label="Zoom photo"><img alt="${p.name} ${label[p.type].toLowerCase()}"><span class="tag" hidden>Model photo, made by computer</span></button>
        <div class="thumbs">${pics.map((i, n) => `<button class="${cut(i)}" data-pic="${i}" aria-label="Photo ${n + 1}"><img src="${src(i)}" alt=""></button>`).join("")}</div>
      </div>
      <div class="pi">
        <h1>${p.name}</h1>
        <div class="kind">${label[p.type]}</div>
        <div class="cost">${tag(p)}${sale ? `<span class="save">${sale.percent}% off${free ? " and free delivery" : ""}</span>` : ""}</div>
        <p>${p.text}</p>
        <fieldset><legend>Colour</legend>${p.colours.map((x, n) => `<label class="c"><input type="radio" name="col" value="${n}" ${n === c ? "checked" : ""}>${x.name}</label>`).join("")}</fieldset>
        <div class="q"><b>Quantity</b>${step(1)}</div>
        <div class="buyrow"><a class="btn go" id="buy" target="_blank" rel="noopener">${icon}Order on WhatsApp</a><button class="btn line" id="add">Add to bag</button></div>
        <small>WhatsApp opens with this product already written in the message. ${free ? "Delivery is free anywhere in Pakistan. We confirm your order before you pay." : "We confirm the final price and delivery before you pay."}</small>
        <details open><summary>What you get</summary><ul>${(p.pieces || []).map(x => `<li>${x}</li>`).join("")}</ul>${cloth ? "<p>The pieces come flat and unstitched, ready for your tailor to sew onto any cloth you like.</p>" : ""}</details>
        <details><summary>About the handwork</summary><p>Each piece is made by hand, so yours will differ a little in shade and pattern from the photos. If you want to see the exact piece first, ask us for a photo on WhatsApp.</p></details>
        <details><summary>Delivery and payment</summary><p>${free ? `Delivery is free anywhere in Pakistan during the ${sale.name}. Send us your address on WhatsApp and we reply with the ways you can pay.` : "Tell us your city on WhatsApp. We reply with the delivery cost and the ways you can pay."}</p></details>
      </div>
    </div>`;
  const others = PRODUCTS.filter(x => x.id !== id), more = [...others.filter(x => x.type === p.type), ...others.filter(x => x.type !== p.type)].slice(0, 3);
  $("more").innerHTML = `<div class="bar"><h2>You may also like</h2><a href="${base}index.html#shop">View all</a></div><div class="grid">${more.map(x => card(x)).join("")}</div>`;
  const big = box.querySelector(".big");
  const pic = i => {
    big.className = "big" + cut(i);
    big.firstChild.src = src(i);
    big.lastChild.hidden = !p.colours.some(x => x.worn === i);
    box.querySelectorAll("[data-pic]").forEach(b => b.setAttribute("aria-pressed", b.dataset.pic === i));
  };
  const link = () => {
    $("buy").href = wa(`Salam Zorvesh, I want to buy this product:\n\n*${p.name}* (${label[p.type]})\nColour: ${p.colours[c].name}\nQuantity: ${q}\n${priceLine(p, q)}${deliveryLine}\n\n${address(id, c)}`);
  };
  box.onchange = e => { c = +e.target.value; pic(p.colours[c].img); link(); };
  box.onclick = e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.pic) pic(b.dataset.pic);
    else if (b === big) {
      const r = big.getBoundingClientRect();
      big.firstChild.style.transformOrigin = e.detail ? `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%` : "50% 50%";
      big.classList.toggle("in");
    }
    else if (b.dataset.d) { q = Math.max(1, q + +b.dataset.d); box.querySelector("output").textContent = q; link(); }
    else if (b.id === "add") {
      const same = bag.find(x => x.id === id && x.c === c);
      same ? same.q += q : bag.push({ id, c, q });
      save(); showBag();
    }
  };
  pic(p.colours[c].img); link();
}

function message(items) {
  const lines = items.map(b => { const p = find(b.id); return `*${p.name}* (${label[p.type]})\nColour: ${p.colours[b.c].name}\nQuantity: ${b.q}\n${priceLine(p, b.q)}\n${address(b.id, b.c)}`; });
  return `Salam Zorvesh, I want to order:\n\n${lines.join("\n\n")}${items.length > 1 ? `\n\nTotal: ${rs(total(items))}` : ""}${free ? "\n" + deliveryLine : ""}`;
}
const total = items => items.reduce((s, b) => s + now(find(b.id)) * b.q, 0);

function showBag() {
  bagDlg.innerHTML = `<button class="x" aria-label="Close bag">×</button><div class="bg"><h2 id="bname">Your bag</h2>${bag.length ? bag.map((b, n) => {
    const p = find(b.id), c = p.colours[b.c];
    return `<div class="line-item"><div class="pic${cut(c.img)}"><img src="${src(c.img)}" alt=""></div><div><h3><a href="${page(b.id)}">${p.name}</a></h3><div class="m">${label[p.type]}, ${c.name.toLowerCase()}</div>
      <div class="f">${step(b.q, `data-n="${n}"`)}${tag(p, b.q)}</div></div></div>`;
  }).join("") + `<div class="total"><div><span>Total</span><span class="price">${rs(total(bag))}</span></div><p>${free ? "Free delivery anywhere in Pakistan. We confirm your order on WhatsApp before you pay." : "Delivery is not included. We confirm it on WhatsApp before you pay."}</p>
    <a class="btn" id="send" href="${wa(message(bag))}" target="_blank" rel="noopener">${icon}Send order on WhatsApp</a></div>`
    : `<p>Your bag is empty. Open a design and add it here to order several pieces together.</p><p style="margin-top:24px"><a class="btn" data-close href="${base}index.html#shop">View the collection</a></p>`}</div>`;
  if (!bagDlg.open) bagDlg.showModal();
}
bagDlg.addEventListener("click", e => {
  const b = e.target.closest("button,[data-close]");
  if (e.target === bagDlg || b?.matches(".x,[data-close]")) return bagDlg.close();
  if (!b?.dataset.d) return;
  const n = +b.dataset.n;
  if ((bag[n].q += +b.dataset.d) < 1) bag.splice(n, 1);
  save(); showBag();
  bagDlg.querySelector(`[data-n="${n}"][data-d="${b.dataset.d}"]`)?.focus();
});

$("bagbtn").addEventListener("click", showBag);
save();

if (sale) {                 /* ---------- sale strip on every page, sale band on the main page ---------- */
  const until = sale.ends ? ` until ${new Date(sale.ends + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long" })}` : "";
  document.body.insertAdjacentHTML("afterbegin", `<a class="strip" href="${base}index.html#shop"><b>${sale.name}</b> ${sale.percent}% off everything${free ? ", free delivery across Pakistan" : ""}${until}</a>`);
  if ($("sale")) $("sale").innerHTML = `<div class="saleband"><div class="wrap">
      <div class="big25">${sale.percent}%<span>off</span></div>
      <div><h2>${sale.name}</h2><p>${sale.percent}% off every dress set, yoke, hair piece and stick${until}.${free ? " Delivery is free anywhere in Pakistan." : ""}</p></div>
      <a class="btn" href="#shop">Shop the sale</a></div></div>`;
  if (free && $("fact3")) $("fact3").innerHTML = "<b>Free delivery</b><span>Anywhere in Pakistan</span>";
}

if ($("grid")) {            /* ---------- main page ---------- */
  const route = first => {  /* #yokes opens the shop filtered; old #product links go to the product page */
    const h = location.hash.slice(1);
    if (find(h)) return location.replace(page(h));
    if (group[h]) { type = group[h]; draw(); $("shop").scrollIntoView(); }
    else if (first) draw();
  };
  document.querySelectorAll("[data-type]").forEach(a => a.addEventListener("click", () => { type = a.dataset.type; draw(); }));
  $("tabs").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) { type = b.dataset.k; draw(); document.querySelector(`[data-k=${type}]`).focus(); }
  });
  addEventListener("hashchange", () => route());
  route(true);
} else if ($("product")) {  /* ---------- product page ---------- */
  showProduct(document.body.dataset.product || (location.pathname.match(/product\/([\w-]+)/) || [])[1]);
}
}
