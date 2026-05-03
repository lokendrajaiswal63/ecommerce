// Flipkart-style Realism Generator

const ELECTRONICS_DB = {
    phones: [
        { model: "Apple iPhone 15 (Black, 128 GB)", price: 66999, original: 79900, img: "iphone" },
        { model: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB)", price: 129999, original: 134999, img: "samsung galaxy" },
        { model: "Motorola g34 5G (Ocean Green, 128 GB)", price: 10999, original: 14999, img: "smartphone" },
        { model: "POCO M6 Pro 5G (Power Black, 128 GB)", price: 9999, original: 15999, img: "android phone" },
        { model: "Realme 12x 5G (Twilight Purple, 128 GB)", price: 11999, original: 17999, img: "smartphone" },
        { model: "Redmi 13C (Stardust Black, 128 GB)", price: 7699, original: 13999, img: "smartphone" },
        { model: "Nothing Phone (2a) 5G (Black, 128 GB)", price: 23999, original: 29999, img: "smartphone" },
        { model: "Vivo T3x 5G (Crimson Bliss, 128 GB)", price: 13499, original: 17499, img: "smartphone" }
    ],
    laptops: [
        { model: "Apple MacBook Air M2 (Midnight, 8GB RAM, 256GB SSD)", price: 94990, original: 114900, img: "macbook" },
        { model: "ASUS Vivobook 15 Core i5 12th Gen (Blue, 8GB/512GB)", price: 39990, original: 59990, img: "laptop" },
        { model: "HP Pavilion Ryzen 5 Hexa Core (Silver, 16GB/512GB)", price: 48990, original: 64990, img: "hp laptop" },
        { model: "Acer Aspire 7 Core i5 12th Gen (Black, 16GB/512GB)", price: 49990, original: 78999, img: "gaming laptop" }
    ],
    audio: [
        { model: "boAt Airdopes 161 with ASAP Charge", price: 999, original: 2490, img: "earbuds" },
        { model: "Sony WH-CH520 Wireless Headphones", price: 3990, original: 5990, img: "headphones" },
        { model: "OnePlus Bullets Wireless Z2", price: 1799, original: 2299, img: "earphones" },
        { model: "JBL Flip 6 Wireless Speaker", price: 8999, original: 13999, img: "speaker" }
    ]
};

const FASHION_DB = {
    men: [
        { title: "Men Regular Fit Solid Spread Collar Shirt", brand: "Allen Solly", price: 899, original: 1999, img: "men shirt" },
        { title: "Men Slim Fit Blue Jeans", brand: "Levi's", price: 1899, original: 3599, img: "jeans" },
        { title: "Men Printed Round Neck T-Shirt", brand: "Puma", price: 649, original: 1299, img: "tshirt men" },
        { title: "Running Shoes For Men", brand: "Adidas", price: 2499, original: 4999, img: "running shoes" }
    ],
    women: [
        { title: "Women Floral Print Maxi Dress", brand: "Tokyo Talkies", price: 799, original: 2499, img: "dress" },
        { title: "Women Skinny Fit High Rise Jeans", brand: "Roadster", price: 999, original: 2199, img: "women jeans" },
        { title: "Women Solid Kurta with Palazzos", brand: "Libas", price: 1299, original: 3499, img: "kurta" },
        { title: "Women Handheld Bag", brand: "Lavie", price: 1499, original: 4599, img: "handbag" }
    ]
};

const GROCERY_DB = [
    { title: "Fortune Sun Lite Refined Sunflower Oil (1L)", price: 145, original: 175, img: "oil" },
    { title: "Tata Salt Vacuum Evaporated (1kg)", price: 28, original: 32, img: "salt" },
    { title: "India Gate Basmati Rice (Classic, 5kg)", price: 849, original: 1055, img: "rice" },
    { title: "Aashirvaad Shudh Chakki Atta (10kg)", price: 435, original: 510, img: "flour" },
    { title: "Amul Butter Pasteurized (500g)", price: 275, original: 285, img: "butter" },
    { title: "Nescafe Classic Instant Coffee (190g)", price: 540, original: 620, img: "coffee" },
    { title: "Surf Excel Easy Wash Detergent Powder (3kg)", price: 349, original: 430, img: "detergent" },
    { title: "Bournvita Health Drink (750g)", price: 310, original: 345, img: "chocolate" },
    { title: "Maggi 2-Minute Masala Noodles (560g)", price: 98, original: 106, img: "noodles" },
    { title: "Himalaya Purifying Neem Face Wash (200ml)", price: 225, original: 290, img: "facewash" }
];

