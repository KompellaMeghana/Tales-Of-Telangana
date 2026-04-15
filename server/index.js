const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API: Places
app.get('/api/places', async (req, res) => {
  try {
    const { district_id, category_id, limit = 20 } = req.query;
    let query = `
      SELECT p.*, d.name AS district_name, c.name AS category_name 
      FROM places p
      JOIN districts d ON p.district_id = d.id
      JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;
    const params = [];
    let paramIndex = 1;

    if (district_id) {
      query += ` AND p.district_id = $${paramIndex++}`;
      params.push(district_id);
    }
    if (category_id) {
      query += ` AND p.category_id = $${paramIndex++}`;
      params.push(category_id);
    }
    
    query += ` LIMIT $${paramIndex}`;
    params.push(limit);

    const { rows } = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching places:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Helper for Itinerary Scoring
function score(place, interests, distance) {
  const ratingScore = (place.rating || 4.0) * 0.5;
  const interestScore = (interests.includes(place.category_name) ? 1 : 0) * 0.3;
  const distScore = (1 / (distance + 1)) * 0.2;
  return ratingScore + interestScore + distScore;
}

// API: Itinerary Planner
app.post('/api/itinerary', async (req, res) => {
  try {
    const { district_id, days = 2, interests = [], budget = 'medium' } = req.body;
    
    let query = `
      SELECT p.*, d.name AS district_name, c.name AS category_name 
      FROM places p
      JOIN districts d ON p.district_id = d.id
      JOIN categories c ON p.category_id = c.id
    `;
    const params = [];
    if (district_id) {
        query += ` WHERE p.district_id = $1`;
        params.push(district_id);
    }

    const { rows: places } = await db.query(query, params);

    // AI Logic Scoring
    // Simplified distance calculation: Just assuming distance from a central point or randomizing for now since no current location provided.
    places.forEach((p, index) => {
      // Mock distance for scoring (normally calculate haversine distance to start point)
      const mockDistance = Math.random() * 10; 
      p.score = score(p, interests, mockDistance);
    });

    places.sort((a, b) => b.score - a.score);

    const itinerary = [];
    let placeIndex = 0;
    const timeSlots = ['Morning', 'Afternoon', 'Evening'];

    for (let day = 1; day <= days; day++) {
      const dayPlan = { day, places: [] };
      for (const time of timeSlots) {
        if (placeIndex < places.length) {
          dayPlan.places.push({
            name: places[placeIndex].name,
            time: time,
            meta: places[placeIndex] // Full detail inclusion for UI
          });
          placeIndex++;
        }
      }
      itinerary.push(dayPlan);
    }

    res.json({ days: itinerary });

  } catch (error) {
    console.error('Error generating itinerary:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// API: Events
app.get('/api/events', async (req, res) => {
  try {
    const { district_id } = req.query;
    let query = 'SELECT * FROM events';
    const params = [];
    if (district_id) {
       query += ' WHERE district_id = $1';
       params.push(district_id);
    }
    const { rows } = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// API: Hotels
app.get('/api/hotels', async (req, res) => {
  try {
    const { district_id } = req.query;
    let query = 'SELECT * FROM hotels';
    const params = [];
    if (district_id) {
       query += ' WHERE district_id = $1';
       params.push(district_id);
    }
    const { rows } = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching hotels:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// API: Restaurants
app.get('/api/restaurants', async (req, res) => {
  // Mock response for restaurants since we don't have a restaurants table defined
  res.json([
    { name: 'Paradise Biryani', cuisine: 'Hyderabadi', rating: 4.5, distance_km: 1.2 },
    { name: 'Minerva Grand', cuisine: 'South Indian', rating: 4.2, distance_km: 2.5 }
  ]);
});

app.listen(port, () => {
  console.log(\`Server is running on port \${port}\`);
});
