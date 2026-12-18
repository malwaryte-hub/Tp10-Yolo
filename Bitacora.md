# Bitácora del Proyecto YoLo

## Información general

- **Proyecto:** YoLo - Robot con control web
- **Institución:** Colegio CTP Olga B. de Arko
- **Materias:** Redes I y Software II
- **Curso:** 5to 1era
- **Integrantes:** Mateo Gabriel Cajal y León Adrián Perez
- **Profesor:** Nicolás Cussi

---

## Registro de actividades

### Etapa 1: Organización inicial

**Fecha:** 27 de noviembre de 2026

**Actividades realizadas:**

- Se creó el repositorio del proyecto en GitHub.
- Se incorporó el README.md con la presentación y descripción general.
- Se organizó el trabajo entre los integrantes.
- Se estableció como objetivo desarrollar una aplicación web para controlar un robot con cámara.
- Se definió inicialmente una red Wi-Fi propia y comunicación mediante MQTT.

**Estado:** Completada.

### Etapa 2: Organización y estructura del proyecto

**Actividades realizadas:**

- Se organizó la estructura de carpetas del repositorio.
- Se crearon las carpetas correspondientes al frontend y al backend.
- Se incorporó documentación para registrar las actividades y explicar la configuración de red.
- Se organizaron los archivos del proyecto para facilitar su desarrollo y presentación.

**Estado:** Completada.

### Etapa 3: Desarrollo del software

**Actividades realizadas:**

- Se desarrolló una interfaz web para representar el sistema de control del robot.
- Se incorporaron botones para los movimientos: adelante, atrás, izquierda, derecha y detener.
- Se desarrolló un servidor utilizando Node.js y Express.
- Se configuraron rutas HTTP para consultar el estado del sistema y recibir comandos.
- Se implementó el envío de solicitudes mediante `fetch()` y datos en formato JSON.
- Se realizaron pruebas locales para comprobar la comunicación entre el frontend y el backend.
- Se verificó que el servidor reciba los comandos y devuelva respuestas.

**Pruebas realizadas:**

- Se ejecutó el servidor localmente en el puerto 3000.
- Se accedió a la interfaz mediante `http://localhost:3000`.
- Se comprobó que los botones envíen comandos y que el servidor los reciba correctamente.

**Estado:** Completada en modo demostración. No se realizó el control físico del robot.

### Etapa 4: Configuración y pruebas de red

Se utilizó el simulador de router proporcionado por el profesor para configurar una red local destinada al proyecto YoLo.

**Configuración realizada:**

- SSID: YOLO-ROBOT.
- Seguridad: WPA2-PSK.
- Dirección del router: 192.168.0.1.
- Máscara de subred: 255.255.255.0.
- DHCP habilitado.
- Rango DHCP: 192.168.0.100 a 192.168.0.199.

**Dispositivos:**

- PC principal: 192.168.0.100.
- Segunda PC: 192.168.0.150.
- Gateway: 192.168.0.1.

**Pruebas realizadas:**

Se ejecutaron comandos `ping` para comprobar la conectividad entre las computadoras y el router.

Las pruebas finalizaron con 4 paquetes recibidos y 0 perdidos (0 % de pérdida).

**Resultado:** Se comprobó la conectividad IP entre los dispositivos de la red simulada y la asignación de direcciones mediante DHCP.

**Estado:** Completada en el simulador.

---

## Estado actual del proyecto

Actualmente se cuenta con:

- Repositorio organizado en GitHub.
- Interfaz web de demostración.
- Servidor local desarrollado con Node.js y Express.
- Comunicación de prueba entre frontend y backend mediante HTTP y JSON.
- Red local configurada y probada en el simulador del profesor.
- Documentación de las actividades realizadas.

**Aclaración técnica:** Las pruebas del servidor y las pruebas de red se realizaron por separado. Todavía no se verificó una integración completa entre el servidor, un broker MQTT y el robot físico. La cámara tampoco fue integrada.

## Actividades pendientes

- Configurar el broker MQTT.
- Establecer la comunicación entre el servidor y el robot mediante MQTT.
- Integrar los comandos con los motores del robot.
- Incorporar y probar la cámara.
- Realizar pruebas completas con el hardware físico.

## Observaciones

El sistema web desarrollado actualmente funciona como una demostración local. Los comandos son recibidos por el servidor, pero no producen movimientos físicos del robot. La integración con MQTT y el hardware queda pendiente.
