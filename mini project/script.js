const topRestaurants = [
    {name:"Bukhara – Delhi", img:"https://images.unsplash.com/photo-1626078299004-2f2b3f7c78c6", rating:4.8},
    {name:"Karim’s – Delhi", img:"https://images.unsplash.com/photo-1600628422019-3f8f1e0c4f55", rating:4.7},
    {name:"Indian Accent – Delhi", img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c", rating:4.9},
    {name:"The Bombay Canteen – Mumbai", img:"https://images.unsplash.com/photo-1627308595185-6a9b4a1f5f04", rating:4.6},
    {name:"Taj Mahal Palace – Mumbai", img:"https://images.unsplash.com/photo-1552566626-52f8b828add9", rating:4.9},
];

const carousel = document.getElementById('topCarousel');

topRestaurants.forEach((r,i)=>{
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
        <img src="${r.img}" alt="${r.name}">
        <h3>${r.name}</h3>
        <p>⭐ ${r.rating}</p>
    `;
    card.onclick = ()=>openRestaurant(i);
    carousel.appendChild(card);
});
/* -------------------- DATA -------------------- */
const restaurants = [
  {
    name:"Bukhara – Delhi",
    img:"https://images.unsplash.com/photo-1626078299004-2f2b3f7c78c6",
    rating:4.8,
    slots:[
      {time:"12:00 PM",available:true},
      {time:"1:30 PM",available:false},
      {time:"7:00 PM",available:true},
      {time:"9:00 PM",available:true}
    ],
    menu:[
      {name:"Dal Makhani",price:320,img:"https://images.unsplash.com/photo-1626078299004-2f2b3f7c78c6"},
      {name:"Butter Chicken",price:420,img:"https://images.unsplash.com/photo-1604908177522-040d4a2f0e1b"},
      {name:"Paneer Tikka",price:280,img:"https://images.unsplash.com/photo-1601050690597-df0568f70950"},
      {name:"Naan",price:60,img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"}
    ]
  },
  {
    name:"Karim’s – Delhi",
    img:"https://images.unsplash.com/photo-1600628422019-3f8f1e0c4f55",
    rating:4.7,
    slots:[
      {time:"12:30 PM",available:true},
      {time:"2:00 PM",available:true},
      {time:"8:00 PM",available:false}
    ],
    menu:[
      {name:"Chicken Biryani",price:350,img:"https://images.unsplash.com/photo-1600628422019-3f8f1e0c4f55"},
      {name:"Mutton Korma",price:420,img:"https://images.unsplash.com/photo-1627308595185-6a9b4a1f5f04"},
      {name:"Seekh Kebab",price:260,img:"https://images.unsplash.com/photo-1626082922389-6bbec0d09c1f"},
      {name:"Rumali Roti",price:50,img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"}
    ]
  },
  {
    name:"The Bombay Canteen – Mumbai",
    img:"https://images.unsplash.com/photo-1627308595185-6a9b4a1f5f04",
    rating:4.6,
    slots:[
      {time:"12:00 PM",available:true},
      {time:"6:00 PM",available:true},
      {time:"9:00 PM",available:false}
    ],
    menu:[
      {name:"Pav Bhaji",price:240,img:"https://images.unsplash.com/photo-1627308595185-6a9b4a1f5f04"},
      {name:"Vada Pav",price:120,img:"https://images.unsplash.com/photo-1600628422019-3f8f1e0c4f55"},
      {name:"Misal Pav",price:180,img:"https://images.unsplash.com/photo-1601050690597-df0568f70950"}
    ]
  }
];

/* -------------------- STATE -------------------- */
let currentRestaurant = null;
let selectedSlot = null;
let cart = [];

/* -------------------- LOGIN -------------------- */
function login() {
  document.getElementById("login").style.display = "none";
  document.getElementById("main").classList.remove("hidden");
  loadHome();
}

/* -------------------- HOME -------------------- */
function loadHome() {
  const list = document.getElementById("list");
  const carousel = document.getElementById("topCarousel");
  list.innerHTML = "";
  carousel.innerHTML = "";

  restaurants.forEach((r, i) => {
    // Add restaurant card
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${r.img}" alt="${r.name}">
      <h3>${r.name}</h3>
      <p>⭐ ${r.rating}</p>`;
    card.onclick = () => openRestaurant(i);
    list.appendChild(card);

    // Add to carousel
    const carouselCard = document.createElement("div");
    carouselCard.className = "card";
    carouselCard.innerHTML = `
      <img src="${r.img}" alt="${r.name}">
      <h3>${r.name}</h3>
      <p>⭐ ${r.rating}</p>`;
    carouselCard.onclick = () => openRestaurant(i);
    carousel.appendChild(carouselCard);
  });
}

