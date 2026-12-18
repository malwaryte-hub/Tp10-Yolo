# Proyecto YoLo – Control de robot mediante aplicación web

## Información académica

- **Institución:** Colegio CTP Olga B. de Arko
- **Materias:** Redes I y Software II
- **Curso:** 5to 1era
- **Integrantes:** Mateo Gabriel Cajal y León Perez
- **Profesor:** Nicolás Cussi

---

## 1. Descripción del proyecto

YoLo es un proyecto integrador que propone controlar un robot con cámara mediante una aplicación web conectada a una red local.

El sistema está pensado para permitir el envío de comandos desde una computadora hacia el robot, utilizando un servidor intermedio y el protocolo MQTT para la comunicación.

## 2. Objetivos

- Diseñar una interfaz web para controlar el robot.
- Configurar una red local y comprender la asignación de direcciones IP.
- Desarrollar un servidor utilizando Node.js y Express.
- Comprender la comunicación mediante HTTP, JSON y MQTT.
- Documentar las pruebas y el funcionamiento del sistema.
- Utilizar Git y GitHub para organizar el proyecto.

## 3. Tecnologías y protocolos

| Tecnología | Función |
|---|---|
| HTML | Estructura de la página web |
| CSS | Diseño visual |
| JavaScript | Interactividad y envío de comandos |
| Node.js | Entorno de ejecución del servidor |
| Express | Gestión de solicitudes HTTP |
| JSON | Formato de intercambio de datos |
| HTTP | Comunicación entre frontend y backend |
| MQTT | Protocolo previsto para enviar comandos al robot |
| DHCP | Asignación automática de direcciones IP |
| ICMP | Pruebas de conectividad mediante ping |
| GitHub | Almacenamiento y organización del código |

## 4. Arquitectura del sistema

El funcionamiento previsto es el siguiente:

1. El usuario selecciona un comando desde la página web.
2. JavaScript utiliza `fetch()` para enviar una solicitud HTTP.
3. El comando se transmite en formato JSON al servidor.
4. El servidor recibe y procesa la solicitud.
5. En la implementación completa, el servidor enviaría el comando al broker MQTT.
6. El robot recibiría el mensaje y ejecutaría la acción correspondiente.

**Recorrido previsto:**

`Usuario → Frontend → HTTP/JSON → Backend → MQTT → Robot`

La transmisión de video de la cámara deberá integrarse por separado según la arquitectura y el método de conexión del dispositivo.

## 5. Estructura del repositorio

```text
Tp10-Yolo/
├── README.md
├── Bitacora.md
└── docs/
    ├── README.md
    └── software/
        ├── README.md
        ├── Redes.md
        ├── backend/
        │   ├── README.md
        │   ├── package.json
        │   └── server.js
        └── frontend/
            ├── index.html
            ├── app.js
            └── style.css
```

## 6. Instalación y ejecución

Para ejecutar la demostración local:

1. Instalar Node.js.
2. Abrir una terminal dentro de la carpeta `docs/software/backend`.
3. Instalar las dependencias:

```bash
npm install
```

4. Iniciar el servidor:

```bash
npm start
```

5. Abrir el navegador y entrar en:

`http://localhost:3000`

La página web permite comprobar la comunicación entre el frontend y el backend.

## 7. Pruebas realizadas

### Backend y frontend

Se comprobó que:

- El servidor Express inicia correctamente.
- La página web se carga desde el servidor.
- Los botones envían solicitudes HTTP.
- Los comandos se transmiten en formato JSON.
- El servidor recibe y muestra los comandos en la terminal.

### Red local

Mediante el simulador de router del profesor se configuró una red de prueba.

Se realizaron pruebas de conectividad con `ping` entre dos computadoras y el router. Todas finalizaron con cuatro paquetes recibidos y ninguna pérdida.

Los detalles se encuentran en Los detalles se encuentran en `docs/software/Redes.md`.

## 8. Estado actual del proyecto

El proyecto cuenta con una interfaz web y un backend funcional en modo demostración.

**Funcionamiento comprobado:**
- Interfaz web.
- Servidor Node.js y Express.
- Comunicación HTTP y JSON entre frontend y backend.
- Recepción de comandos en el servidor.
- Configuración y pruebas de red en simulador.

**Pendiente de implementar o comprobar:**
- Conexión con un broker MQTT.
- Comunicación real entre el servidor y el robot.
- Control físico de los motores.
- Integración de la cámara del robot.

Los comandos de la demostración local no accionan el robot físico ni se transmiten mediante MQTT.

## 9. Conclusión

El proyecto permitió integrar conocimientos de programación web y redes informáticas, comprendiendo cómo se comunican los distintos componentes de un sistema de control remoto.

También permitió desarrollar una interfaz funcional, un servidor de demostración y realizar pruebas de conectividad mediante un simulador de red.

---

**Proyecto final integrador – Redes I y Software II**
