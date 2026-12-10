# Apuntes de Informática

Sitio estático (Jekyll, servido por GitHub Pages) con los apuntes organizados por asignatura y tema.

## Ver en local

```
bundle install
bundle exec jekyll serve
```

Abre http://localhost:4000/apuntes/

## Añadir un tema nuevo

1. Añade la entrada del tema en `_data/subjects.yml` (con `disponible: true` y su `url`).
2. Crea el archivo `.md` dentro de la carpeta de la asignatura, con el mismo `permalink`.

## Ocultar una solución

```
{% capture solucion %}
Texto de la solución (admite markdown).
{% endcapture %}
{% include solucion.html codigo="palabra-clave" contenido=solucion %}
```

El alumno necesita el código (que tú compartes en clase) para desplegar el contenido.

## Citar en APA

Las citas en el texto van en formato normal (Apellido, Año). Al final del tema, añade una
sección de referencias con sangría francesa (la única parte de la página que no va
justificada ni con sangría de primera línea, tal y como pide la norma APA):

```html
<div class="referencias">
<h2>Referencias</h2>
<p class="ref-entry">Apellido, A. A. (Año). <em>Título de la obra</em>. Editorial.</p>
<p class="ref-entry">Apellido, B. B. (Año). Título del artículo. <em>Nombre de la revista</em>, Volumen(Número), páginas. https://doi.org/...</p>
</div>
```
