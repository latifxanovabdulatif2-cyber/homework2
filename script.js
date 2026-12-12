 const catalog = {
  burgers: [
    {
      name: "Burger Dreams",
      price: "$ 9.20 USD",
      desc: "Double beef patty, cheddar cheese, crisp lettuce, and creamy house dressing.",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=240&q=80"
    },
    {
      name: "Burger Waldo",
      price: "$ 10.00 USD",
      desc: "Char-grilled patty topped with caramelized onions, pickles, and spiced sauce.",
      img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=240&q=80"
    },
    {
      name: "Burger Cali",
      price: "$ 8.00 USD",
      desc: "Fresh sliced avocado, vine tomatoes, melted cheese, and soft toasted bun.",
      img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=240&q=80"
    },
    {
      name: "Burger Bacon Buddy",
      price: "$ 9.99 USD",
      desc: "Savory smoked beef bacon, extra cheese, tangy glaze, and sesame bun.",
      img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=240&q=80"
    },
    {
      name: "Burger Spicy",
      price: "$ 9.20 USD",
      desc: "Fiery pepper kick, crunchy onion rings, and seared beef on a warm bun.",
      img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=240&q=80"
    },
    {
      name: "Burger Classic",
      price: "$ 8.00 USD",
      desc: "Traditional grilled burger with crisp greens, pickles, cheese, and sauce.",
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=240&q=80"
    }
  ],
  sides: [
    {
      name: "Golden Fries",
      price: "$ 4.20 USD",
      desc: "Crisp seasoned potato fries cooked to a golden finish.",
      img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=240&q=80"
    },
    {
      name: "Crispy Onion Rings",
      price: "$ 4.90 USD",
      desc: "Lightly breaded onion rings served hot with dipping sauce.",
      img: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=240&q=80"
    }
  ],
  drinks: [
    {
      name: "Citrus Cooler",
      price: "$ 3.50 USD",
      desc: "Chilled lemon and herb drink served over ice.",
      img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=240&q=80"
    },
    {
      name: "Sparkling Soda",
      price: "$ 2.80 USD",
      desc: "Refreshing cold carbonated drink to pair with your meal.",
      img: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=240&q=80"
    }
  ]
};

const menuCardsGrid = document.getElementById("menuCardsGrid");
const catButtons = document.querySelectorAll(".cat-btn");
const fullMenuBtn = document.getElementById("fullMenuBtn");
const cartCount = document.getElementById("cartCount");
const toastMsg = document.getElementById("toastMsg");

let activeCat = "burgers";
let showFullMenu = false;
let cartTotal = 0;
let toastTimer;

function notify(text) {
  toastMsg.textContent = text;
  toastMsg.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMsg.classList.remove("visible");
  }, 2000);
}

function renderCatalog() {
  const list = showFullMenu ? Object.values(catalog).flat() : catalog[activeCat];
  menuCardsGrid.innerHTML = list.map((item) => `
    <div class="menu-item-card">
      <img src="${item.img}" alt="${item.name}">
      <div class="menu-item-body">
        <div class="menu-item-head">
          <h4>${item.name}</h4>
          <span class="item-price">${item.price}</span>
        </div>
        <p>${item.desc}</p>
        <div class="menu-item-controls">
          <input type="number" min="1" value="1" aria-label="Quantity">
          <button type="button" class="add-btn" data-item="${item.name}">Add to cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    showFullMenu = false;
    fullMenuBtn.textContent = "See Full Menu";
    activeCat = btn.dataset.cat;

    catButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    renderCatalog();
  });
});

fullMenuBtn.addEventListener("click", () => {
  showFullMenu = !showFullMenu;
  fullMenuBtn.textContent = showFullMenu ? "Show Selected Category" : "See Full Menu";
  renderCatalog();
});

menuCardsGrid.addEventListener("click", (event) => {
  if (!event.target.classList.contains("add-btn")) return;

  const card = event.target.closest(".menu-item-card");
  const qtyInput = card.querySelector("input[type='number']");
  const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
  const name = event.target.dataset.item;

  cartTotal += qty;
  cartCount.textContent = cartTotal;
  notify(`${qty} × ${name} added to cart`);
});

renderCatalog();