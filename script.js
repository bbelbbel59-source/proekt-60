const books = [
{ id: 1, title: "Sehrli Tun", author: "Aziza Karimova", cat: "Fantastika", price: 78000, rate: 5, tag: "Yangi", about: "Oy nuri ostida ochiladigan sehrli dunyo va jasur qizning sarguzashti." },
{ id: 2, title: "Cho'l Sirlari", author: "Bobur Rahimov", cat: "Sarguzasht", price: 64000, rate: 4, tag: "", about: "Qadimiy xarita va cho'l o'rtasidagi yo'qolgan shahar izidan." },
{ id: 3, title: "Oltin Kutubxona", author: "Dilnoza Yusupova", cat: "Detektiv", price: 92000, rate: 5, tag: "Top", about: "Kutubxonada yo'qolgan kitob va uning ortidagi sir." },
{ id: 4, title: "Samarqand Shamoli", author: "Jasur Ergashev", cat: "Tarix", price: 85000, rate: 5, tag: "", about: "Registon ostidagi hikoyalar va asrlar bo'ylab sayohat." },
{ id: 5, title: "Yulduzlar Yo'li", author: "Malika Tursunova", cat: "Fantastika", price: 99000, rate: 4, tag: "Top", about: "Kosmosda yangi uy izlayotgan insoniyat hikoyasi." },
{ id: 6, title: "Temir Qalb", author: "Sherzod Aliyev", cat: "Sarguzasht", price: 69000, rate: 4, tag: "", about: "Robot va bola o'rtasidagi kutilmagan do'stlik." },
{ id: 7, title: "Bahor Hikoyasi", author: "Nilufar Saidova", cat: "Roman", price: 58000, rate: 5, tag: "Yangi", about: "Kichik qishloqda boshlangan katta muhabbat." },
{ id: 8, title: "Kod va Qahva", author: "Otabek Nazarov", cat: "Texnologiya", price: 110000, rate: 5, tag: "Top", about: "Dasturchi bo'lishni xohlovchilar uchun hayotiy maslahatlar." },
{ id: 9, title: "Ipak Yo'li Sirlari", author: "Zarina Mirzayeva", cat: "Tarix", price: 88000, rate: 4, tag: "", about: "Karvonlar, bozorlar va unutilgan yo'llar tarixi." },
{ id: 10, title: "Tog' Ichidagi Ovoz", author: "Rustam Qodirov", cat: "Sarguzasht", price: 72000, rate: 4, tag: "", about: "Tog'da adashgan sayyohlar va g'alati aks-sado." },
{ id: 11, title: "Qora Daryo", author: "Gulnora Hasanova", cat: "Detektiv", price: 81000, rate: 5, tag: "Yangi", about: "Tungi daryo bo'yidagi jinoyat va bitta guvoh." },
{ id: 12, title: "Zamon Kalitlari", author: "Akmal Ismoilov", cat: "Fantastika", price: 95000, rate: 5, tag: "", about: "Vaqtni ochuvchi kalitlar va ularni izlayotgan ikki o'smir." },
{ id: 13, title: "Millionlar Sirri", author: "Feruza Abdullayeva", cat: "Biznes", price: 105000, rate: 4, tag: "Top", about: "Kichik biznesdan katta kompaniyagacha bo'lgan yo'l." },
{ id: 14, title: "Sirli Orol", author: "Davron Xolmatov", cat: "Sarguzasht", price: 61000, rate: 4, tag: "", about: "Xaritada yo'q orolga tushib qolgan bolalar." },
{ id: 15, title: "Kichik Shahzoda", author: "Laylo Normatova", cat: "Roman", price: 54000, rate: 5, tag: "", about: "Oddiy so'zlar bilan aytilgan eng chuqur haqiqatlar." },
{ id: 16, title: "Algoritm Olami", author: "Timur Sodiqov", cat: "Texnologiya", price: 120000, rate: 5, tag: "Yangi", about: "Algoritmlarni rasmlar va misollar orqali tushuntiruvchi kitob." },
{ id: 17, title: "Boshqotirma", author: "Sevara Qosimova", cat: "Detektiv", price: 67000, rate: 4, tag: "", about: "Har bir bobda yangi topishmoq, oxirida esa katta javob." },
{ id: 18, title: "Dengiz Qo'shig'i", author: "Anvar Yo'ldoshev", cat: "Roman", price: 74000, rate: 5, tag: "", about: "Baliqchi qishlog'idagi uch avlod hikoyasi." }
]
let cart = JSON.parse(localStorage.getItem("kd-cart") || "[]")
let activeCat = "Hammasi"
const grid = document.getElementById("grid")
const chips = document.getElementById("chips")
const search = document.getElementById("search")
const sort = document.getElementById("sort")
const emptyMsg = document.getElementById("empty")
const cartCount = document.getElementById("cartCount")
const cartList = document.getElementById("cartList")
const totalEl = document.getElementById("total")
const drawer = document.getElementById("drawer")
const overlay = document.getElementById("overlay")
const modal = document.getElementById("modal")
const modalBox = document.getElementById("modalBox")
const toast = document.getElementById("toast")
function money(n) {
return n.toLocaleString("ru-RU") + " so'm"
}
function showToast(text) {
toast.textContent = text
toast.classList.add("show")
clearTimeout(showToast.t)
showToast.t = setTimeout(function () {
toast.classList.remove("show")
}, 2200)
}
function buildChips() {
const cats = ["Hammasi"].concat([...new Set(books.map(function (b) {
return b.cat
}))])
chips.innerHTML = ""
cats.forEach(function (c) {
const btn = document.createElement("button")
btn.className = "chip" + (c === activeCat ? " active" : "")
btn.textContent = c
btn.onclick = function () {
activeCat = c
buildChips()
render()
}
chips.appendChild(btn)
})
}
function render() {
const q = search.value.trim().toLowerCase()
let list = books.filter(function (b) {
const okCat = activeCat === "Hammasi" || b.cat === activeCat
const okText = b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
return okCat && okText
})
if (sort.value === "low") list.sort(function (a, b) {
return a.price - b.price
})
if (sort.value === "high") list.sort(function (a, b) {
return b.price - a.price
})
if (sort.value === "az") list.sort(function (a, b) {
return a.title.localeCompare(b.title)
})
grid.innerHTML = ""
emptyMsg.style.display = list.length ? "none" : "block"
list.forEach(function (b, i) {
const card = document.createElement("article")
card.className = "card"
card.innerHTML =
(b.tag ? '<span class="badge">' + b.tag + "</span>" : "") +
'<div class="cover-wrap" data-id="' + b.id + '"><img src="images/kitob' + b.id + '.svg" alt="' + b.title + '"></div>' +
"<h3>" + b.title + "</h3>" +
'<div class="author">' + b.author + "</div>" +
'<div class="rate">' + "★".repeat(b.rate) + "☆".repeat(5 - b.rate) + "</div>" +
'<div class="buy"><span class="price">' + money(b.price) + '</span><button class="add" data-id="' + b.id + '">+ Savatga</button></div>'
grid.appendChild(card)
setTimeout(function () {
card.classList.add("show")
}, 70 * i)
card.addEventListener("mousemove", function (e) {
const r = card.getBoundingClientRect()
const x = (e.clientX - r.left) / r.width - 0.5
const y = (e.clientY - r.top) / r.height - 0.5
card.style.transform = "perspective(700px) rotateY(" + x * 14 + "deg) rotateX(" + -y * 14 + "deg) scale(1.03)"
})
card.addEventListener("mouseleave", function () {
card.style.transform = ""
})
})
}
function saveCart() {
localStorage.setItem("kd-cart", JSON.stringify(cart))
renderCart()
}
function renderCart() {
const count = cart.reduce(function (s, i) {
return s + i.qty
}, 0)
cartCount.textContent = count
let total = 0
cartList.innerHTML = ""
if (!cart.length) {
cartList.innerHTML = '<p class="cart-empty">Savatcha hozircha bo\'sh 📭</p>'
}
cart.forEach(function (item) {
const b = books.find(function (x) {
return x.id === item.id
})
total += b.price * item.qty
const row = document.createElement("div")
row.className = "item"
row.innerHTML =
'<img src="images/kitob' + b.id + '.svg" alt="">' +
"<div><b>" + b.title + "</b><br><small>" + money(b.price) + "</small></div>" +
'<div class="qty"><button data-act="minus" data-id="' + b.id + '">−</button><span>' + item.qty + '</span><button data-act="plus" data-id="' + b.id + '">+</button></div>'
cartList.appendChild(row)
})
totalEl.textContent = money(total)
}
function addToCart(id, fromEl) {
const found = cart.find(function (i) {
return i.id === id
})
if (found) {
found.qty++
} else {
cart.push({ id: id, qty: 1 })
}
saveCart()
cartCount.classList.remove("bump")
void cartCount.offsetWidth
cartCount.classList.add("bump")
if (fromEl) flyToCart(fromEl)
const b = books.find(function (x) {
return x.id === id
})
showToast("«" + b.title + "» savatga qo'shildi ✨")
}
function flyToCart(el) {
const from = el.getBoundingClientRect()
const to = document.getElementById("cartBtn").getBoundingClientRect()
const dot = document.createElement("div")
dot.className = "fly"
dot.style.left = from.left + "px"
dot.style.top = from.top + "px"
document.body.appendChild(dot)
requestAnimationFrame(function () {
dot.style.left = to.left + 15 + "px"
dot.style.top = to.top + 15 + "px"
dot.style.transform = "scale(0.3)"
})
setTimeout(function () {
dot.remove()
}, 850)
}
function openCart() {
drawer.classList.add("open")
overlay.classList.add("open")
}
function closeAll() {
drawer.classList.remove("open")
modal.classList.remove("open")
overlay.classList.remove("open")
}
function openModal(id) {
const b = books.find(function (x) {
return x.id === id
})
modalBox.innerHTML =
'<img src="images/kitob' + b.id + '.svg" alt="' + b.title + '">' +
"<div><h3>" + b.title + "</h3><p>" + b.author + " · " + b.cat + "</p><p>" + b.about + "</p>" +
'<div class="rate">' + "★".repeat(b.rate) + "</div>" +
'<h3 style="color:var(--cyan);font-size:1.6rem">' + money(b.price) + "</h3><br>" +
'<button class="btn btn-main wide" id="modalAdd">Savatga qo\'shish</button></div>'
modal.classList.add("open")
overlay.classList.add("open")
document.getElementById("modalAdd").onclick = function () {
addToCart(b.id, this)
}
}
grid.addEventListener("click", function (e) {
const add = e.target.closest(".add")
const cover = e.target.closest(".cover-wrap")
if (add) addToCart(Number(add.dataset.id), add)
if (cover) openModal(Number(cover.dataset.id))
})
cartList.addEventListener("click", function (e) {
const btn = e.target.closest("button")
if (!btn) return
const id = Number(btn.dataset.id)
const item = cart.find(function (i) {
return i.id === id
})
if (btn.dataset.act === "plus") item.qty++
if (btn.dataset.act === "minus") item.qty--
cart = cart.filter(function (i) {
return i.qty > 0
})
saveCart()
})
document.getElementById("cartBtn").onclick = openCart
document.getElementById("closeCart").onclick = closeAll
overlay.onclick = closeAll
modal.addEventListener("click", function (e) {
if (e.target === modal) closeAll()
})
document.addEventListener("keydown", function (e) {
if (e.key === "Escape") closeAll()
})
search.addEventListener("input", render)
sort.addEventListener("change", render)
document.getElementById("randomBtn").onclick = function () {
const b = books[Math.floor(Math.random() * books.length)]
openModal(b.id)
}
document.getElementById("checkout").onclick = function () {
if (!cart.length) {
showToast("Avval savatchaga kitob qo'shing 📚")
return
}
cart = []
saveCart()
closeAll()
launchConfetti()
showToast("Buyurtma qabul qilindi! Rahmat 💜")
}
document.getElementById("newsForm").addEventListener("submit", function (e) {
e.preventDefault()
launchConfetti()
showToast("Obuna bo'ldingiz! 🎉")
e.target.reset()
})
function launchConfetti() {
const canvas = document.getElementById("confetti")
const ctx = canvas.getContext("2d")
canvas.width = window.innerWidth
canvas.height = window.innerHeight
const colors = ["#ff3d81", "#ffd23f", "#22e1ff", "#ffffff", "#7a1fff"]
const pieces = []
for (let i = 0; i < 160; i++) {
pieces.push({
x: canvas.width / 2,
y: canvas.height / 2,
vx: (Math.random() - 0.5) * 22,
vy: Math.random() * -20 - 4,
size: Math.random() * 9 + 4,
color: colors[Math.floor(Math.random() * colors.length)],
rot: Math.random() * 6
})
}
let frames = 0
function tick() {
ctx.clearRect(0, 0, canvas.width, canvas.height)
pieces.forEach(function (p) {
p.x += p.vx
p.y += p.vy
p.vy += 0.5
p.rot += 0.2
ctx.save()
ctx.translate(p.x, p.y)
ctx.rotate(p.rot)
ctx.fillStyle = p.color
ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2)
ctx.restore()
})
frames++
if (frames < 130) {
requestAnimationFrame(tick)
} else {
ctx.clearRect(0, 0, canvas.width, canvas.height)
}
}
tick()
}
const nav = document.getElementById("nav")
const toTop = document.getElementById("toTop")
const progress = document.getElementById("progress")
window.addEventListener("scroll", function () {
const max = document.documentElement.scrollHeight - window.innerHeight
progress.style.width = (window.scrollY / max) * 100 + "%"
nav.classList.toggle("scrolled", window.scrollY > 50)
toTop.classList.toggle("show", window.scrollY > 600)
})
toTop.onclick = function () {
window.scrollTo({ top: 0, behavior: "smooth" })
}
const glow = document.getElementById("glow")
window.addEventListener("mousemove", function (e) {
glow.style.left = e.clientX + "px"
glow.style.top = e.clientY + "px"
})
function countUp() {
document.querySelectorAll(".stats b").forEach(function (el) {
const to = Number(el.dataset.to)
let n = 0
const step = Math.ceil(to / 80)
const timer = setInterval(function () {
n += step
if (n >= to) {
n = to
clearInterval(timer)
}
el.textContent = n.toLocaleString("ru-RU")
}, 25)
})
}
const reviews = document.querySelectorAll(".review")
const dotsBox = document.getElementById("dots")
let current = 0
reviews.forEach(function (r, i) {
const d = document.createElement("button")
d.className = "dot" + (i === 0 ? " active" : "")
d.onclick = function () {
showReview(i)
}
dotsBox.appendChild(d)
})
function showReview(i) {
current = i
reviews.forEach(function (r, k) {
r.classList.toggle("active", k === i)
})
dotsBox.querySelectorAll(".dot").forEach(function (d, k) {
d.classList.toggle("active", k === i)
})
}
setInterval(function () {
showReview((current + 1) % reviews.length)
}, 5000)
window.addEventListener("load", function () {
setTimeout(function () {
document.getElementById("loader").classList.add("hide")
countUp()
}, 1600)
})
buildChips()
render()
renderCart()
