export interface Review {
    id: string;
    productId: string;
    name: string;
    rating: number; // 1-5
    title: string;
    comment: string;
    date: string;
    verified: boolean;
}

const FIRST_NAMES = [
    "Rahul", "Priya", "Sneha", "Arjun", "Ayesha", "Aman", "Rohan", "Kavya",
    "Mohammed", "Ananya", "Vikram", "Neha", "Ishaan", "Diya", "Aditya",
    "Sanya", "Kabir", "Zara", "Vihaan", "Mira", "John", "Sarah", "David", "Emily"
];

const LAST_NAMES = [
    "Sharma", "Patel", "Verma", "Singh", "Gupta", "Malhotra", "Khan",
    "Kumar", "Joshi", " मेहता", "Reddy", "Nair", "Iyer", "Das"
];

const POSITIVE_TITLES = [
    "Excellent product!", "Value for money", "Highly recommended", "Just wow",
    "Best in this price range", "Loved it", "Great quality", "Superb performance"
];

const NEUTRAL_TITLES = [
    "Good but could be better", "Decent product", "Average quality", "Okay for the price",
    "Not bad", "Met expectations"
];

const NEGATIVE_TITLES = [
    "Disappointed", "Poor quality", "Don't buy", "Waste of money",
    "Not as described", "Defective piece", "Horrible experience"
];

const COMMENTS_TEMPLATE = {
    5: [
        "Absolutely love this! The quality is top-notch and delivery was super fast.",
        "Best purchase I've made recently. worth every penny.",
        "Exceeded my expectations. Will definitely buy again.",
        "The packaging was great and the product feels very premium.",
        "Works perfectly as described. Very happy with the performance."
    ],
    4: [
        "Good product for the price. One star less for the delivery delay.",
        "Really good quality, but I wish it came in more colors.",
        "Satisfied with the purchase. Works well.",
        "Nice build quality. recommended.",
        "Almost perfect, just a minor issue with the size."
    ],
    3: [
        "It's okay. Not great, not terrible.",
        "Average product. Does the job but feels a bit cheap.",
        "Expected better quality for this price.",
        "Delivery was slow, but product is fine.",
        "Okay for daily use, but don't expect premium feel."
    ],
    2: [
        "Not satisfied. The material quality is below average.",
        "Stopped working after a week. Very disappointed.",
        "Looks different from the images.",
        "Packing was damaged upon arrival.",
        "Would not recommend."
    ],
    1: [
        "Terrible product. Totally waste of money.",
        "Received a defective item. Return process is also slow.",
        "Don't waste your money on this.",
        "Very poor quality. Broke on the first day.",
        "Worst experience ever."
    ]
};

function randomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomItem<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

export function generateReviews(productId: string, count: number = 15): Review[] {
    const reviews: Review[] = [];

    // Seed random based on productId? 
    // For simplicity, we just generate random data. 
    // In a real app, this might be consistent or fetched from DB.

    // Bias towards positive reviews for realism on varied products
    const weights = [1, 1, 2, 4, 6]; // 1 to 5 stars weights

    for (let i = 0; i < count; i++) {
        // Weighted random rating
        const totalWeight = weights.reduce((a, b) => a + b, 0);
        let randomWeight = Math.random() * totalWeight;
        let rating = 1;
        for (let w = 0; w < weights.length; w++) {
            randomWeight -= weights[w];
            if (randomWeight <= 0) {
                rating = w + 1;
                break;
            }
        }

        const name = `${randomItem(FIRST_NAMES)} ${randomItem(LAST_NAMES)}`;

        let title = "";
        let comment = "";

        if (rating >= 4) {
            title = randomItem(POSITIVE_TITLES);
        } else if (rating === 3) {
            title = randomItem(NEUTRAL_TITLES);
        } else {
            title = randomItem(NEGATIVE_TITLES);
        }

        comment = randomItem(COMMENTS_TEMPLATE[rating as keyof typeof COMMENTS_TEMPLATE]);

        // Random date within last 6 months
        const date = new Date();
        date.setDate(date.getDate() - randomInt(0, 180));

        const isVerified = Math.random() > 0.3; // 70% verified

        reviews.push({
            id: `rev-${productId}-${i}`,
            productId,
            name,
            rating,
            title,
            comment,
            date: date.toISOString(),
            verified: isVerified
        });
    }

    // Sort by date descending initially
    return reviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
