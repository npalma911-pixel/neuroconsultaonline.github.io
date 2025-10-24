NeuroConsulta Online - PayPhone Sandbox (HTTPS local) - Quick Start

Carpeta del proyecto: neuroconsultaonline.com_payphone_sandbox_https
Puerto HTTPS por defecto: 3443 (https://localhost:3443)
Usuario médico inicial: drpalma / Neuro123!

1) Ejecución local (Linux/macOS)
   - Abra terminal en la carpeta del proyecto.
   - Ejecute: ./start.sh
   - Si el navegador advierte del certificado, acepte para pruebas locales.

2) Ejecución local (Windows)
   - Abra CMD en la carpeta del proyecto.
   - Ejecute: start.bat

3) Qué hace el script
   - Instala dependencias, inicializa base de datos y arranca servidor HTTPS con certificados locales.
   - PayPhone integrado en modo sandbox: al hacer click en Teleconsulta/Segunda Opinion se crea un pago simulado y una receta PDF en /generated/.

4) Subida a hosting
   - Si su hosting soporta Node.js, suba todo el contenido y ejecute node backend/server.js
   - Reemplace certificados locales en backend/cert/ por certificados válidos en producción.
   - Configure SIGNING_P12_PASSWORD como variable de entorno (no deje en archivos).
