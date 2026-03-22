select * from users;

UPDATE users
SET role = 'admin'
WHERE email = 'your-email@gmail.com';

ALTER TABLE users
ADD COLUMN role ENUM('user','admin') DEFAULT 'user';

DESCRIBE users;

UPDATE users
SET role = 'admin'
WHERE email = 'poojya@gmail.com';

SELECT name,email,role FROM users;


DESCRIBE orders;

SHOW TABLES;


SELECT * FROM emission_factors;


USE ecobazzarx; -- change to your actual DB name if different

-- Table 1: orders
CREATE TABLE IF NOT EXISTS orders (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  user_id          INT NOT NULL,
  total_amount     DECIMAL(10, 2) NOT NULL,
  order_status     ENUM('Pending', 'Placed', 'Processing',
                        'Shipped', 'Delivered', 'Cancelled')
                   DEFAULT 'Pending',
  payment_status   ENUM('Pending', 'Paid', 'Failed', 'Refunded')
                   DEFAULT 'Pending',
  shipping_address TEXT,
  created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                   ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

-- Table 2: order_items
CREATE TABLE IF NOT EXISTS order_items (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  order_id    INT NOT NULL,
  product_id  INT NOT NULL,
  quantity    INT NOT NULL,
  price       DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id)   REFERENCES orders(id)
    ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE CASCADE
);

-- Table 3: payments
CREATE TABLE IF NOT EXISTS payments (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  order_id        INT NOT NULL,
  amount          DECIMAL(10, 2) NOT NULL,
  payment_method  ENUM('Credit Card', 'Debit Card', 'UPI',
                       'Net Banking', 'Wallet', 'COD'),
  payment_status  ENUM('Pending', 'Success', 'Failed', 'Refunded')
                  DEFAULT 'Pending',
  transaction_id  VARCHAR(100) UNIQUE,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id)
    ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_orders_user_id      ON orders(user_id);
CREATE INDEX idx_orders_status       ON orders(order_status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_payments_order_id   ON payments(order_id);

SHOW TABLES;