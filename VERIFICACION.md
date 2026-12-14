# Verificación de EDO Lab

## Comparación interactiva del 14 de diciembre de 2026

- Pasaron las 46 pruebas de `npm test`, la verificación de tipos y la compilación de producción con `npm run build`.
- El control del intervalo se comprobó en Chromium a 320, 390, 768, 1024 y 1320 píxeles de ancho. Se probaron el punto medio, los extremos, el cambio de modo, los datos inválidos, la limpieza de resultados y la edición del ejemplo.
- Se comparó la curva en 101 posiciones de cada uno de cinco pares de medidas con la solución calculada desde la tasa `k`. Las comprobaciones incluyen datos separados por 200 órdenes de magnitud y valores consecutivos en coma flotante.
- Se evaluó la compilación local. La comprobación no abarca dispositivos físicos ni otras familias de navegadores.

## Registro anterior del 26 de octubre de 2026

## Comprobaciones ejecutadas

- Instalación de dependencias con npm y archivo de bloqueo.
- Compilación TypeScript estricta y construcción de producción con Vite.
- 38 pruebas Vitest: crecimiento, decrecimiento, P(0), observación, k = 0, validaciones, tabla, CSV, unidades y límites numéricos.
- Inicio del servidor de desarrollo y apertura de la aplicación en Chrome.
- Resolución en la interfaz del ejemplo de crecimiento: k ≈ 0,1386294361 y P(10) = 400.
- Resolución en la interfaz del ejemplo de decrecimiento: k ≈ −0,1386294361 y P(10) = 25.
- Expansión de los diez pasos: ninguna fórmula con error de KaTeX.
- Navegación por anclas a las secciones.
- Cambio de modelo con datos incompatibles: se muestra el error sin corregir silenciosamente los valores.
- Reproducción, pausa y reinicio de animación; lectura de tiempo y cantidad en evolución.
- Control temporal por teclado hasta el final; el contador y la gráfica muestran el mismo instante.
- Ampliación a la segunda mitad de la gráfica.
- Horizonte cero rechazado con un mensaje comprensible, conservando el modelo válido.
- Descarga CSV desde el navegador; contenido comprobado, incluyendo P(10) ≈ 400 con precisión interna.
- Descarga PNG iniciada y completada por el navegador. La copia del PNG no quedó disponible en el entorno de archivos para inspeccionar sus bytes.
- Diseño de escritorio inspeccionado visualmente.
- Vista de prueba de 320 px con pasos abiertos y gráfica: ancho útil 305 px y `scrollWidth` 305 px; sin desbordamiento horizontal de la página. Las fórmulas y la tabla tienen desplazamiento interno cuando hace falta.

## Límites de la verificación

- No se probó en un teléfono físico ni en todos los navegadores.
- El entorno bloqueó el cambio de ancho del contenedor de prueba a 375 px; las vistas adicionales se revisaron en el código CSS, no se verificaron visualmente.
- No se completó una verificación interactiva del tema oscuro ni de su persistencia tras recargar.
- Los registros capturados contenían errores de una extensión del navegador (`chrome-extension://...`), no errores de ejecución de EDO Lab.
- No se validó una URL de producción, porque no fue posible autorizar desde esta sesión el equipo de Vercel ni acceder al repositorio de GitHub indicado.
