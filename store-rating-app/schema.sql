-- =========================================================
-- Store Rating Platform – Database Schema
-- Run this in your MySQL client before starting the server
-- =========================================================

CREATE DATABASE IF NOT EXISTS store_rating_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE store_rating_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(60)  NOT NULL,
  email       VARCHAR(100) NOT NULL,
  password    VARCHAR(255) NOT NULL,
  address     VARCHAR(400) NOT NULL,
  role        ENUM('admin', 'user', 'store_owner') NOT NULL DEFAULT 'user',
  createdAt   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

-- Stores table
CREATE TABLE IF NOT EXISTS stores (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(60)  NOT NULL,
  email       VARCHAR(100) NOT NULL,
  address     VARCHAR(400) NOT NULL,
  owner_id    INT UNSIGNED NULL,
  createdAt   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_stores_email (email),
  CONSTRAINT fk_stores_owner FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Ratings table (one rating per user per store)
CREATE TABLE IF NOT EXISTS ratings (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id     INT UNSIGNED NOT NULL,
  store_id    INT UNSIGNED NOT NULL,
  score       TINYINT      NOT NULL CHECK (score BETWEEN 1 AND 5),
  createdAt   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_one_rating_per_user_store (user_id, store_id),
  CONSTRAINT fk_ratings_user  FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE,
  CONSTRAINT fk_ratings_store FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Seed: Default Admin Account ──────────────────────────
-- Password: Admin@123 (bcrypt hash below — change in production!)
INSERT IGNORE INTO users (name, email, password, address, role) VALUES (
  'Platform System Administrator',
  'admin@ratestore.com',
  '$2a$12$KIXuRWwGwmZzDL5VPt/M4.5P3sTJUkMp3aRnMlPbFb8nObLxaFcAO',
  'Roxiler Systems Pvt Ltd, Pune, Maharashtra',
  'admin'
);
