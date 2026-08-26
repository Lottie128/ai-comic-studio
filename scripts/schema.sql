CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  hashed_password TEXT,
  created_at DATETIME
);

CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  title TEXT,
  created_at DATETIME
);

CREATE TABLE episodes (
  id TEXT PRIMARY KEY,
  project_id TEXT,
  title TEXT,
  episode_index INTEGER,
  created_at DATETIME
);

CREATE TABLE pages (
  id TEXT PRIMARY KEY,
  episode_id TEXT,
  page_index INTEGER,
  image_blob BLOB,           -- compressed webp/png bytes
  image_mime TEXT,           -- e.g., "image/webp"
  thumbnail_blob BLOB,       -- small webp thumbnail
  width INTEGER,
  height INTEGER,
  generated_at DATETIME
);

CREATE TABLE panels (
  id TEXT PRIMARY KEY,
  page_id TEXT,
  panel_index INTEGER,
  bbox_json TEXT,            -- relative/absolute pixel coords (Stored as JSON string in SQLite)
  scene_prompt TEXT
);

CREATE TABLE bubbles (
  id TEXT PRIMARY KEY,
  panel_id TEXT,
  bubble_index INTEGER,
  bbox_json TEXT,            -- Stored as JSON string
  text TEXT,
  style_json TEXT            -- Stored as JSON string
);

CREATE TABLE jobs (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  episode_id TEXT,
  page_index INTEGER,
  status TEXT,               -- pending / running / failed / done
  error_message TEXT,
  created_at DATETIME,
  updated_at DATETIME
);
