-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: so_db
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `operaciones`
--

DROP TABLE IF EXISTS `operaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `operaciones` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `tipo_operacion` varchar(50) DEFAULT NULL,
  `encargado` varchar(100) DEFAULT NULL,
  `estado` enum('pendiente','en_proceso','finalizado') DEFAULT NULL,
  `fecha_hora` datetime DEFAULT NULL,
  `vuelo_id` int(11) DEFAULT NULL,
  `prioridad` enum('alta','media','baja') DEFAULT 'media',
  `notas` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `operaciones`
--

LOCK TABLES `operaciones` WRITE;
/*!40000 ALTER TABLE `operaciones` DISABLE KEYS */;
INSERT INTO `operaciones` VALUES (1,'Carga de Combustible','Jorge Masvidal','finalizado','2025-12-05 22:18:00',1,'alta','Retraso por falta de personal'),(2,'Limpieza General','Ana López','en_proceso','2025-12-05 22:18:00',2,'baja','Retraso por falta de personal');
/*!40000 ALTER TABLE `operaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `trabajadores`
--

DROP TABLE IF EXISTS `trabajadores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `trabajadores` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) DEFAULT NULL,
  `puesto` varchar(50) DEFAULT NULL,
  `salario` decimal(10,2) DEFAULT NULL,
  `fecha_ingreso` date DEFAULT NULL,
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  `email` varchar(100) DEFAULT NULL,
  `base_aeropuerto` varchar(3) DEFAULT 'LIM',
  `horas_vuelo` int(11) DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `trabajadores`
--

LOCK TABLES `trabajadores` WRITE;
/*!40000 ALTER TABLE `trabajadores` DISABLE KEYS */;
INSERT INTO `trabajadores` VALUES (1,'Carlos Ruiz','Piloto',4500.00,'2020-01-15','activo','carlos.ruiz@latam.com','LIM',9717),(2,'Ana López','Azafata',1800.00,'2021-03-22','activo','ana.lópez@latam.com','LIM',1507),(3,'Jorge Masvidal','Mecánico',2500.00,'2019-11-05','activo','jorge.masvidal@latam.com','LIM',8283),(4,'Sofia Vergara','Piloto',4600.00,'2018-07-30','activo','sofia.vergara@latam.com','LIM',6793),(5,'Luis Miguel','Atención al Cliente',1200.00,'2022-05-10','activo','luis.miguel@latam.com','LIM',9018);
/*!40000 ALTER TABLE `trabajadores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vuelos`
--

DROP TABLE IF EXISTS `vuelos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vuelos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `numero_vuelo` varchar(10) DEFAULT NULL,
  `origen` varchar(50) DEFAULT NULL,
  `destino` varchar(50) DEFAULT NULL,
  `estado` enum('activo','cancelado','demorado','programado') DEFAULT NULL,
  `hora_salida` datetime DEFAULT NULL,
  `modelo_avion` varchar(50) DEFAULT 'Airbus A320',
  `puerta_embarque` varchar(10) DEFAULT 'TBD',
  `pasajeros_abordo` int(11) DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vuelos`
--

LOCK TABLES `vuelos` WRITE;
/*!40000 ALTER TABLE `vuelos` DISABLE KEYS */;
INSERT INTO `vuelos` VALUES (1,'LA598','Lima','Madrid','cancelado','2023-12-01 14:00:00','Airbus A320','A12',172),(2,'LA686','Bogotá','Miami','demorado','2023-12-01 16:30:00','Boeing 787','TBD',122),(3,'LA764','Santiago','Buenos Aires','activo','2023-12-01 18:45:00','Airbus A320','TBD',179),(4,'LA436','Lima','Cusco','cancelado','2023-12-02 08:00:00','Airbus A320','TBD',62),(5,'LA507','Ciudad de México','Nueva York','activo','2023-12-02 09:15:00','Airbus A320','TBD',168),(6,'LA817','Madrid','París','programado','2023-12-03 10:00:00','Airbus A320','TBD',83);
/*!40000 ALTER TABLE `vuelos` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-06  1:07:35
