# 🚀 PLATO EXPRESS - GUÍA SETUP PASO A PASO

## PASO 1: Clonar el Repositorio

```bash
cd ~/proyectos  # o donde quieras
git clone https://github.com/amaro008/plato-express-oc-automation.git
cd plato-express-oc-automation
```

---

## PASO 2: Instalar Node.js (si no lo tienes)

Verifica si tienes Node.js:
```bash
node --version
npm --version
```

Si no lo tienes:
- Descarga de: https://nodejs.org (LTS recomendado)
- Instala normalmente

---

## PASO 3: Instalar Dependencias

```bash
npm install
```

Espera a que termine (1-2 minutos). Debe crear carpeta `node_modules/`.

---

## PASO 4: Obtener Gemini API Key

1. Ve a: https://makersuite.google.com/app/apikey
2. Click en **"Create API Key"**
3. Selecciona tu proyecto de Google
4. Copia la API key (algo como: `AIzaSy...`)
5. Guárdala en un lugar seguro

---

## PASO 5: Crear archivo .env.local

En la raíz del proyecto (`plato-express-oc-automation/`):

```bash
# Crear archivo
touch .env.local

# O si estás en Windows PowerShell:
New-Item -Path ".env.local" -ItemType File
```

Abre `.env.local` con tu editor favorito y pega:

```
DATABASE_URL="postgresql://neondb_owner:npg_USfeGs2gkXx1@ep-flat-morning-amrx01wz.c-5.us-east-1.aws.neon.tech/neondb?sslmode=require"
GEMINI_API_KEY="AIzaSy..."
```

Reemplaza `AIzaSy...` con tu API key real.

---

## PASO 6: Preparar tu Catálogo de SKUs

1. Ubica tu archivo: `Catálogo_Productos_Agente_-_2026_02_03.xlsx`
2. Copia a la carpeta del proyecto:

```bash
# macOS/Linux
mkdir -p data
cp ~/Downloads/Catálogo_Productos_Agente_-_2026_02_03.xlsx data/catalogo.xlsx

# Windows PowerShell
New-Item -Path "data" -ItemType Directory -Force
Copy-Item -Path "$env:USERPROFILE\Downloads\Catálogo_Productos_Agente_-_2026_02_03.xlsx" -Destination "data\catalogo.xlsx"
```

**Verifica:** Debe existir `data/catalogo.xlsx`

---

## PASO 7: Ejecutar Migraciones (Crear Tablas)

```bash
node scripts/migrate.js
```

**Salida esperada:**
```
🔄 Conectando a Neon...
✅ Conectado a Neon

🚀 Ejecutando migraciones...

✅ Migraciones completadas exitosamente

📊 Tablas creadas:
  ✓ clientes
  ✓ detalles_orden
  ✓ ordenes_compra
  ✓ skus
```

Si hay error, verifica:
- `DATABASE_URL` en `.env.local` es correcto
- Tienes conexión a internet
- Neon está online (https://console.neon.tech)

---

## PASO 8: Cargar SKUs en la BD

```bash
node scripts/seed-skus.js
```

**Salida esperada:**
```
🔄 Conectando a Neon...
✅ Conectado a Neon

📂 Leyendo catálogo de productos...
✅ 2389 productos encontrados

🚀 Insertando SKUs en la base de datos...

  ✓ 100 SKUs insertados...
  ✓ 200 SKUs insertados...
  [... continúa...]
  
✅ Carga completada:
  ✓ Insertados: 2389
  ⚠️  Errores: 0

📊 Total de SKUs en base de datos: 2389
```

Si dice "2389", ¡perfecto! ✅

---

## PASO 9: Iniciar Server de Desarrollo

```bash
npm run dev
```

**Salida esperada:**
```
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.3s
```

**NO cierres esta terminal**, déjala corriendo.

---

## PASO 10: Abrir la App

1. Abre tu navegador
2. Ve a: http://localhost:3000
3. Deberías ver la página de inicio

**Funcionality esperada:**
- ✅ Página home carga
- ✅ Botones "Dashboard" y "Subir PDF" presionables
- ✅ Sin errores en la consola del navegador

---

## ✅ SPRINT 1 COMPLETADO

Ahora tienes:
- ✅ Base de datos Neon con 4 tablas
- ✅ 2,389 SKUs cargados
- ✅ App Next.js corriendo localmente
- ✅ Lista para Sprint 2 (PDF Parser)

---

## 🔧 TROUBLESHOOTING

### Error: "Can't find .env.local"
- Verifica que `.env.local` está en la carpeta raíz
- Reinicia el servidor (`npm run dev`)

### Error: "Unable to connect to database"
- Verifica `DATABASE_URL` en `.env.local`
- Verifica que Neon está online: https://console.neon.tech
- Verifica tu conexión a internet

### Error: "No such file or directory: data/catalogo.xlsx"
- Verifica que copiaste el Excel a `data/catalogo.xlsx`
- Crea la carpeta `data` si no existe

### Error: "GEMINI_API_KEY is invalid"
- Obtén una nueva API key: https://makersuite.google.com/app/apikey
- Asegúrate de copiarla completa, sin espacios

### El servidor no inicia
```bash
# Limpia cache y reinicia
rm -rf .next node_modules
npm install
npm run dev
```

---

## 📞 PRÓXIMOS PASOS (SPRINT 2)

Cuando Sprint 1 esté completo:
1. Crear formulario de upload PDF
2. Implementar parser con Gemini API
3. Validar SKUs
4. Mostrar preview de orden
5. Guardar en BD

---

**¿Listo para empezar? Sigue los pasos 1-10 arriba.** 🚀