const LIFESTYLE_DB = [
    { title: "Milton Thermosteel Flip Lid Flask (1L)", price: 829, original: 1199, img: "flask" },
    { title: "Prestige Iris 750W Mixer Grinder", price: 2999, original: 6095, img: "mixer" },
    { title: "Pigeon by Stovekraft Pressure Cooker (3L)", price: 899, original: 1995, img: "cooker" },
    { title: "Bombay Dyeing Cotton Double Bedsheet", price: 899, original: 2199, img: "bedsheet" },
    { title: "VIP Cabin Luggage Suitcase (55cm)", price: 3499, original: 8700, img: "suitcase" },
    { title: "Yonex GR 303 Badminton Racquet", price: 599, original: 890, img: "racquet" },
    { title: "Classmate Pulse 6 Subject Notebook", price: 160, original: 180, img: "notebook" },
    { title: "Cello Pinpoint Ball Pen (Pack of 10)", price: 90, original: 100, img: "pens" }
];

// Curated Unsplash IDs for specific product lookalikes
const FLIPKART_IMAGE_MAP: Record<string, string> = {
    // Electronics
    "iphone": "photo-1510557880182-3d4d3cba35a5",
    "samsung galaxy": "photo-1610945265078-d86fbc1b9467",
    "smartphone": "photo-1598327105666-5b89351aff5b",
    "android phone": "photo-1598327105666-5b89351aff5b",
    "macbook": "photo-1517336714731-489689fd1ca4",
    "laptop": "photo-1496181133206-80ce9b88a853",
    "hp laptop": "photo-1588872657578-838c35041d72", // generic laptop
    "gaming laptop": "photo-1603302576837-37561b2e2302",
    "earbuds": "photo-1606220588913-b3aacb4d2f46", // airpods style
    "headphones": "photo-1505740420928-5e560c06d30e", // iconic red
    "earphones": "photo-1590658268037-6bf12165a8df",
    "speaker": "photo-1608043152269-423dbba4e7e1",

    // Fashion
    "men shirt": "photo-1602810318383-e386cc2a3ccf", // shirt on hanger
    "jeans": "photo-1542272454315-4c01d7abdf4a",
    "tshirt men": "photo-1521572163474-6864f9cf17ab", // simple tshirt
    "running shoes": "photo-1542291026-7eec264c27ff", // red nike
    "dress": "photo-1595777457583-95e059d581b8",
    "women jeans": "photo-1541099649105-f69ad21f3246",
    "kurta": "photo-1583391733958-c7564d3d445c", // ethnic vibe
    "handbag": "photo-1584917865442-de89df76afd3",
    "shirt": "photo-1596755094514-f87e34085b2c",
    "tshirt": "photo-1521572163474-6864f9cf17ab",
    "shoes": "photo-1542291026-7eec264c27ff",
    "ethnic": "photo-1610030469983-98e55041d93a",

    // Groceries (harder, using generic close matches)
    "oil": "photo-1474979266404-7cadd259d366",
    "salt": "photo-1626079457528-682054c46495", // salt texture
    "rice": "photo-1586201375761-83865001e31c",
    "flour": "photo-1627485937980-221c88ac04f9",
    "butter": "photo-1589985270826-4b7bb135bc9d",
    "coffee": "photo-1559056199-641a0ac8b55e",
    "detergent": "photo-1563453392212-326f5e854473", // laundry
    "chocolate": "photo-1549007994-cb92caebd54b",
    "noodles": "photo-1612929633738-8fe44f7ec841",
    "facewash": "photo-1556217256-dcd7b95430a6", // cosmetic bottle

    // Lifestyle
    "flask": "photo-1602143407151-011141959309",
    "mixer": "photo-1570222094114-2819cd9fb8e2", // kitchen appliance
    "cooker": "photo-1584269600464-3704b6c22343", // pot
    "bedsheet": "photo-1522771753035-1a5b65195497",
    "suitcase": "photo-1565514020176-8c2273616886",
    "racquet": "photo-1626224583764-847890e0e966",
    "notebook": "photo-1544816155-12df9643f363",
    "pens": "photo-1585336261022-680e295ce3fe"
};

