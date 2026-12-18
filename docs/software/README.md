# Software del Proyecto YoLo

Esta carpeta contiene el software desarrollado para la demostración del sistema de control web del robot YoLo.

## Estructura del proyecto

### Frontend

Contiene la interfaz web desarrollada con HTML, CSS y JavaScript.

Incluye:
- Panel de control.
- Botones para avanzar, retroceder, girar y detener.
- Comunicación con el backend mediante solicitudes HTTP.

### Backend

Contiene el servidor desarrollado con Node.js y Express.

Sus funciones son:
- Servir los archivos de la interfaz web.
- Recibir solicitudes HTTP.
- Procesar y validar comandos enviados desde el frontend.
- Responder utilizando datos en formato JSON.

## Tecnologías utilizadas

- HTML: estructura de la página.
- CSS: diseño y estilos.
- JavaScript: funcionamiento de la interfaz.
- Node.js: entorno de ejecución del servidor.
- Express: gestión de rutas HTTP.
- HTTP: protocolo de comunicación entre frontend y backend.
- JSON: formato utilizado para intercambiar datos.
- MQTT: protocolo previsto para la futura comunicación con el robot.

## Funcionamiento de la demostración

1. El usuario selecciona un botón de movimiento en la página web.
2. JavaScript envía una solicitud al servidor mediante `fetch()`.
3. La solicitud utiliza el método HTTP POST y contiene un comando en formato JSON.
4. El servidor Express recibe y valida el comando.
5. El servidor devuelve una respuesta en formato JSON.
6. La interfaz muestra el resultado de la operación.

## Pruebas realizadas

- Se ejecutó el servidor localmente en el puerto 3000.
- Se ingresó a la aplicación mediante `http://localhost:3000`.
- Se verificó la comunicación entre frontend y backend.
- Se comprobó la recepción de los comandos de movimiento y detención.
- Se consultó el endpoint `GET /api/estado`.

## Estado actual

El frontend y el backend funcionan correctamente en modo demostración local.

**Pendiente de implementación:**
- Configuración de un broker MQTT.
- Comunicación entre el servidor y el robot.
- Control físico de los motores.
- Integración y transmisión de video de la cámara.

Los comandos recibidos actualmente no producen movimientos físicos del robot ni se transmiten mediante MQTT.
