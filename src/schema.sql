CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  sku TEXT NOT NULL UNIQUE,
  price REAL NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  category TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

INSERT INTO products (name, sku, price, stock, category) VALUES
  ('Rice 25kg', 'RICE-25', 18500, 40, 'Food'),
  ('Cooking Oil 5L', 'OIL-5L', 9500, 25, 'Food'),
  ('Notebook A4', 'NOTE-A4', 1500, 100, 'Stationery')
ON CONFLICT(sku) DO NOTHING;
