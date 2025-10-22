-- Create database (run this manually if needed)
-- CREATE DATABASE dialog_service;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name VARCHAR(100) NOT NULL,
    second_name VARCHAR(100) NOT NULL,
    birthdate DATE NOT NULL,
    biography TEXT,
    city VARCHAR(100),
    email VARCHAR(255) UNIQUE,
    password_hash VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_first_name ON users(first_name);
CREATE INDEX IF NOT EXISTS idx_users_second_name ON users(second_name);
CREATE INDEX IF NOT EXISTS idx_users_city ON users(city);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Create dialog_messages table
CREATE TABLE IF NOT EXISTS dialog_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    from_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    to_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_dialog_messages_from_user ON dialog_messages(from_user_id);
CREATE INDEX IF NOT EXISTS idx_dialog_messages_to_user ON dialog_messages(to_user_id);
CREATE INDEX IF NOT EXISTS idx_dialog_messages_created_at ON dialog_messages(created_at);
CREATE INDEX IF NOT EXISTS idx_dialog_messages_conversation ON dialog_messages(from_user_id, to_user_id, created_at);

-- Create composite index for dialog queries
CREATE INDEX IF NOT EXISTS idx_dialog_messages_conversation_reverse ON dialog_messages(to_user_id, from_user_id, created_at);

-- Insert sample users for testing
INSERT INTO users (id, first_name, second_name, birthdate, biography, city, email, password_hash) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'John', 'Doe', '1990-01-15', 'Software developer', 'Moscow', 'john.doe@example.com', '$2a$10$example_hash_1'),
('550e8400-e29b-41d4-a716-446655440002', 'Jane', 'Smith', '1985-05-20', 'Designer', 'St. Petersburg', 'jane.smith@example.com', '$2a$10$example_hash_2'),
('550e8400-e29b-41d4-a716-446655440003', 'Bob', 'Johnson', '1992-08-10', 'Product manager', 'Novosibirsk', 'bob.johnson@example.com', '$2a$10$example_hash_3')
ON CONFLICT (id) DO NOTHING;

-- Insert sample dialog messages for testing
INSERT INTO dialog_messages (from_user_id, to_user_id, text) VALUES
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002', 'Hello Jane! How are you?'),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'Hi John! I am doing great, thanks for asking.'),
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002', 'That is wonderful to hear!'),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', 'Hey John, can we discuss the project?'),
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440003', 'Sure Bob, what would you like to discuss?')
ON CONFLICT DO NOTHING;
