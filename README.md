# Página de enlaces de Silvana Zapata-Bedoya

Sitio web estático, responsivo y listo para publicar con GitHub Pages.

## Contenido

- Banner profesional.
- Presentación y áreas de trabajo.
- Enlaces a Instagram, X, LinkedIn y Google Scholar.
- Botón para compartir la página.
- Sección opcional para destacar un reel.
- Diseño adaptable a celular, tableta y computador.
- No requiere instalar Python, Node.js ni ninguna dependencia.

## Vista local

Abre `index.html` con doble clic. Para comprobar exactamente cómo se verá en internet, también puedes abrir la carpeta con Visual Studio Code y usar la extensión **Live Server**, aunque no es obligatorio.

## Agregar el enlace de un reel

1. Abre `index.html`.
2. Busca esta línea:

```html
data-reel-url=""
```

3. Pega el enlace entre las comillas:

```html
data-reel-url="https://www.instagram.com/reel/XXXXXXXXXXX/"
```

4. Guarda el archivo. La sección del reel aparecerá automáticamente.

## Publicar en GitHub Pages

### Método más sencillo: desde el navegador

1. Inicia sesión en GitHub.
2. Crea un repositorio público. Un nombre sugerido es `silvana-bio`.
3. Sube **el contenido de esta carpeta**, dejando `index.html` en la raíz del repositorio.
4. En el repositorio, abre **Settings → Pages**.
5. En **Build and deployment**, elige:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/(root)`
6. Guarda. GitHub mostrará la dirección pública cuando termine el despliegue.

La dirección normalmente tendrá esta forma:

```text
https://TU-USUARIO.github.io/silvana-bio/
```

## Sincronizar cambios con GitHub Desktop

1. Instala GitHub Desktop e inicia sesión.
2. Clona el repositorio `silvana-bio`.
3. Copia o edita estos archivos dentro de la carpeta clonada.
4. En GitHub Desktop escribe un resumen, por ejemplo: `Actualiza enlaces y reel`.
5. Pulsa **Commit to main**.
6. Pulsa **Push origin**.

Cada vez que envíes cambios a la rama configurada para GitHub Pages, el sitio se actualizará automáticamente después de un breve proceso de publicación.

## Archivos importantes

- `index.html`: texto, enlaces y configuración del reel.
- `styles.css`: colores, tamaños y diseño.
- `script.js`: botón de compartir, año y activación del reel.
- `assets/banner-silvana.png`: banner principal.
- `assets/favicon.svg`: ícono de la pestaña.
- `.nojekyll`: evita procesamiento innecesario con Jekyll.

## Cambiar los enlaces

Busca en `index.html` las direcciones que comienzan con `https://` y reemplázalas por las nuevas. No elimines `target="_blank"` ni `rel="noopener noreferrer"`.
