-- Districts
CREATE TABLE IF NOT EXISTS districts (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL
);

-- Categories
CREATE TABLE IF NOT EXISTS categories (
id SERIAL PRIMARY KEY,
name VARCHAR(50) NOT NULL
);

-- Places
CREATE TABLE IF NOT EXISTS places (
id SERIAL PRIMARY KEY,
name VARCHAR(150),
district_id INT REFERENCES districts(id),
category_id INT REFERENCES categories(id),
latitude FLOAT,
longitude FLOAT,
description TEXT,
timings VARCHAR(100),
entry_fee INT,
rating FLOAT DEFAULT 4.0
);

CREATE INDEX IF NOT EXISTS idx_places_district ON places(district_id);

-- Events
CREATE TABLE IF NOT EXISTS events (
id SERIAL PRIMARY KEY,
name VARCHAR(150),
district_id INT REFERENCES districts(id),
event_date DATE,
description TEXT
);

-- Hotels
CREATE TABLE IF NOT EXISTS hotels (
id SERIAL PRIMARY KEY,
name VARCHAR(150),
district_id INT REFERENCES districts(id),
price INT,
rating FLOAT,
location TEXT
);

-- Users
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100) UNIQUE,
preferences TEXT[]
);