/* -------------------- OPEN RESTAURANT -------------------- */
function openRestaurant(index) {
  currentRestaurant = restaurants[index];
  selectedSlot = null;
  cart = [];
  document.getElementById("details").classList.remove("hidden");
  document.getElementById("rname").innerText = currentRestaurant.name;
  renderSlots();
  renderMenu();
  renderCart();
}

/* -------------------- SLOTS -------------------- */
function renderSlots() {
  const slotDiv = document.getElementById("slots");
  slotDiv.innerHTML = "";
  currentRestaurant.slots.forEach(s => {
    const div = document.createElement("div");
    div.className = `slot ${s.available ? "available" : "booked"}`;
    div.innerText = s.time;
    if(s.available){
      div.onclick = () => selectSlot(s.time, div);
    }
    slotDiv.appendChild(div);
  });
}

function selectSlot(time, el) {
  document.querySelectorAll(".slot").forEach(s => s.classList.remove("selected"));
  el.classList.add("selected");
  selectedSlot = time;
}

/* -------------------- MENU -------------------- */
function renderMenu() {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";
  currentRestaurant.menu.forEach(m => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.innerHTML = `
      <img src="${m.img}">
      <span>${m.name} ₹${m.price}</span>
      <button onclick="addToCart('${m.name}',${m.price})">Add</button>`;
    menuDiv.appendChild(div);
  });
}

/* -------------------- CART -------------------- */
function addToCart(name, price) {
  cart.push({name, price, qty:1});
  renderCart();
}

function renderCart() {
  const cartDiv = document.getElementById("cartItems");
  const cartContainer = document.getElementById("cart");
  cartContainer.classList.remove("hidden");
  cartDiv.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    cartDiv.innerHTML += `<p>${item.name} × ${item.qty} = ₹${item.price * item.qty}</p>`;
  });
  document.getElementById("total").innerText = `Total ₹${total}`;
  return total;
}

/* -------------------- CONFIRM BOOKING -------------------- */
function confirmBooking() {
  if(!selectedSlot) {
    alert("Please select a slot!");
    return;
  }
  if(cart.length === 0) {
    alert("Please add food items!");
    return;
  }
  const total = renderCart();
  localStorage.setItem("booking", JSON.stringify({
    restaurant: currentRestaurant.name,
    slot: selectedSlot,
    cart,
    total,
    date: new Date().toLocaleString()
  }));
  alert("Booking confirmed! Proceed to payment.");
  document.getElementById("payBtn").classList.remove("hidden");
}

/* -------------------- PAYMENT -------------------- */
function pay() {
  const booking = JSON.parse(localStorage.getItem("booking"));
  if(!booking){
    alert("No booking found!");
    return;
  }
  alert(`Payment successful! 🎉\nRestaurant: ${booking.restaurant}\nSlot: ${booking.slot}\nTotal: ₹${booking.total}`);
  cart = [];
  selectedSlot = null;
  document.getElementById("details").classList.add("hidden");
  document.getElementById("cart").classList.add("hidden");
  document.getElementById("payBtn").classList.add("hidden");
}
