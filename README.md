# HIERRO — Landing Page de Equipamiento de Gimnasio

Landing page de portafolio para un negocio ficticio de venta de equipamiento
de gimnasio (mancuernas, barras, racks, máquinas). Hecha con **HTML, CSS y
JavaScript puro** — sin frameworks, sin dependencias de build.

## Estructura del proyecto

```
landing-gimnasio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Cómo subirlo a GitHub Pages (gratis)

1. Creá un repositorio nuevo en GitHub, por ejemplo `landing-gimnasio`.
2. Subí estos archivos manteniendo la misma estructura de carpetas.
3. En el repositorio, andá a **Settings → Pages**.
4. En "Source", elegí la rama `main` y la carpeta `/ (root)`.
5. Guardá los cambios. En un par de minutos GitHub te da un link tipo:
   `https://tu-usuario.github.io/landing-gimnasio/`

Ese link es el que podés poner como ejemplo real en tu perfil de Workana,
LinkedIn o portafolio.

## Cómo probarlo localmente

No necesitás servidor ni instalar nada: abrí `index.html` directamente en
el navegador, o si preferís servirlo localmente:

```bash
# con Python
python3 -m http.server 8000

# con Node (si tenés npx)
npx serve .
```

Y entrá a `http://localhost:8000`.

## Qué mostrar de este proyecto al postular en Workana

- **Responsive real**: probá achicando la ventana o abriéndolo desde el celular.
- **Animaciones con IntersectionObserver**: las tarjetas y el catálogo aparecen
  al hacer scroll, sin librerías externas.
- **Formulario funcional en el front**: valida campos y muestra feedback al
  usuario (listo para conectar a un backend real como Formspree o EmailJS).
- **CSS organizado con variables (custom properties)**: fácil de mantener y
  de adaptar a otra paleta de colores.

## Próximos pasos si querés seguir mejorándolo

- Conectar el formulario a un servicio real (Formspree, EmailJS o un backend propio).
- Agregar imágenes reales de productos en vez de los íconos SVG.
- Sumar un modo de "carrito" o catálogo filtrable por categoría.
