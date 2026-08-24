// ─── Deals Data ───────────────────────────────────────────────────────────────

export const dealsHero = {
  eyebrow: "Lahori Darbar Exclusive",
  title: "Big Flavour.",
  highlight: "Better Deals.",
  description:
    "Enjoy our handpicked meal deals, family combos and limited-time offers made for every kind of craving.",
  badge: "Up to 35% OFF",
  primaryButton: "Explore Deals",
  secondaryButton: "View Full Menu",
  image:
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1600&q=85",
};

export const featuredDeal = {
  id: "family-feast",
  badge: "BEST VALUE",
  title: "Lahori Family Feast",
  description:
    "Everything your family needs for a proper Lahori dinner. More food, more flavour and more savings.",
  oldPrice: 4999,
  price: 3499,
  discount: "30% OFF",
  serves: "Serves 4–5",
  image:
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",

  items: [
    "2 Chicken Biryani",
    "Chicken Karahi",
    "2 Garlic Naan",
    "Fresh Salad",
    "Raita",
    "2 Soft Drinks",
  ],
};

export const dealCategories = [
  {
    id: "all",
    label: "All Deals",
  },
  {
    id: "family",
    label: "Family",
  },
  {
    id: "couple",
    label: "Couple",
  },
  {
    id: "solo",
    label: "Solo",
  },
  {
    id: "lunch",
    label: "Lunch",
  },
];

export const deals = [
  {
    id: "lahori-combo",
    category: "family",
    badge: "POPULAR",
    title: "Lahori Combo",
    description:
      "A delicious combination of our most-loved Lahori classics.",
    oldPrice: 2499,
    price: 1799,
    discount: "28% OFF",
    rating: 4.9,
    reviews: 128,
    serves: "2–3 Persons",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
    items: ["Chicken Karahi", "2 Naan", "Fries", "2 Drinks"],
  },

  {
    id: "couple-feast",
    category: "couple",
    badge: "COUPLE DEAL",
    title: "Perfect Pair",
    description:
      "A romantic food combo made for two hungry hearts.",
    oldPrice: 1999,
    price: 1499,
    discount: "25% OFF",
    rating: 4.8,
    reviews: 96,
    serves: "2 Persons",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=85",
    items: ["Chicken Handi", "2 Naan", "Salad", "2 Drinks"],
  },

  {
    id: "solo-biryani",
    category: "solo",
    badge: "BEST SELLER",
    title: "Biryani Box",
    description:
      "The perfect single-person meal when you're craving something spicy.",
    oldPrice: 899,
    price: 699,
    discount: "22% OFF",
    rating: 4.9,
    reviews: 214,
    serves: "1 Person",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85",
    items: ["Chicken Biryani", "Raita", "Salad", "Soft Drink"],
  },

  {
    id: "lunch-special",
    category: "lunch",
    badge: "LUNCH SPECIAL",
    title: "Executive Lunch",
    description:
      "A satisfying lunch combo for your busy working day.",
    oldPrice: 1299,
    price: 999,
    discount: "23% OFF",
    rating: 4.7,
    reviews: 84,
    serves: "1 Person",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85",
    items: ["Chicken Curry", "Naan", "Rice", "Salad"],
  },

  {
    id: "burger-meal",
    category: "solo",
    badge: "HOT DEAL",
    title: "Lahori Burger Meal",
    description:
      "Crispy, juicy and loaded with flavour. Your ultimate burger fix.",
    oldPrice: 1199,
    price: 899,
    discount: "25% OFF",
    rating: 4.8,
    reviews: 173,
    serves: "1 Person",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    items: ["Beef Burger", "Fries", "Soft Drink"],
  },

  {
    id: "grand-feast",
    category: "family",
    badge: "FAMILY FAVOURITE",
    title: "Grand Lahori Feast",
    description:
      "A complete family spread packed with authentic Pakistani flavours.",
    oldPrice: 6499,
    price: 4499,
    discount: "31% OFF",
    rating: 5,
    reviews: 67,
    serves: "5–6 Persons",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",
    items: [
      "Chicken Karahi",
      "Chicken Biryani",
      "BBQ Platter",
      "Naan",
      "Salad",
      "Drinks",
    ],
  },
];

export const dealBenefits = [
  {
    number: "01",
    title: "Freshly Prepared",
    description:
      "Every deal is prepared fresh when you place your order.",
  },
  {
    number: "02",
    title: "Better Value",
    description:
      "More food and authentic flavour without paying full price.",
  },
  {
    number: "03",
    title: "Fast Delivery",
    description:
      "Hot and fresh meals delivered straight to your doorstep.",
  },
];

export const dealsCTA = {
  eyebrow: "Still Hungry?",
  title: "Your next favourite meal is waiting.",
  description:
    "Explore our full menu and discover authentic Lahori flavours beyond the deals.",
  button: "Explore Full Menu",
};