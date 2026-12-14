# Firmamento ✨

Generador web de mapas estelares personalizados. Calcula y visualiza la posición real de las estrellas sobre el horizonte para cualquier fecha, hora y lugar del mundo.

---

## 🚀 Características

- **Cálculo astronómico en tiempo real:** Proyección exacta de estrellas visibles, tiempo sidéreo local y cuadrícula celeste.
- **Buscador global de ubicaciones:** Catálogo integrado de ciudades mundiales con soporte de zonas horarias y coordenadas manuales (latitud, longitud, UTC).
- **Personalización estética:**
  - Paletas de color (Medianoche, Papel y tinta, Carbón, Bosque, Vino, Blanco).
  - Formas de mapa (Círculo o Corazón) y tipografías (Clásica, Moderna, Caligráfica).
  - Título, dedicatoria o mensaje personal con control de tamaño.
  - Capas configurables: constelaciones, Vía Láctea, brújula de rumbos, nombres y color estelar real (índice B-V).
- **Exportación de alta calidad:** Tamaños estándar para cuadros (cm y pulgadas) descargables en **PNG**, **JPG** y **PDF** listos para imprimir (hasta 7200 px).

---

## 📁 Estructura del proyecto

```text
firmamento/
├── css/
│   └── styles.css      # Variables, diseño responsivo y estilos de la interfaz
├── js/
│   ├── cities.js       # Base de datos offline de ciudades y zonas horarias
│   ├── sky.js          # Catálogo estelar, líneas y constelaciones
│   └── main.js         # Motor astronómico, proyección en Canvas y eventos
└── index.html          # Interfaz principal
```

---

## 💻 Cómo usarlo

No requiere instalación de dependencias ni servidor:

1. Abre el archivo `index.html` en cualquier navegador web moderno.
2. Selecciona la fecha, hora y ciudad deseada.
3. Personaliza el diseño, textos y colores a tu gusto.
4. Elige el formato y haz clic en **Descargar**.
