-- 테이블오더 서비스 - Initial Schema
-- PostgreSQL

-- Store (매장)
CREATE TABLE store (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    address VARCHAR(255),
    phone VARCHAR(20),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Admin (관리자)
CREATE TABLE admin (
    id VARCHAR(50) PRIMARY KEY,
    store_id VARCHAR(50) NOT NULL REFERENCES store(id) ON DELETE CASCADE,
    username VARCHAR(50) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('manager', 'staff')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE (store_id, username)
);

-- Table (테이블)
CREATE TABLE "table" (
    id VARCHAR(50) PRIMARY KEY,
    store_id VARCHAR(50) NOT NULL REFERENCES store(id) ON DELETE CASCADE,
    table_number INTEGER NOT NULL,
    table_password VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'occupied')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE (store_id, table_number)
);

-- TableSession (테이블 세션)
CREATE TABLE table_session (
    id VARCHAR(50) PRIMARY KEY,
    table_id VARCHAR(50) NOT NULL REFERENCES "table"(id) ON DELETE CASCADE,
    store_id VARCHAR(50) NOT NULL REFERENCES store(id) ON DELETE CASCADE,
    started_at TIMESTAMP NOT NULL DEFAULT NOW(),
    ended_at TIMESTAMP,
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed'))
);

-- Category (카테고리)
CREATE TABLE category (
    id VARCHAR(50) PRIMARY KEY,
    store_id VARCHAR(50) NOT NULL REFERENCES store(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Menu (메뉴)
CREATE TABLE menu (
    id VARCHAR(50) PRIMARY KEY,
    store_id VARCHAR(50) NOT NULL REFERENCES store(id) ON DELETE CASCADE,
    category_id VARCHAR(50) NOT NULL REFERENCES category(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    price INTEGER NOT NULL CHECK (price >= 0),
    description VARCHAR(500),
    image_url VARCHAR(500),
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Order (주문)
CREATE TABLE "order" (
    id VARCHAR(50) PRIMARY KEY,
    store_id VARCHAR(50) NOT NULL REFERENCES store(id) ON DELETE CASCADE,
    table_id VARCHAR(50) NOT NULL REFERENCES "table"(id) ON DELETE CASCADE,
    session_id VARCHAR(50) NOT NULL REFERENCES table_session(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'preparing', 'completed')),
    total_amount INTEGER NOT NULL CHECK (total_amount >= 0),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- OrderItem (주문 항목)
CREATE TABLE order_item (
    id VARCHAR(50) PRIMARY KEY,
    order_id VARCHAR(50) NOT NULL REFERENCES "order"(id) ON DELETE CASCADE,
    menu_id VARCHAR(50) REFERENCES menu(id) ON DELETE SET NULL,
    menu_name VARCHAR(100) NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price INTEGER NOT NULL CHECK (unit_price >= 0)
);

-- Indexes
CREATE INDEX idx_admin_store ON admin(store_id);
CREATE INDEX idx_table_store ON "table"(store_id);
CREATE INDEX idx_session_table ON table_session(table_id, status);
CREATE INDEX idx_session_store ON table_session(store_id);
CREATE INDEX idx_category_store ON category(store_id, display_order);
CREATE INDEX idx_menu_store_cat ON menu(store_id, category_id, display_order);
CREATE INDEX idx_order_store ON "order"(store_id, created_at DESC);
CREATE INDEX idx_order_table_session ON "order"(table_id, session_id);
CREATE INDEX idx_order_status ON "order"(store_id, status);
CREATE INDEX idx_orderitem_order ON order_item(order_id);

-- updated_at 자동 갱신 트리거
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_store_updated_at BEFORE UPDATE ON store FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_admin_updated_at BEFORE UPDATE ON admin FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_table_updated_at BEFORE UPDATE ON "table" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_menu_updated_at BEFORE UPDATE ON menu FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_order_updated_at BEFORE UPDATE ON "order" FOR EACH ROW EXECUTE FUNCTION update_updated_at();
