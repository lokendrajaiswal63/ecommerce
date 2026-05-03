
export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: 'Smartphone' },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt' },
  { id: 'groceries', name: 'Groceries', icon: 'Apple' },
  { id: 'lifestyle', name: 'Lifestyle', icon: 'Armchair' },
];

export const PRODUCTS = [
  {
    id: '1',
    title: 'Sony WH-1000XM5 Noise Canceling Headphones',
    price: 29999,
    originalPrice: 34990,
    rating: 4.8,
    reviewsCount: 1250,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000',
    stock: 'In Stock',
    deliveryETA: '2 Days',
    trustScore: 98,
    verifiedPercentage: 95,
    sellerRating: 4.9,
    returnPolicy: '30 Days',
    reviews: [
      { user: 'Rahul K.', rating: 5, comment: 'Best noise cancelling ever.', verified: true },
      { user: 'Anita S.', rating: 4, comment: 'Great sound but pricey.', verified: true },
    ],
    recommendedReason: 'Recommended because you searched for headphones + trending in your city'
  },
  {
    id: '2',
    title: 'Men\'s Classic Fit Cotton Shirt',
    price: 1499,
    originalPrice: 2499,
    rating: 4.5,
    reviewsCount: 340,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=1000',
    stock: 'Low Stock',
    deliveryETA: '4 Days',
    trustScore: 92,
    verifiedPercentage: 88,
    sellerRating: 4.7,
    returnPolicy: '15 Days',
    reviews: [
      { user: 'Vikram Singh', rating: 5, comment: 'Perfect fit.', verified: true },
    ],
    recommendedReason: 'Trending in Fashion'
  },
  {
    id: '3',
    title: 'Organic Green Tea (500g)',
    price: 450,
    originalPrice: 600,
    rating: 4.7,
    reviewsCount: 89,
    category: 'groceries',
    image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&q=80&w=1000',
    stock: 'In Stock',
    deliveryETA: '1 Day',
    trustScore: 99,
    verifiedPercentage: 99,
    sellerRating: 5.0,
    returnPolicy: 'Non-Returnable',
    reviews: [],
    recommendedReason: 'Best seller in Groceries'
  },
   {
    id: '4',
    title: 'Modern Minimalist Lamp',
    price: 3200,
    originalPrice: 4500,
    rating: 4.6,
    reviewsCount: 210,
    category: 'lifestyle',
    image: 'https://images.unsplash.com/photo-1507473888900-52e1adad54cd?auto=format&fit=crop&q=80&w=1000',
    stock: 'In Stock',
    deliveryETA: '3 Days',
    trustScore: 94,
    verifiedPercentage: 90,
    sellerRating: 4.8,
    returnPolicy: '7 Days',
    reviews: [],
    recommendedReason: 'Popular in Decor'
  }
];

export const REVIEWS_VERIFIED_STATS = {
  totalVerified: '12,450+',
  trustScore: 4.9
};
