# Talento Imbabura · Bolsa de Pasantías y Empleo

Aplicación web con backend y frontend para la publicación y postulación a ofertas de pasantías y empleo en la provincia de Imbabura, bajo estándares semánticos HTML5 del W3C y pautas de accesibilidad WCAG

**Autores:** Sebastian Chulde, Isaac Maldonado · Ingeniería de Software (PUCE Sede Ibarra)

---

## Arquitectura y Tecnologías

* **Frontend (`web-empleos/`):** React, Vite, React Router DOM y Bootstrap 5
* **Backend (`api-empleos/`):** Node.js, Express, CORS y dotenv
* **Base de datos:** Supabase (PostgreSQL) con tablas relacionales `ofertas` y `postulaciones` (`1:N`)

---

## Estructura del Repositorio

```text
talento-imbabura/
├── api-empleos/               # Servidor REST en Express y conexión a Supabase
│   ├── .env.example           # Plantilla de variables de entorno
│   ├── index.js               # Endpoints REST, validaciones y control de cupos
│   └── package.json
├── web-empleos/               # Aplicación cliente en React + Bootstrap 5
│   ├── public/
│   │   └── img/               # Ilustraciones SVG locales con atributos alt descriptivos
│   ├── src/
│   │   ├── components/        # Encabezado, PiePagina, TarjetaOferta, MensajeAlerta
│   │   ├── pages/             # Inicio, Ofertas, DetalleOferta, PostularOferta, NuevaOferta, NoEncontrada
│   │   ├── App.jsx            # Configuración de rutas con React Router DOM
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore                 # Exclusión de node_modules, dist y archivos .env
└── README.md
```

---

## Rutas de la API REST (`api-empleos`)

| Método | Endpoint | Descripción | Códigos HTTP |
| :--- | :--- | :--- | :--- |
| **`GET`** | `/ofertas` | Lista todas las convocatorias ordenadas por `id`. | `200`, `500` |
| **`GET`** | `/ofertas?buscar=texto` | Filtra ofertas por cargo, empresa, área o tipo (`ilike`). | `200`, `500` |
| **`GET`** | `/ofertas/:id` | Obtiene el detalle completo de una oferta por su identificador. | `200`, `404`, `500` |
| **`POST`** | `/ofertas` | Registra una nueva oferta validando campos, cupos y fecha vigente. | `201`, `400`, `500` |
| **`POST`** | `/postulaciones` | Registra una postulación y descuenta `1` vacante automáticamente. | `201`, `400`, `404`, `500` |

---

## Instalación y Ejecución Local

### 1. Base de datos (Supabase)
1. Crear un proyecto en Supabase y ejecutar en el **SQL Editor** el script de creación de las tablas `ofertas` y `postulaciones` junto con los registros iniciales de Imbabura.
2. Obtener la URL del proyecto y la clave secreta desde **Project Settings → API Keys**.

### 2. Backend (`api-empleos`)
1. Ingresar a la carpeta del servidor e instalar dependencias:
   ```bash
   cd api-empleos
   npm install
   ```
2. Crear un archivo `.env` tomando como referencia `.env.example`:
   ```env
   PORT=3000
   SUPABASE_URL=[https://tu-proyecto.supabase.co](https://tu-proyecto.supabase.co)
   SUPABASE_SECRET_KEY=tu_clave_secreta_de_supabase
   ```
3. Iniciar el servidor Express:
   ```bash
   node index.js
   ```

### 3. Frontend (`web-empleos`)
1. En una segunda terminal, ingresar a la carpeta del cliente e instalar dependencias:
   ```bash
   cd web-empleos
   npm install
   ```
2. Ejecutar el entorno de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir en el navegador `http://localhost:5173`.