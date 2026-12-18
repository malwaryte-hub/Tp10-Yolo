Bitácora del Proyecto YoLo

Información general

- Proyecto: YoLo - Robot con control web
- Institución: Colegio CTP Olga B. de Arko
- Materias: Redes I y Software II
- Curso: 5to 1era
- Integrantes: Mateo Gabriel Cajal y León Adrián Perez
- Profesores: Nicolás Cussi

---

Registro de actividades

Etapa 1: Organización inicial

Fecha: 27 de noviembre de 2026

Actividades realizadas:

- Se creó el repositorio del proyecto en GitHub.
- Se incorporó el archivo README.md con la presentación y descripción general del proyecto.
- Se organizó el trabajo entre los integrantes.
- Se estableció como objetivo desarrollar una aplicación web para controlar un robot con cámara.
- Se definió inicialmente la utilización de una red Wi-Fi propia y comunicación mediante MQTT.

Estado: Organización inicial completada.

Etapa 2: Próximas actividades

Actividades pendientes:

- Incorporar los archivos originales proporcionados por los profesores.
- Analizar el funcionamiento y los componentes del robot.
- Diseñar la interfaz web.
- Preparar el servidor y la comunicación MQTT.
- Configurar la red Wi-Fi.
- Integrar los controles y la cámara.
- Realizar pruebas de funcionamiento.

Estado: Pendiente.

---

Observaciones

El desarrollo continuará a medida que se disponga de los archivos originales y los componentes físicos necesarios para realizar la integración y las pruebas.

## Configuración y pruebas de red

Se utilizó el simulador de router proporcionado por el profesor para configurar una red local destinada al proyecto YoLo.

### Configuración realizada
- SSID: YOLO-ROBOT.
- Seguridad: WPA2-PSK.
- Dirección del router: 192.168.0.1.
- Máscara de subred: 255.255.255.0.
- DHCP habilitado.
- Rango DHCP: 192.168.0.100 a 192.168.0.199.

### Dispositivos
- PC principal: 192.168.0.100.
- Segunda PC: 192.168.0.150.
- Gateway: 192.168.0.1.

### Pruebas realizadas
Se ejecutaron comandos `ping` para comprobar la conectividad entre las computadoras y el router.

Todas las pruebas finalizaron con 4 paquetes recibidos y 0 perdidos (0 % de pérdida).

### Resultado
Se comprobó la conectividad IP entre los dispositivos de la red simulada y el funcionamiento de la asignación de direcciones mediante DHCP.

**Aclaración:** estas pruebas se realizaron en el simulador. No representan una conexión física comprobada con el robot YoLo.
