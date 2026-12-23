# Proyecto Éter

Sitio web estático desarrollado por **Ryan** junto con **Iquiti** como versión inicial de **Proyecto Éter**: una herramienta en formato de diario pensada para estudiantes de Ciudad Universitaria que permite registrar datos cotidianos (semestre que cursan, tareas, profesores, tiempo de transporte y horas de sueño diarias) con el objetivo de observar la relación entre su estado mental y su rendimiento académico.

- **Sitio publicado (GitHub Pages):** [https://carlosolivares13.github.io/Ryan-Olivares/](https://carlosolivares13.github.io/Ryan-Olivares/)
- **Repositorio:** [https://github.com/carlosolivares13/Ryan-Olivares](https://github.com/carlosolivares13/Ryan-Olivares)

## Estructura del proyecto

- `index.html`: Página de inicio con la descripción de Proyecto Éter y las variables que registra el diario.
- `solicitud.html`: Formulario conectado para registrar el día o solicitar información del taller.
- `styles.css`: Estilos responsivos (CSS Grid y Flexbox) y accesibles (`:focus-visible`, contraste legible y enlace para saltar al contenido).
- `app.js`: Validación del formulario en el navegador con mensajes claros de error y recuperación.
- `README.md`: Documentación de uso, pruebas y reflexión técnica.

## Cómo ejecutarlo localmente

1. Abre PowerShell dentro de la carpeta del proyecto:
   `Set-Location C:\Users\carlo\proyecto-eter`
2. Verifica que los archivos estén completos:
   `Get-ChildItem`
3. Abre la página principal en tu navegador:
   `Start-Process index.html`

## Evidencia de verificación (pruebas repetibles)

| Prueba | Pasos | Resultado esperado |
| --- | --- | --- |
| Inicio limpio | Abrir `index.html` localmente o desde la URL de GitHub Pages. | Carga sin errores ni bloques sobrantes (se retiró el bloque de resumen rápido y el aviso técnico inicial). |
| Navegación entre páginas | Hacer clic en **Ir al formulario de registro** en `index.html` y luego en **Volver al inicio** en `solicitud.html`. | Transición directa entre ambas páginas sin enlaces rotos. |
| Diseño responsivo | Activar vista móvil (`375px`) en DevTools (`F12`) y luego ampliar a escritorio. | Las tarjetas y controles se acomodan sin scroll horizontal en móvil y se distribuyen en cuadrícula en escritorio. |
| Accesibilidad por teclado | Recorrer ambas páginas usando solo `Tab` y `Enter`. | Todos los enlaces, campos y el botón muestran un contorno azul visible (`:focus-visible`). |
| Casos límite del formulario | Enviar vacío, con correo sin `@`, con horas de sueño fuera de `0-24`, transporte fuera de `0-600` o nota con solo espacios. | Bloquea el envío, marca cada campo inválido con mensaje en rojo y mueve el foco al primer error. |
| Flujo válido | Completar todos los campos con valores válidos y enviar. | Muestra confirmación en verde (modo demostración) y limpia el formulario. |

## Reflexión técnica

- **Decisiones:** Se separaron el contenido (`index.html`, `solicitud.html`), los estilos (`styles.css`) y la validación (`app.js`) para mantener el código claro y fácil de editar. Se implementó validación personalizada en español con `novalidate` para ofrecer mensajes más útiles y enfocados en cómo corregir cada error.
- **Tradeoffs:** Al desplegarse como sitio estático en GitHub Pages sin servidor backend ni base de datos, el formulario valida los datos en el cliente pero aún no los guarda de forma permanente. Esto simplifica la publicación y evita exponer secretos o credenciales en el repositorio.
- **Reto:** Configurar Git y sincronizar el proyecto local con el repositorio remoto en GitHub (`Ryan-Olivares`) cuando ya existía un historial inicial, además de validar que las actualizaciones se reflejaran correctamente en GitHub Pages evitando la caché del navegador.
- **Mejora siguiente concreta:** Almacenar las entradas del diario localmente con `localStorage` para mostrar un historial consultable en `index.html` y, en una etapa posterior, conectar un backend seguro para recopilar respuestas anónimas.