export const PRODUCTS_SEED = Array.from({ length: 400 }).map((_, i) => {
    const categoryIndex = Math.floor(i / 100);
    const itemIndex = i % 100;
    const categories = ['electronics', 'fashion', 'groceries', 'lifestyle'];
    const category = categories[categoryIndex];

    let title = '';
    let price = 0;
    let originalPrice = 0;
    let image = '';
    let description = '';
    let deliveryETA = '2 Days';
    let rating = 4.2 + (i % 8) / 10;
    let imgKey = '';

    if (category === 'electronics') {
        const type = itemIndex % 3; // 0: phone, 1: laptop, 2: audio
        let item;
        if (type === 0) item = ELECTRONICS_DB.phones[itemIndex % ELECTRONICS_DB.phones.length];
        else if (type === 1) item = ELECTRONICS_DB.laptops[itemIndex % ELECTRONICS_DB.laptops.length];
        else item = ELECTRONICS_DB.audio[itemIndex % ELECTRONICS_DB.audio.length];

        title = item.model;
        if (itemIndex > 20) title += ` - Ver.${itemIndex}`; // Add variety
        price = item.price;
        originalPrice = item.original;
        imgKey = item.img;

        description = `Experience the new ${title}. High performance, amazing battery life, and premium finish. Best in class features.`;

    } else if (category === 'fashion') {
        const type = itemIndex % 2; // 0: men, 1: women
        let item;
        if (type === 0) item = FASHION_DB.men[itemIndex % FASHION_DB.men.length];
        else item = FASHION_DB.women[itemIndex % FASHION_DB.women.length];

        title = `${item.brand} ${item.title}`;
        price = item.price;
        originalPrice = item.original;
        imgKey = item.img;

        description = `Stay stylish with this ${item.title}. Made with premium fabric for maximum comfort and style.`;

    } else if (category === 'groceries') {
        const item = GROCERY_DB[itemIndex % GROCERY_DB.length];
        title = item.title;
        price = item.price;
        originalPrice = item.original;
        imgKey = item.img;
        description = `Fresh and authentic ${title}. Guaranteed quality and best price.`;
        deliveryETA = 'Tomorrow';

    } else { // Lifestyle
        const item = LIFESTYLE_DB[itemIndex % LIFESTYLE_DB.length];
        title = item.title;
        price = item.price;
        originalPrice = item.original;
        imgKey = item.img;
        description = `Enhance your lifestyle with ${title}. Durable, stylish, and essential for your home.`;
    }

    // Resolve Image
    if (FLIPKART_IMAGE_MAP[imgKey]) {
        // Use curated high quality listing
        image = `https://images.unsplash.com/${FLIPKART_IMAGE_MAP[imgKey]}?auto=format&fit=crop&q=80&w=600`;
    } else {
        // Fallback to keyword search
        image = `https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600&random=${i}`;
    }

    return {
        id: `${category[0]}${itemIndex + 1}`,
        title,
        category,
        description,
        price,
        originalPrice,
        rating: Math.min(5, Math.max(3.5, rating)),
        reviewsCount: 100 + (i * 2),
        image: image, // Main image for cards
        images: [image],
        seller: { id: `s${i % 10}`, name: "Flipkart Assured Seller", rating: 4.8 },
        deliveryETA,
        stock: 'In Stock',
        returnPolicyDays: category === 'groceries' ? 0 : 7,
        verifiedReviewsPercent: 88 + (i % 10)
    };
});
