require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

const products = [
  {
    name: "Classic White T-Shirt",
    description: "Soft cotton tee, regular fit.",
    price: 499,
    image: "https://picsum.photos/seed/tshirt1/600/600",
    category: "Men",
    sizes: ["S","M","L","XL"],
    stock: 120
  },
  {
    name: "Vintage Denim Jacket",
    description: "Retro wash denim jacket.",
    price: 2499,
    image: "https://picsum.photos/seed/jacket1/600/600",
    category: "Men",
    sizes: ["M","L","XL"],
    stock: 40
  },
  {
    name: "Blue Slim Jeans",
    description: "Stretchable slim jeans.",
    price: 1199,
    image: "https://picsum.photos/seed/jeans1/600/600",
    category: "Men",
    sizes: ["30","32","34","36"],
    stock: 80
  },
  {
    name: "Floral Summer Dress",
    description: "Lightweight summer dress.",
    price: 1499,
    image: "https://picsum.photos/seed/dress1/600/600",
    category: "Women",
    sizes: ["S","M","L"],
    stock: 60
  },
  {
    name: "Black Hoodie",
    description: "Fleece-lined hoodie.",
    price: 1399,
    image: "https://picsum.photos/seed/hoodie1/600/600",
    category: "Unisex",
    sizes: ["S","M","L","XL"],
    stock: 100
  },
  {
    name: "Casual Chinos",
    description: "Comfortable chinos for everyday.",
    price: 899,
    image: "https://picsum.photos/seed/chinos1/600/600",
    category: "Men",
    sizes: ["30","32","34","36"],
    stock: 75
  },
  {
    name: "Striped Polo Shirt",
    description: "Breathable knit polo.",
    price: 699,
    image: "https://picsum.photos/seed/polo1/600/600",
    category: "Men",
    sizes: ["S","M","L"],
    stock: 90
  },
  {
    name: "Summer Shorts",
    description: "Quick-dry shorts.",
    price: 499,
    image: "https://picsum.photos/seed/shorts1/600/600",
    category: "Men",
    sizes: ["S","M","L"],
    stock: 110
  },
  {
    name: "Pleated Midi Skirt",
    description: "Flowy midi skirt.",
    price: 1099,
    image: "https://picsum.photos/seed/skirt1/600/600",
    category: "Women",
    sizes: ["S","M","L"],
    stock: 55
  },
  {
    name: "Athletic Running Shoes",
    description: "Lightweight running shoes.",
    price: 2999,
    image: "https://picsum.photos/seed/shoes1/600/600",
    category: "Unisex",
    sizes: ["7","8","9","10"],
    stock: 45
  },
  {
    name: "Kids Cartoon Tee",
    description: "Fun tee for kids.",
    price: 299,
    image: "https://picsum.photos/seed/kidst1/600/600",
    category: "Kids",
    sizes: ["2","4","6","8"],
    stock: 70
  },
  {
    name: "Leather Belt",
    description: "Genuine leather belt.",
    price: 599,
    image: "https://picsum.photos/seed/belt1/600/600",
    category: "Accessories",
    sizes: ["M","L"],
    stock: 200
  },
  {
    name: "Wool Scarf",
    description: "Warm winter scarf.",
    price: 799,
    image: "https://picsum.photos/seed/scarf1/600/600",
    category: "Accessories",
    sizes: ["One Size"],
    stock: 150
  },
  {
    name: "Striped Shirt Dress",
    description: "Casual shirt dress.",
    price: 1299,
    image: "https://picsum.photos/seed/dress2/600/600",
    category: "Women",
    sizes: ["S","M","L"],
    stock: 50
  },
  {
    name: "Bomber Jacket",
    description: "Lightweight bomber.",
    price: 2199,
    image: "https://picsum.photos/seed/jacket2/600/600",
    category: "Men",
    sizes: ["M","L","XL"],
    stock: 35
  },
  {
    name: "Denim Skirt",
    description: "Casual denim skirt.",
    price: 999,
    image: "https://picsum.photos/seed/skirt2/600/600",
    category: "Women",
    sizes: ["S","M","L"],
    stock: 60
  },
  {
    name: "Graphic Hoodie",
    description: "Printed graphic hoodie.",
    price: 1499,
    image: "https://picsum.photos/seed/hoodie2/600/600",
    category: "Unisex",
    sizes: ["S","M","L","XL"],
    stock: 85
  },
  {
    name: "Cargo Pants",
    description: "Functional cargo pants.",
    price: 1299,
    image: "https://picsum.photos/seed/cargo1/600/600",
    category: "Men",
    sizes: ["30","32","34","36"],
    stock: 70
  },
  {
    name: "Linen Shirt",
    description: "Breathable linen shirt.",
    price: 999,
    image: "https://picsum.photos/seed/shirt1/600/600",
    category: "Men",
    sizes: ["S","M","L"],
    stock: 60
  },
  {
    name: "Cozy Knit Sweater",
    description: "Warm knit sweater.",
    price: 1599,
    image: "https://picsum.photos/seed/sweater1/600/600",
    category: "Women",
    sizes: ["S","M","L"],
    stock: 45
  }
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeded products');
    process.exit();
  } catch (err) {
    console.error('Error while seeding', err);
    process.exit(1);
  }
};

importData();
