// src/data/products.js – static list of product objects aligned with user requested items and camera

const products = [
  {
    id: 1,
    name: 'iPhone SE',
    category: 'PREMIUM MOBILE',
    price: 429.00,
    imageUrl: '/media__1782807063700.png', // Red/white/black iPhone SE lineup
    description: 'Compact design with powerful A15 Bionic chip performance.',
    matchScore: 98,
    specs: ['4.7" Retina display', 'A15 Bionic', '5G support']
  },
  {
    id: 2,
    name: 'Samsung Galaxy A57 5G',
    category: 'PREMIUM MOBILE',
    price: 449.00,
    imageUrl: '/media__1782807097835.png', // Light blue Galaxy phone
    description: 'High refresh rate screen with multi-lens camera layout.',
    matchScore: 95,
    specs: ['120Hz Display', 'High resolution camera', 'Long battery life']
  },
  {
    id: 3,
    name: 'Google Pixel 7 Pro',
    category: 'PREMIUM MOBILE',
    price: 899.00,
    imageUrl: '/media__1782807156175.png', // White Google Pixel 7 Pro
    description: 'Google’s pro-grade triple camera system and Tensor G2 processor.',
    matchScore: 92,
    specs: ['Triple Camera', 'Tensor G2 chip', 'LTPO display']
  },
  {
    id: 4,
    name: 'Sony WH-1000XM5 Wireless Noise-Canceling Headphones',
    category: 'AUDIO INTELLIGENCE',
    price: 399.00,
    imageUrl: '/media__1782807225757.png', // Black Sony over-ear headphones
    description: 'Industry-leading noise cancellation with precise acoustic engineering.',
    matchScore: 96,
    specs: ['Industry-leading ANC', '40 hours battery', 'High-res audio']
  },
  {
    id: 5,
    name: 'Apple AirPods Max',
    category: 'AUDIO INTELLIGENCE',
    price: 549.00,
    imageUrl: '/media__1782807243507.png', // Sky blue Apple AirPods Max
    description: 'High-fidelity audio with spatial head tracking and custom knit canopy.',
    matchScore: 90,
    specs: ['Spatial Audio', 'Knit mesh canopy', 'Active Noise Cancelling']
  },
  {
    id: 6,
    name: 'Lumina X-10 Camera',
    category: 'PHOTOGRAPHY',
    price: 1200.00,
    imageUrl: '/media__1782808705698.png', // Lumina webcam bar
    description: 'Ultra-clear wide angle video conferencing bar loaded with smart autofocus engines.',
    matchScore: 87,
    specs: ['4K Wide Angle', 'AI Auto-framing', 'USB-C Connection']
  }
];

export default products;
