# Prompts listos para usar

Copia y pega en Claude Code dentro de este repo. El pipeline (brief → research → arte → build → QA) se dispara solo; estos prompts solo le dan el contexto inicial.

## Prompt maestro (arranque de proyecto)

```text
Quiero una landing para {producto/servicio}. Público: {quién}. Objetivo: {vender / leads / waitlist / portfolio}.
Tengo {N} imágenes en assets/input que quiero ver en 3D. Vibe: {dark-lux / glass-tech / soft-editorial / brutalist-neon / organic-pastel / links de referencia}.
Corre el pipeline completo y muéstrame la dirección de arte antes de construir.
```

## Prompts por sección (para pedir efectos concretos)

**Hero producto 3D exploded (estilo teclado Keychron)**
```text
En el hero quiero mi producto (imagen en assets/input) como plano 3D grande con displacement sutil,
y al scrollear que la cámara/objeto rote y el titular se desvanezca. Titular gigante en 2 líneas con SplitText.
```

**Hero objeto abstracto (estilo agencia AI)**
```text
Hero con icosaedro oscuro flat-shading + wireframe dorado, partículas tenues alrededor,
fog del color del fondo y parallax con el mouse. Kicker arriba del titular, CTA fantasma.
```

**Sección de manifiesto**
```text
Añade una sección de manifiesto: un párrafo enorme que se ilumina palabra por palabra con el scroll (scrub),
fondo limpio, sin distracciones.
```

**Showcase con scroll horizontal**
```text
Convierte el showcase en una sección pinned con scroll horizontal: las cards 3D avanzan en X mientras scrolleo,
con un contador 01/03 a la derecha.
```

**Marquee + CTA magnético**
```text
Antes del CTA final añade un marquee infinito con {palabras clave}, y haz el botón del CTA magnético
(sigue el mouse y vuelve con rebote elástico).
```

**Cambiar de receta de estilo**
```text
Cámbiame la dirección de arte a brutalist-neon: lima sobre negro, tipografía Archivo Black enorme,
animaciones bruscas con expo.out y marquees rápidos. Actualiza site.config y las fuentes.
```

**Modo performance**
```text
Audita la landing con la skill performance-3d y aplica el modo mobile: menos partículas,
sin displacement y DPR 1.5. Quiero el reporte del qa-reviewer.
```

## Después de construir

```text
Usa la skill handoff: quiero integrar esta landing en mi proyecto Next.js existente en {ruta},
manteniendo el theme y las secciones Hero y Showcase.
```

**Hero portal dreamcore (estilo aurora)**
```text
Quiero receta aurora-dream con flujo portal-zoom: gradiente animado de fondo, esfera distorsionada translúcida,
y al scrollear que la escena haga zoom hacia dentro con fade cruzado a la siguiente sección. Intensidad cinemática.
```

**Features como bento grid**
```text
Convierte la sección de features en un bento grid asimétrico: una celda grande con el canvas 3D,
celdas medianas con métricas que cuentan al entrar, y celdas chicas con features. Hover que eleva cada celda.
```

**Estilo Y2K liquid-chrome**
```text
Receta liquid-chrome: titulares con efecto cromo (gradiente plata), body en Space Mono, scanlines sutiles,
objeto 3D metálico espejo con luces de colores, y hovers elásticos. Flujo text-kinetic, intensidad media.
```
