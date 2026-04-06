-- scripts/init-db.sql
-- This runs on first PostgreSQL container start

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";   -- For fast text search

-- Set timezone
SET timezone = 'UTC';
