const db = require('./index');

const DISTRICTS = [
    "Adilabad", "Bhadradri Kothagudem", "Hanamkonda", "Hyderabad", "Jagtial", "Jangaon",
    "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam",
    "Komaram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak",
    "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal",
    "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Ranga Reddy", "Sangareddy",
    "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"
];

const CATEGORIES = ["Temples", "Heritage", "Nature", "Food", "Festivals", "Market"];

const hardcodedPlaces = [
    {
        name: 'Charminar',
        district: 'Hyderabad',
        category: 'Heritage',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1623101968579-342b4b4ddcd5?auto=format&fit=crop&q=80&w=800',
        description: 'The iconic symbol of Hyderabad, built in 1591. Explore the bustling streets and rich heritage around this monument.',
        latitude: 17.3616, longitude: 78.4747,
        timings: '09:30 AM - 05:30 PM',
        entryFee: 25,
    },
    {
        name: 'Golkonda Fort',
        district: 'Hyderabad',
        category: 'Heritage',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1623055406087-01306d860161?auto=format&fit=crop&q=80&w=800',
        description: 'An architectural marvel known for its acoustic effects and water supply system.',
        latitude: 17.3833, longitude: 78.4011,
        timings: '09:00 AM - 05:00 PM',
        entryFee: 25,
    },
    {
        name: 'Ramappa Temple',
        district: 'Mulugu',
        category: 'Temples',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1634522434685-1d48c950eb95?auto=format&fit=crop&q=80&w=800',
        description: 'A UNESCO World Heritage site known for its exquisite carvings and floating bricks.',
        latitude: 18.2589, longitude: 79.9431,
        timings: '06:00 AM - 06:00 PM',
        entryFee: 0,
    },
    {
        name: 'Bhongir Fort',
        district: 'Yadadri Bhuvanagiri',
        category: 'Heritage',
        rating: 4.4,
        image: 'https://images.unsplash.com/photo-1652174360699-b1dcaed9fbac?auto=format&fit=crop&q=80&w=800',
        description: 'A massive fort built on a monolithic rock by the Western Chalukya ruler.',
        latitude: 17.5108, longitude: 78.8911,
        timings: '10:00 AM - 05:00 PM',
        entryFee: 10,
    }
];

async function seed() {
    try {
        console.log('Seeding started...');

        // Clear existing data (dev only)
        await db.query('TRUNCATE places, categories, districts RESTART IDENTITY CASCADE');

        // Insert Districts
        const districtIds = {};
        for (const name of DISTRICTS) {
            const res = await db.query('INSERT INTO districts (name) VALUES ($1) RETURNING id', [name]);
            districtIds[name] = res.rows[0].id;
        }

        // Insert Categories
        const categoryIds = {};
        for (const name of CATEGORIES) {
            const res = await db.query('INSERT INTO categories (name) VALUES ($1) RETURNING id', [name]);
            categoryIds[name] = res.rows[0].id;
        }

        // Insert Hardcoded Places
        for (const p of hardcodedPlaces) {
            await db.query(
                `INSERT INTO places (name, district_id, category_id, latitude, longitude, description, timings, entry_fee, rating)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
                [p.name, districtIds[p.district], categoryIds[p.category], p.latitude, p.longitude, p.description, p.timings, p.entryFee, p.rating]
            );
        }

        // Generate more places automatically
        let idCounter = 1;
        for (const district of DISTRICTS) {
            for (let i = 0; i < 3; i++) {
                const category = CATEGORIES[(idCounter + i) % CATEGORIES.length];
                const rating = ((idCounter % 15) / 10 + 3.5).toFixed(1);
                const entryFee = (idCounter % 3 === 0) ? 0 : (((idCounter % 5) + 1) * 20);
                
                await db.query(
                    `INSERT INTO places (name, district_id, category_id, latitude, longitude, description, timings, entry_fee, rating)
                     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
                    [
                        category + " of " + district + " " + (i + 1),
                        districtIds[district],
                        categoryIds[category],
                        17.3850 + ((idCounter % 20) / 10 - 1),
                        78.4867 + ((idCounter % 30) / 15 - 1),
                        "A spectacular " + category.toLowerCase() + " destination located in the heart of " + district + ".",
                        "06:00 AM - 08:00 PM",
                        entryFee,
                        rating
                    ]
                );
                idCounter++;
            }
        }

        console.log('Seeding completed successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
}

seed();
