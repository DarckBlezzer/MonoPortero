<div align="center">

# Mono Portero 2D

### «No estás en la lista»

Animación 2D en SVG de un mono portero que niega el acceso y muestra la tarjeta
**«No estás en la lista»**. Sin dependencias externas y con tema claro/oscuro.

![Vista previa animada del Mono Portero](assets/preview.gif)

</div>

## ✨ Características

- **Cero dependencias externas**: todo el arte es SVG + CSS animado (sin CDN ni fuentes remotas).
- **Tarjeta lista para usar**: glassmorphism, etiqueta de acceso denegado, mensaje de soporte y botón **Intentar de nuevo**.
- **Tema claro y oscuro** con interruptor incluido.
- **Múltiples formatos**: página HTML completa, versión con solo el mono, SVG independiente, componente React y video de demostración.
- **Animaciones suaves** en el mono, la tarjeta y el cambio de tema.

## 📁 Estructura

```text
.
├── assets/
│   ├── preview.gif                 # Vista previa animada (portada del README)
│   ├── preview.png                 # Imagen estática de portada
│   ├── mono-solo.svg               # SVG animado independiente
│   └── no-estas-en-la-lista.mp4    # Video de demostración (~5 s)
├── web/
│   ├── div-completo-no-estas-en-la-lista.html  # Tarjeta completa + tema claro/oscuro
│   ├── mono-solo.html              # Solo el mono animado
│   └── bouncer-monkey.css          # Estilos de las páginas HTML
└── react/
    ├── BouncerMonkeyIllustration.jsx  # Componente React
    └── bouncer-monkey.css             # Estilos del componente y la tarjeta
```

## 🚀 Uso

### HTML

Abre cualquiera de estas páginas en tu navegador:

- `web/div-completo-no-estas-en-la-lista.html` — tarjeta completa con switch de tema claro/oscuro.
- `web/mono-solo.html` — únicamente el mono portero animado.

### SVG

`assets/mono-solo.svg` se puede abrir directo en el navegador o insertar en cualquier página:

```html
<img src="assets/mono-solo.svg" alt="Mono portero" width="240" />
```

### React

Copia la carpeta `react/` a tu proyecto e importa el componente y sus estilos:

```jsx
import BouncerMonkeyIllustration from './react/BouncerMonkeyIllustration';
import './react/bouncer-monkey.css';

export default function AccesoBloqueado() {
  return <BouncerMonkeyIllustration />;
}
```

> El componente React renderiza el mono animado. La tarjeta completa (textos, botón y switch de tema) está en `web/div-completo-no-estas-en-la-lista.html`.

## 🎬 Demo en video

Mini video de 5 segundos mostrando la tarjeta animada completa:
[`assets/no-estas-en-la-lista.mp4`](assets/no-estas-en-la-lista.mp4)

## 📄 Licencia

MIT © 2026 Marco Antonio. Ver [`LICENSE`](LICENSE).
