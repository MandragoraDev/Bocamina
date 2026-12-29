# Bocamina: diseño aprobado

Aprobado por Gustavo el 2026-12-29 a partir de `mockup/index.html`.

**Qué es:** concepto de agenda techno de Bolivia para el portafolio. Todos los eventos y DJs son inventados; se aclara en los botones que saldrían a otra web.

**Entra**
- Agenda con filtro por ciudad, página de evento y perfil de DJ, enlazados entre sí.
- Lugar secreto: vive solo en el servidor y se entrega cuando llega la hora.
- Formulario para publicar una fecha, simulado: no envía ni guarda nada.
- Firma "Desarrollado por MandragoraDev" en todas las páginas.

**Después:** panel de administración, envíos reales, sets reales de SoundCloud o YouTube.
**Fuera:** venta de entradas, comentarios y chat.

**Decisiones**
- Sin base de datos ni cuentas: los datos están en `src/datos`. Con datos reales se cambiaría esa carpeta por una base de datos.
- Las fechas se calculan desde hoy para que la agenda nunca quede vacía. Siempre hay un evento "hoy" que revela su lugar a las 12:00 de Bolivia; el día cambia a las 06:00, cuando termina la fiesta.
