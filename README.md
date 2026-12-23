# Proyecto Éter · Reflexión técnica

## Decisiones
Se separó el proyecto en archivos con responsabilidades claras (`index.html` y `solicitud.html` para estructura, `styles.css` para diseño responsivo y accesible, y `app.js` para validación). Se optó por validación personalizada en español en el formulario para explicar con claridad qué error ocurrió y cómo corregirlo, además de mantener navegación completa por teclado con `:focus-visible`.

## Tradeoffs
Al publicar el sitio como página estática en GitHub Pages sin servidor backend ni base de datos, el formulario valida y confirma los datos únicamente en el navegador, sin almacenarlos de forma permanente. A cambio, el proyecto es fácil de ejecutar desde un inicio limpio, gratuito de desplegar y no expone credenciales ni secretos.

## Reto
Configurar Git en Windows y sincronizar la carpeta local con el repositorio remoto `Ryan-Olivares` cuando ya existía un historial previo en GitHub, además de confirmar que las actualizaciones posteriores (como eliminar el bloque de resumen rápido y el aviso técnico inicial) se reflejaran correctamente evitando la caché del navegador.

## Mejora siguiente concreta
Implementar guardado local con `localStorage` en `app.js` para conservar las entradas del diario y mostrar un historial consultable en `index.html`, antes de dar el paso a un backend seguro para recopilar datos de forma anónima.
