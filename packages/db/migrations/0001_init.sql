-- Club Deportivo Rojica Volley — schema inicial (Fase 1)
create extension if not exists "uuid-ossp";

create table if not exists clubs (
  id uuid primary key default uuid_generate_v4(),
  nombre text not null,
  slug text unique not null,
  logo_url text,
  creado_en timestamptz default now()
);

create table if not exists users (
  id uuid primary key references auth.users(id) on delete cascade,
  club_id uuid references clubs(id),
  rol text not null check (rol in ('admin','entrenador','padre')),
  nombre text not null,
  email text,
  telefono text,
  whatsapp text,
  creado_en timestamptz default now()
);

create table if not exists categories (
  id uuid primary key default uuid_generate_v4(),
  club_id uuid references clubs(id) not null,
  nombre text not null,
  edad_min int,
  edad_max int,
  creado_en timestamptz default now()
);

create table if not exists groups (
  id uuid primary key default uuid_generate_v4(),
  club_id uuid references clubs(id) not null,
  categoria_id uuid references categories(id) not null,
  nombre text not null,
  dias jsonb,
  hora_inicio time,
  hora_fin time,
  sede text,
  entrenador_id uuid references users(id),
  creado_en timestamptz default now()
);

create table if not exists guardians (
  id uuid primary key default uuid_generate_v4(),
  club_id uuid references clubs(id) not null,
  nombre text not null,
  telefono text,
  whatsapp text,
  email text,
  creado_en timestamptz default now()
);

create table if not exists players (
  id uuid primary key default uuid_generate_v4(),
  club_id uuid references clubs(id) not null,
  nombre text not null,
  fecha_nacimiento date,
  documento text,
  foto_url text,
  categoria_id uuid references categories(id),
  grupo_id uuid references groups(id),
  tutor_principal_id uuid references guardians(id),
  alergias text,
  talla_uniforme text,
  estado text default 'activo' check (estado in ('activo','inactivo','lesionado')),
  creado_en timestamptz default now()
);

create table if not exists player_guardians (
  player_id uuid references players(id) on delete cascade,
  guardian_id uuid references guardians(id) on delete cascade,
  es_principal boolean default false,
  primary key (player_id, guardian_id)
);

create table if not exists enrollments (
  id uuid primary key default uuid_generate_v4(),
  club_id uuid references clubs(id) not null,
  player_id uuid references players(id) not null,
  temporada text,
  tarifa_matricula numeric(12,2),
  estado text default 'pendiente' check (estado in ('pendiente','aprobado','rechazado')),
  fecha timestamptz default now(),
  documentos jsonb,
  carnet_url text
);
