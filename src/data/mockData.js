// 🍱 Restaurant and Food Data
export const restaurants = [
  {
    id: 1,
    name: "Spice Express",
    cuisine: "Indian",
    rating: 4.5,
    deliveryTime: "30-40 min",
    image: "🏪"
  },
  {
    id: 2,
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.7,
    deliveryTime: "25-35 min",
    image: "🍕"
  },
  {
    id: 3,
    name: "Burger Hub",
    cuisine: "American",
    rating: 4.3,
    deliveryTime: "20-30 min",
    image: "🍔"
  },
  {
    id: 4,
    name: "Dragon Wok",
    cuisine: "Chinese",
    rating: 4.6,
    deliveryTime: "35-45 min",
    image: "🥡"
  },
  {
    id: 5,
    name: "Sushi Dreams",
    cuisine: "Japanese",
    rating: 4.8,
    deliveryTime: "40-50 min",
    image: "🍣"
  },
  {
    id: 6,
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.4,
    deliveryTime: "25-35 min",
    image: "🌮"
  }
];

// 🍱 Food Items with Prices
export const foodItems = [
  {
    id: 1,
    name: "Litti Chokha",
    price: 120,
    restaurant: "Spice Express",
    rating: 4.5,
    description: "Traditional Bihari dish"
  },
  {
    id: 2,
    name: "Dosa",
    price: 100,
    restaurant: "Spice Express",
    rating: 4.6,
    description: "Crispy South Indian crepe"
  },
  {
    id: 3,
    name: "Chole Bhature",
    price: 150,
    restaurant: "Spice Express",
    rating: 4.4,
    description: "Spiced chickpea curry with fried bread"
  },
  {
    id: 4,
    name: "Paneer Butter Masala",
    price: 250,
    restaurant: "Spice Express",
    rating: 4.7,
    description: "Creamy tomato-based curry with paneer"
  },
  {
    id: 5,
    name: "Biryani",
    price: 180,
    restaurant: "Spice Express",
    rating: 4.8,
    description: "Fragrant rice with spiced meat"
  },
  {
    id: 6,
    name: "Margherita Pizza",
    price: 250,
    restaurant: "Pizza Palace",
    rating: 4.5,
    description: "Classic cheese and tomato pizza"
  },
  {
    id: 7,
    name: "Pepperoni Pizza",
    price: 280,
    restaurant: "Pizza Palace",
    rating: 4.6,
    description: "Loaded with pepperoni and cheese"
  },
  {
    id: 8,
    name: "Classic Burger",
    price: 150,
    restaurant: "Burger Hub",
    rating: 4.4,
    description: "Juicy beef patty with fresh toppings"
  },
  {
    id: 9,
    name: "Chicken Burger",
    price: 140,
    restaurant: "Burger Hub",
    rating: 4.5,
    description: "Tender grilled chicken patty"
  },
  {
    id: 10,
    name: "Fried Rice",
    price: 160,
    restaurant: "Dragon Wok",
    rating: 4.7,
    description: "Egg fried rice with vegetables"
  }
];

// ❤️ Donation Campaigns
export const donationCampaigns = [
  {
    id: 1,
    title: "Feed the Homeless",
    description: "Helping underprivileged people with warm meals",
    goal: 500,
    raised: 320,
    location: "Downtown Area",
    image: "🏘️"
  },
  {
    id: 2,
    title: "School Meal Program",
    description: "Providing lunch to school children in need",
    goal: 1000,
    raised: 750,
    location: "Local Schools",
    image: "🏫"
  },
  {
    id: 3,
    title: "Senior Care Initiative",
    description: "Supporting elderly people with nutritious meals",
    goal: 600,
    raised: 450,
    location: "Care Homes",
    image: "👵"
  },
  {
    id: 4,
    title: "Disaster Relief",
    description: "Emergency food support for affected areas",
    goal: 2000,
    raised: 1500,
    location: "Multiple Locations",
    image: "🆘"
  }
];

// 🤝 Volunteer Data
export const volunteerRequests = [
  {
    id: 1,
    location: "City Center",
    date: "2024-05-10",
    volunteers_needed: 5,
    description: "Help distribute meals to homeless"
  },
  {
    id: 2,
    location: "School District",
    date: "2024-05-12",
    volunteers_needed: 10,
    description: "Assist with lunch distribution program"
  },
  {
    id: 3,
    location: "Senior Care Home",
    date: "2024-05-15",
    volunteers_needed: 3,
    description: "Help serve meals and socialize with seniors"
  }
];

// 📄 NGO/Food Requests
export const ngoRequests = [
  {
    id: 1,
    ngo_name: "Care for All",
    location: "Downtown Shelter",
    foodType: "Cooked Meals",
    quantity: "100 portions",
    urgency: "High",
    date: "2024-05-10"
  },
  {
    id: 2,
    ngo_name: "Hope Foundation",
    location: "Community Center",
    foodType: "Dry Rations",
    quantity: "50 kg",
    urgency: "Medium",
    date: "2024-05-12"
  },
  {
    id: 3,
    ngo_name: "Children's Foundation",
    location: "School",
    foodType: "Nutritious Meals",
    quantity: "150 portions",
    urgency: "High",
    date: "2024-05-11"
  }
];
