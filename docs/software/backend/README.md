# Backend del Proyecto YoLo

## Descripción

El backend es el servidor que recibe los comandos enviados desde la aplicación web y los procesa.

Actualmente funciona en **modo demostración**: recibe las solicitudes HTTP, valida los comandos y devuelve respuestas en formato JSON. Todavía no envía órdenes al robot físico.

## Tecnologías utilizadas

- Node.js
- Express
- JavaScript
- HTTP
- JSON

## Funciones implementadas

- Servir los archivos del frontend.
- Recibir comandos enviados desde la página web.
- Validar que los comandos sean permitidos.
- Responder mediante JSON.
- Informar el estado del servidor.
- Mostrar en la terminal los comandos recibidos.

## Endpoints implementados

### GET `/api/estado`

Devuelve información sobre el estado del servidor y la conexión con el robot.

### POST `/api/comando`

Recibe un comando en formato JSON.

Comandos permitidos:

- `adelante`
- `atras`
- `izquierda`
- `derecha`
- `detener`

Si el comando es válido, el servidor responde correctamente. Si no es válido, devuelve un error HTTP 400.

## Ejecución del servidor

Desde la carpeta `docs/software/backend`, ejecutar:

```bash
npm install
npm start
```

Luego abrir en el navegador:

`http://localhost:3000`

## Estado del desarrollo

El backend está implementado y permite la comunicación entre el frontend y el servidor mediante HTTP y JSON.

**Pendiente:** integración con MQTT, comunicación con el broker y conexión con el robot YoLo para ejecutar movimientos físicos.
