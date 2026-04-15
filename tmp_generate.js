import fs from 'fs';

const districts = [
    "Adilabad", "Bhadradri Kothagudem", "Hanamkonda", "Hyderabad", "Jagtial", "Jangaon",
    "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam",
    "Komaram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak",
    "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal",
    "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Ranga Reddy", "Sangareddy",
    "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"
];

const categories = ["Temples", "Heritage", "Nature", "Food", "Festivals", "Market"];

const generatePlaces = () => {
    let places = [];
    let idCounter = 1;
    districts.forEach(district => {
        // Generate 3 places per district
        for (let i = 0; i < 3; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            places.push({
                id: \`p\${idCounter++}\`,
                name: \`\${category} of \${district} \${i + 1}\`,
                district: district,
                category: category,
                rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
                reviews: Math.floor(Math.random() * 5000),
                image: "https://images.unsplash.com/photo-1596423735880-5c6218174416?auto=format&fit=crop&q=80&w=800", // Generic temple/heritage placeholder
                description: \`A spectacular \${category.toLowerCase()} destination located in the heart of \${district}. It reflects the rich cultural heritage and natural beauty of Telangana.\`,
                coordinates: { lat: 17.3850 + (Math.random() * 2 - 1), lng: 78.4867 + (Math.random() * 2 - 1) },
                timings: "06:00 AM - 08:00 PM",
                entryFee: Math.floor(Math.random() * 100) > 50 ? "Free" : \`₹\${Math.floor(Math.random() * 5 + 1) * 20}\`,
                isPopular: Math.random() > 0.8
            });
        }
    });
    return places;
};

// Add a few hardcoded popular places to ensure realistic hero content
const customPlaces = [
    {
        id: 'p_charminar',
        name: 'Charminar',
        district: 'Hyderabad',
        category: 'Heritage',
        rating: '4.8',
        reviews: 45000,
        image: 'https://images.unsplash.com/photo-1623101968579-342b4b4ddcd5?auto=format&fit=crop&q=80&w=800',
        description: 'The iconic symbol of Hyderabad, built in 1591.',
        coordinates: { lat: 17.3616, lng: 78.4747 },
        timings: '09:30 AM - 05:30 PM',
        entryFee: '₹25',
        isPopular: true
    },
    {
        id: 'p_bhongir',
        name: 'Bhongir Fort',
        district: 'Yadadri Bhuvanagiri',
        category: 'Heritage',
        rating: '4.4',
        reviews: 2100,
        image: 'https://images.unsplash.com/photo-1652174360699-b1dcaed9fbac?auto=format&fit=crop&q=80&w=800',
        description: 'A massive fort built on a monolithic rock by the Western Chalukya ruler Tribhuvanamalla Vikramaditya VI.',
        coordinates: { lat: 17.5108, lng: 78.8911 },
        timings: '10:00 AM - 05:00 PM',
        entryFee: '₹10',
        isPopular: false
    },
    {
        id: 'p_ramappa',
        name: 'Ramappa Temple',
        district: 'Mulugu',
        category: 'Temples',
        rating: '4.9',
        reviews: 12000,
        image: 'https://images.unsplash.com/photo-1634522434685-1d48c950eb95?auto=format&fit=crop&q=80&w=800',
        description: 'A UNESCO World Heritage site known for its exquisite carvings and floating bricks.',
        coordinates: { lat: 18.2589, lng: 79.9431 },
        timings: '06:00 AM - 06:00 PM',
        entryFee: 'Free',
        isPopular: true
    }
];

const allPlaces = [...customPlaces, ...generatePlaces()];

const tsCode = \`// Types
export interface Place {
    id: string;
    name: string;
    district: string;
    category: string;
    rating: string;
    reviews: number;
    image: string;
    description: string;
    coordinates: { lat: number; lng: number };
    timings: string;
    entryFee: string;
    isPopular: boolean;
}

export const DISTRICTS = \${JSON.stringify(districts, null, 4)};

export const CATEGORIES = \${JSON.stringify(categories, null, 4)};

export const PLACES: Place[] = \${JSON.stringify(allPlaces, null, 4)};
\`;

fs.writeFileSync('C:/Users/KOMPELLA MEGHANA/OneDrive/Attachments/Desktop/ttsample/src/data.ts', tsCode);
console.log('Data successfully generated.');
