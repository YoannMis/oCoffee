DROP TABLE IF EXISTS coffees_have_countries;
DROP TABLE IF EXISTS coffees;
DROP TABLE IF EXISTS coffee_attributes;
DROP TABLE IF EXISTS countries;

CREATE TABLE IF NOT EXISTS countries (
  country_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS coffee_attributes (
  attributes_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  coffee_intensity VARCHAR(50),
  coffee_tasting_notes VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS coffees (
  coffee_ref INT NOT NULL PRIMARY KEY,
  coffee_name VARCHAR(128) NOT NULL,
  description TEXT,
  image VARCHAR(128),
  price DECIMAL(4,2),
  availability BOOLEAN DEFAULT FALSE,
  attributes_id INT REFERENCES coffee_attributes(attributes_id)
);

CREATE TABLE IF NOT EXISTS coffees_have_countries (
  coffee_ref INT REFERENCES coffees(coffee_ref),
  country_id INT REFERENCES countries(country_id),
  PRIMARY KEY (coffee_ref, country_id)
);

INSERT INTO countries (name) VALUES
('Italie'),
('Colombie'),
('Éthiopie'),
('Brésil'),
('Guatemala'),
('Kenya'),
('Indonésie'),
('Costa Rica'),
('Vietnam'),
('Tanzanie'),
('Jamaïque'),
('Rwanda'),
('Panama'),
('Pérou'),
('Hawaï'),
('Nicaragua');

INSERT INTO coffee_attributes (coffee_intensity, coffee_tasting_notes) VALUES
('Corsé', NULL),
('Corsé', 'Acide'),
('Corsé', 'Épicé'),
('Corsé', 'Fruité'),
('Corsé', 'Chocolaté'),
('Doux', NULL),
('Doux', 'Acide'),
('Doux', 'Épicé'),
('Doux', 'Fruité'),
('Doux', 'Chocolaté'),
(NULL, 'Acide'),
(NULL, 'Épicé'),
(NULL, 'Fruité'),
(NULL, 'Chocolaté');

INSERT INTO coffees (coffee_ref, coffee_name, description, image, price, availability, attributes_id) VALUES
(100955890, 'Espresso', 'Café fort et concentré préparé en faisant passer de l''eau chaude à travers du café finement moulu.', '100955890.png', 20.99, TRUE, 3),
(100955894, 'Columbian', 'Café moyennement corsé avec une acidité vive et une saveur riche.', '100955894.png', 18.75, TRUE, 11),
(105589090, 'Ethiopian Yirgacheffe', 'Réputé pour son arôme floral, son acidité vive et ses notes de saveur citronnée.', '105589090.png', 22.50, TRUE, 9),
(134009550, 'Brazilian Santos', 'Café doux et lisse avec un profil de saveur de noisette.', '134009550.png', 17.80, TRUE, 6),
(256505890, 'Guatemalan Antigua', 'Café corsé avec des nuances chocolatées et une pointe d''épice.', '256505890.png', 21.25, TRUE, 1),
(295432730, 'Kenyan AA', 'Café complexe connu pour son acidité rappelant le vin et ses saveurs fruitées.', '295432730.png', 23.70, TRUE, 7),
(302932754, 'Sumatra Mandheling', 'Café profond et terreux avec un corps lourd et une faible acidité.', '302932754.png', 19.95, TRUE, 1),
(327302954, 'Costa Rican Tarrazu', 'Café vif et net avec une finition propre et une acidité vive.', '327302954.png', 24.50, TRUE, 11),
(549549090, 'Vietnamese Robusta', 'Café audacieux et fort avec une saveur robuste distinctive.', '549549090.png', 16.75, TRUE, 12),
(582954954, 'Tanzanian Peaberry', 'Acidité vive avec un profil de saveur rappelant le vin et un corps moyen.', '582954954.png', 26.80, TRUE, 4),
(589100954, 'Jamaican Blue Mountain', 'Reconnu pour sa saveur douce, son acidité vive et son absence d''amertume.', '589100954.png', 39.25, TRUE, 6),
(650753915, 'Rwandan Bourbon', 'Café avec des notes florales prononcées, une acidité vive et un corps moyen.', '650753915.png', 21.90, TRUE, 13),
(795501340, 'Panamanian Geisha', 'Café rare aux arômes floraux complexes, une acidité brillante et un profil de saveur distinctif.', '795501340.png', 42.00, TRUE, 13),
(954589100, 'Peruvian Arabica', 'Café équilibré avec des notes de chocolat, une acidité modérée et un corps velouté.', '954589100.png', 19.40, FALSE, 5),
(958090105, 'Hawaiian Kona', 'Café rare au goût riche, une acidité douce et des nuances subtiles.', '958090105.png', 55.75, FALSE, 6),
(691550753, 'Nicaraguan Maragogipe', 'Café avec des notes de fruits, une acidité vive et un corps plein.', '691550753.png', 28.60, FALSE, 4);

INSERT INTO coffees_have_countries (coffee_ref, country_id) VALUES
(100955890, (SELECT country_id FROM countries WHERE name = 'Italie')),
(100955894, (SELECT country_id FROM countries WHERE name = 'Colombie')),
(105589090, (SELECT country_id FROM countries WHERE name = 'Éthiopie')),
(134009550, (SELECT country_id FROM countries WHERE name = 'Brésil')),
(256505890, (SELECT country_id FROM countries WHERE name = 'Guatemala')),
(295432730, (SELECT country_id FROM countries WHERE name = 'Kenya')),
(302932754, (SELECT country_id FROM countries WHERE name = 'Indonésie')),
(327302954, (SELECT country_id FROM countries WHERE name = 'Costa Rica')),
(549549090, (SELECT country_id FROM countries WHERE name = 'Vietnam')),
(582954954, (SELECT country_id FROM countries WHERE name = 'Tanzanie')),
(589100954, (SELECT country_id FROM countries WHERE name = 'Jamaïque')),
(650753915, (SELECT country_id FROM countries WHERE name = 'Rwanda')),
(795501340, (SELECT country_id FROM countries WHERE name = 'Panama')),
(954589100, (SELECT country_id FROM countries WHERE name = 'Pérou')),
(958090105, (SELECT country_id FROM countries WHERE name = 'Hawaï')),
(691550753, (SELECT country_id FROM countries WHERE name = 'Nicaragua'));
