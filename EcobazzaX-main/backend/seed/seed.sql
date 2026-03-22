-- Seed data for EcoBazarX

INSERT INTO users (name, email, password_hash, role, carbon_budget, sustainability_streak, total_co2_saved, total_plastic_saved, eco_points, created_at, updated_at) VALUES
('Ava Green', 'ava@example.com', '$2b$10$examplehashplaceholder1111111111111111111111', 'user', 50.00, 2, 12.50, 30.00, 120, NOW(), NOW()),
('Liam Woods', 'liam@example.com', '$2b$10$examplehashplaceholder1111111111111111111111', 'user', 40.00, 1, 8.10, 22.00, 80, NOW(), NOW()),
('Maya Rivers', 'maya@example.com', '$2b$10$examplehashplaceholder1111111111111111111111', 'user', 60.00, 3, 18.70, 45.00, 160, NOW(), NOW()),
('Noah Fields', 'noah@example.com', '$2b$10$examplehashplaceholder1111111111111111111111', 'admin', 70.00, 4, 25.30, 60.00, 210, NOW(), NOW()),
('Ella Stone', 'ella@example.com', '$2b$10$examplehashplaceholder1111111111111111111111', 'user', 55.00, 2, 14.20, 32.00, 130, NOW(), NOW());

-- 20 sample products with realistic eco scores and emissions
INSERT INTO products (name, price, category, image, description, eco_score, carbon_emission, carbon_saved, plastic_saved, sustainable_alt_id, created_at, updated_at) VALUES
('Organic Cotton Tote Bag', 14.99, 'Fashion', NULL, 'Reusable organic cotton tote.', 'A', 0.9, 2.4, 18, NULL, NOW(), NOW()),
('Single-Use Plastic Cutlery Pack (50)', 6.49, 'Kitchen', NULL, 'High-impact disposable cutlery.', 'E', 7.4, 0, 0, 3, NOW(), NOW()),
('Reusable Bamboo Cutlery Set', 12.99, 'Kitchen', NULL, 'Low-impact reusable cutlery.', 'A', 1.1, 4.2, 50, NULL, NOW(), NOW()),
('Conventional Shampoo Bottle', 9.99, 'Personal Care', NULL, 'Plastic bottle shampoo.', 'D', 5.9, 0.4, 1, 5, NOW(), NOW()),
('Plastic-Free Shampoo Bar', 13.49, 'Personal Care', NULL, 'Low-waste shampoo bar.', 'A', 1.7, 3.1, 6, NULL, NOW(), NOW()),
('LED Bulb (Warm White)', 4.99, 'Home', NULL, 'Energy-efficient bulb.', 'A', 0.6, 6.8, 0, NULL, NOW(), NOW()),
('Fast-Fashion Polyester Tee', 11.99, 'Fashion', NULL, 'High-impact polyester tee.', 'E', 8.3, 0, 0, 8, NOW(), NOW()),
('Fair-Trade Organic Cotton Tee', 24.99, 'Fashion', NULL, 'Lower-impact cotton tee.', 'B', 2.7, 3.8, 2, NULL, NOW(), NOW()),
('Compostable Trash Bags (30)', 10.99, 'Home', NULL, 'Compostable waste bags.', 'B', 2.9, 1.2, 20, NULL, NOW(), NOW()),
('Disposable Paper Towels (6 rolls)', 8.49, 'Home', NULL, 'Single-use paper towels.', 'D', 5.2, 0.2, 0, 11, NOW(), NOW()),
('Reusable Bamboo Fiber Cloths (8)', 15.99, 'Home', NULL, 'Reusable cleaning cloths.', 'A', 1.6, 4.9, 1, NULL, NOW(), NOW()),
('Stainless Steel Water Bottle', 19.99, 'Kitchen', NULL, 'Durable reusable bottle.', 'A', 1.3, 5.4, 45, NULL, NOW(), NOW()),
('Glass Storage Jars (Set of 3)', 22.50, 'Kitchen', NULL, 'Reusable storage jars.', 'A', 1.5, 3.6, 10, NULL, NOW(), NOW()),
('Biodegradable Phone Case', 18.00, 'Accessories', NULL, 'Compostable phone case.', 'B', 2.1, 1.4, 0.5, NULL, NOW(), NOW()),
('Recycled Paper Notebook', 7.99, 'Office', NULL, 'Notebook from recycled paper.', 'A', 1.0, 2.0, 0, NULL, NOW(), NOW()),
('Solar-Powered Garden Lights (4-pack)', 29.99, 'Home', NULL, 'Solar garden lights.', 'A', 1.8, 6.0, 0, NULL, NOW(), NOW()),
('Reusable Produce Bags (Set of 5)', 9.99, 'Kitchen', NULL, 'Mesh produce bags.', 'A', 0.8, 2.7, 30, NULL, NOW(), NOW()),
('Bamboo Toothbrush (4-pack)', 11.49, 'Personal Care', NULL, 'Low-waste toothbrushes.', 'A', 0.7, 1.9, 4, NULL, NOW(), NOW()),
('Refillable Glass Soap Dispenser', 13.99, 'Home', NULL, 'Refillable dispenser.', 'B', 2.0, 1.6, 1, NULL, NOW(), NOW()),
('Upcycled Denim Backpack', 49.99, 'Fashion', NULL, 'Backpack from upcycled denim.', 'A', 2.5, 5.5, 3, NULL, NOW(), NOW());

