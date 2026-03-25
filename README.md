# Arise ClimApp

Aplicacion web del clima construida como proyecto de portafolio. Muestra el estado actual del tiempo y un pronostico extendido a partir de la ubicacion del usuario, con una interfaz visual enfocada en una experiencia clara y moderna.

## Que hace la app

- Solicita permiso de geolocalizacion al navegador.
- Obtiene latitud y longitud del usuario para consultar el clima de esa ubicacion.
- Si la geolocalizacion no se resuelve, parte con `Mendoza` como ubicacion inicial.
- Muestra el clima actual, incluyendo:
  - Ciudad detectada
  - Dia actual
  - Estado del clima
  - Temperatura actual
  - Maxima y minima del dia
  - Precipitacion
  - Humedad
  - Viento
- Muestra un pronostico para los proximos dias con icono, descripcion y temperaturas.
- Tiene configuracion PWA para poder instalar la app en dispositivos compatibles.

## Como funciona

La aplicacion se monta en React y, al cargar, ejecuta una solicitud de geolocalizacion usando la API del navegador. Cuando obtiene las coordenadas, hace una peticion `fetch` a `WeatherAPI` para traer el pronostico en formato JSON. Con esa respuesta renderiza una tarjeta principal con el clima actual y una grilla con el pronostico semanal.

La interfaz esta armada con CSS custom y Tailwind CSS v4 importado desde `index.css`. El proyecto usa Vite para el entorno de desarrollo y build de produccion.

## Tecnologias usadas

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- WeatherAPI
- Geolocation API del navegador
- vite-plugin-pwa

## Scripts

```bash
npm run dev
```

Inicia el servidor de desarrollo.

```bash
npm run build
```

Genera la version de produccion en `dist/`.

```bash
npm run preview
```

Levanta una vista previa local del build generado.

```bash
npm run lint
```

Ejecuta ESLint sobre el proyecto.

## Estructura principal

```text
weather-app/
├─ public/          # Iconos y assets publicos de la PWA
├─ src/
│  ├─ App.tsx       # Logica principal y render de la interfaz
│  ├─ App.css       # Estilos de la vista principal
│  ├─ index.css     # Estilos globales y fondo
│  └─ main.tsx      # Punto de entrada de React
├─ index.html       # Documento base
└─ vite.config.ts   # Configuracion de Vite, Tailwind y PWA
```

## Detalles tecnicos

- La app consulta `forecast.json` de WeatherAPI.
- Usa la ubicacion del usuario en formato `latitud,longitud`.
- Traduce varias descripciones del clima del ingles al espanol dentro de la app.
- El manifest PWA define nombre, colores e iconos para instalacion.

## Posibles mejoras

- Mover la API key a variables de entorno para no exponerla en el cliente.
- Agregar manejo visual de errores si la API falla o el usuario rechaza geolocalizacion.
- Permitir busqueda manual por ciudad.
- Mostrar sensacion termica, indice UV y probabilidad de lluvia.
- Guardar la ultima ubicacion consultada.
