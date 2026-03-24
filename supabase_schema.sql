-- Ejecuta esto en el SQL Editor de tu proyecto Supabase
-- Dashboard → SQL Editor → New query

-- Tabla de tareas
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'personal', -- habito | trabajo | personal | proyecto
  done boolean not null default false,
  date_key text not null, -- formato: "2024-3-24"
  created_at timestamptz default now()
);

-- Tabla de subpasos
create table if not exists subtasks (
  id uuid primary key default gen_random_uuid(),
  task_id uuid references tasks(id) on delete cascade,
  text text not null,
  done boolean not null default false,
  created_at timestamptz default now()
);

-- Índices para velocidad
create index if not exists tasks_date_key_idx on tasks(date_key);
create index if not exists subtasks_task_id_idx on subtasks(task_id);

-- Row Level Security (desactivado para app con password propio)
alter table tasks disable row level security;
alter table subtasks disable row level security;
