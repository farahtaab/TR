# 🕌 Estambul 2026 · Nuestro viaje

Web con el itinerario de nuestro viaje a **Estambul (Turquía)** del **25 de agosto al 3 de septiembre de 2026**.

Página estática (HTML + CSS + JavaScript + Bootstrap 5). 100% responsive: se ve bien en móvil, tablet y ordenador.

## 📁 Estructura

```
TR/
├── index.html              → la página principal
├── css/
│   └── styles.css          → estilos propios
├── js/
│   └── main.js             → cuenta atrás e interacciones
├── assets/
│   └── img/                → imágenes (aquí van las fotos)
│       ├── placeholder-hotel1.svg
│       └── placeholder-hotel2.svg
└── README.md
```

## 👀 Ver la web en tu ordenador

Solo tienes que abrir el archivo `index.html` con doble clic (se abre en el navegador).

Si quieres verla con un pequeño servidor local (recomendado):

```bash
# con Python instalado
python -m http.server 5500
# luego abre http://localhost:5500
```

## 🖼️ Añadir las fotos de las estancias

1. Copia tus fotos dentro de la carpeta `assets/img/` (por ejemplo `hotel1.jpg`, `airbnb.jpg`).
2. En `index.html`, busca las etiquetas `<img>` de la sección **Alojamiento** y cambia:
   - `src="assets/img/placeholder-hotel1.svg"` → `src="assets/img/hotel1.jpg"`
   - `src="assets/img/placeholder-hotel2.svg"` → `src="assets/img/airbnb.jpg"`

> Consejo: usa fotos horizontales (16:9) para que se vean perfectas en las tarjetas.

## 🚀 Subir la web gratis a Internet (GitHub Pages)

1. Crea una cuenta en [github.com](https://github.com) (gratis).
2. Crea un repositorio nuevo, por ejemplo `estambul-2026`.
3. Sube todos estos archivos al repositorio.
4. Ve a **Settings → Pages**.
5. En **Source** elige la rama `main` y la carpeta `/root`. Guarda.
6. En unos minutos tendrás un enlace tipo:
   `https://tu-usuario.github.io/estambul-2026/`
7. Comparte ese enlace con quien quieras 💌

### Alternativa aún más fácil: Netlify Drop

1. Entra en [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta `TR` entera a la web.
3. Te da un enlace público al instante.

---

Hecho con 💙 para nuestro viaje · 2026
