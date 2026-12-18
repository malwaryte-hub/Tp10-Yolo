# Configuración de red – Proyecto YoLo

## 1. Objetivo

El objetivo es establecer una red local que permita la comunicación entre los dispositivos del proyecto YoLo y comprender cómo se transmiten los datos dentro de ella.

Para practicar la configuración se utilizó el simulador de router proporcionado por el profesor.

## 2. Configuración del router

- Nombre de la red Wi-Fi (SSID): YOLO-ROBOT
- Seguridad: WPA2-PSK
- Dirección IP del router (gateway): 192.168.0.1
- Máscara de subred: 255.255.255.0
- DHCP: habilitado
- Rango DHCP: 192.168.0.100 – 192.168.0.199
- Tiempo de concesión: 1440 minutos.

## 3. Direcciones IP asignadas

| Dispositivo | Dirección IP |
|---|---|
| PC principal | 192.168.0.100 |
| Segunda PC | 192.168.0.150 |
| Router (gateway) | 192.168.0.1 |

## 4. Pruebas de conectividad

Se realizaron pruebas mediante el comando `ping` para comprobar la comunicación entre los dispositivos.

Resultados:

- Segunda PC hacia PC principal: 4 paquetes recibidos, 0 perdidos.
- Segunda PC hacia router: 4 paquetes recibidos, 0 perdidos.
- PC principal hacia segunda PC: 4 paquetes recibidos, 0 perdidos.

Las pruebas finalizaron con un 0 % de pérdida de paquetes.

## 5. Protocolos utilizados

- DHCP: asigna automáticamente direcciones IP a los dispositivos.
- IP: permite identificar los dispositivos y dirigir los paquetes dentro de la red.
- ICMP: se utiliza mediante el comando ping para comprobar la conectividad.
- Wi-Fi: permite la comunicación inalámbrica entre dispositivos compatibles.

## 6. Relación con el proyecto YoLo

La red local constituye la infraestructura necesaria para que los dispositivos puedan comunicarse.

En la arquitectura prevista del proyecto, la página web envía comandos al servidor mediante HTTP y JSON. El servidor puede transmitirlos al robot mediante MQTT cuando se encuentre configurado el broker y la conexión correspondiente.

## 7. Estado de las pruebas

La configuración y las pruebas de conectividad mencionadas corresponden al simulador de router del profesor.

El servidor web también fue probado localmente en modo demostración. Todavía no se verificó una conexión integrada entre el servidor, el broker MQTT y el robot físico.

Por lo tanto, los resultados demuestran el funcionamiento de la práctica de red, pero no una conexión física completa con el robot.