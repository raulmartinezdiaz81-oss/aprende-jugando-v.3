# Aprende Jugando · 3º de Primaria

Juego nuevo de aprendizaje para 3º de primaria, publicado en GitHub Pages
desde la raíz de este repositorio:

- **Colegio** por asignaturas, con rondas de preguntas sin repetir.
- **Aprende con Jimena**: hojas y repaso directo con ejercicios, marcando
  qué está repasado y qué falta.
- **Juegos, horas y dinero**: El Gran Mundo de las Horas, Ciudad del Euro,
  memoria, canciones y retos.
- **Ciudad 3D** con terrenos comprables, edificios que crecen hasta
  rascacielos, árboles con frutos y personajes que hacen cosas.
- **Vestidor y tienda** del personaje (chico, chica, animales, superhéroe…)
  con equipaciones de fútbol, calcetas y mucho más.
- Adaptado a móvil, tablet y escritorio; se puede instalar como app.

## Dinero y progreso del juego viejo

El juego anterior está copiado tal cual, archivo a archivo y sin zip, en
[`respaldo/`](respaldo/) como copia de seguridad: se puede abrir
directamente en el navegador y restaurarse copiando esos archivos a la
raíz. Su progreso en el navegador queda intacto.

Al abrir el juego nuevo **en el mismo navegador y aparato** donde se jugaba
al viejo, lo ganado se convierte **una sola vez** (no se duplica al volver
a entrar, y el guardado viejo no se borra):

| Juego viejo | Juego nuevo |
| --- | --- |
| Puntos y nivel | XP (1 punto = 1 XP, sin bajar del nivel viejo) y monedas (1 por cada 10 puntos) |
| Cartera de la Ciudad del Euro | La misma cartera en euros |
| Edificios y mejoras de la Ciudad del Euro | Los mismos edificios y mejoras, con su nivel |
| Nombre del alumno | El mismo nombre, si en el nuevo aún no se ha puesto otro |

El progreso del juego nuevo se guarda en el navegador
(`localStorage`), así que hay que jugar siempre en el mismo aparato y
navegador para conservarlo. Reiniciar el juego nuevo no borra el viejo ni
vuelve a convertir su saldo.

## Hojas nuevas de Jimena (contenido.json)

Las hojas nuevas se añaden editando `contenido.json` y subiendo su
`version`: el juego lo comprueba al abrir y las fusiona sin duplicar.
Formato de cada hoja:

```json
{
  "version": "1.1",
  "fichas": [
    {
      "id": "f-animales",
      "title": "Animales en inglés",
      "subtitle": "Hoja de Jimena · Inglés",
      "color": "#059669",
      "soft": "#d1fae5",
      "items": [
        { "es": "Perro", "en": "Dog", "pron": "dog" },
        { "es": "Gato", "en": "Cat", "pron": "cat" }
      ]
    }
  ],
  "tareas": []
}
```

Lo nuevo entra como «falta por repasar» hasta completar su ronda de
ejercicios. El `id` debe ser único; si ya existe, no se duplica.

## Cómo se genera esta carpeta

`index.html`, `app.js` y `styles.css` son la compilación estática del
mismo código del juego (espacio «Aprende Jugando» de Muse), generada con
`scripts/build-github.mjs principal`. Para actualizar el juego se
recompila y se vuelven a subir esos archivos; `respaldo/` no se toca.
