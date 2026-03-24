# lo que toca.

App de tareas con psicología del color. Para iPhone, desplegada en Vercel con Supabase.

---

## Setup en 4 pasos

### 1. Supabase
1. Ve a [supabase.com](https://supabase.com) y crea un proyecto nuevo
2. En el dashboard → **SQL Editor** → pega y ejecuta el contenido de `supabase_schema.sql`
3. Ve a **Settings → API** y copia:
   - `Project URL`
   - `anon public` key

### 2. Variables de entorno
Crea un archivo `.env` en la raíz (copia de `.env.example`):

```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
VITE_APP_PASSWORD=la_contraseña_que_quieras
```

### 3. Vercel
1. Sube este proyecto a GitHub
2. En [vercel.com](https://vercel.com) → **New Project** → importa el repo
3. En **Environment Variables** añade las tres variables del `.env`
4. Deploy ✓

### 4. iPhone
- Abre la URL de Vercel en Safari
- Botón compartir → **Añadir a pantalla de inicio**
- Ya tienes la app instalada como si fuera nativa

---

## Lógica de colores (basada en estudios)

| Color | Categoría | Por qué |
|-------|-----------|---------|
| 🌸 Rosa | Hábitos | Mayor tasa de compleción estadística (TeamGantt, 2024) |
| 🟢 Verde | Trabajo | Concentración sostenida y reduce fatiga visual |
| 🟡 Amarillo | Personal | Decisión rápida, energía, recados |
| 🔵 Azul | Proyectos | Calma, pensamiento estructurado |

**Efecto Ovsiankina:** los proyectos con subpasos ya iniciados suben automáticamente a la sección "en marcha", ya que el cerebro tiene más urgencia de terminar lo que ya empezó.

---

## Desarrollo local

```bash
npm install
cp .env.example .env   # rellena las variables
npm run dev
```
