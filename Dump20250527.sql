-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: ababeel
-- ------------------------------------------------------
-- Server version	8.0.42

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
-- Table structure for table `ababeel_admin_user`
--

DROP TABLE IF EXISTS `ababeel_admin_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ababeel_admin_user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(250) NOT NULL,
  `last_name` varchar(250) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('STAFF','ROOT') NOT NULL,
  `permissions` json DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `modified_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ababeel_admin_user`
--

LOCK TABLES `ababeel_admin_user` WRITE;
/*!40000 ALTER TABLE `ababeel_admin_user` DISABLE KEYS */;
INSERT INTO `ababeel_admin_user` VALUES (1,'Root','User','root@example.com','85739555901','rootuser','$2b$10$dSzUn.05NS.pZQj0af0j6.lS6WbltqR2CeWNAeYt0tu6.HXM1wGZe','ROOT','[\"VIEW_STAFF\", \"CREATE_STAFF\", \"DELETE_STAFF\", \"VIEW_QUERY\", \"VIEW_USER_LIST\"]','2025-05-19 08:34:34','2025-05-23 05:48:53');
/*!40000 ALTER TABLE `ababeel_admin_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ababeel_user_log`
--

DROP TABLE IF EXISTS `ababeel_user_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ababeel_user_log` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `event` varchar(255) NOT NULL,
  `eventDescription` text,
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=127 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ababeel_user_log`
--

LOCK TABLES `ababeel_user_log` WRITE;
/*!40000 ALTER TABLE `ababeel_user_log` DISABLE KEYS */;
INSERT INTO `ababeel_user_log` VALUES (1,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 10:16:25'),(2,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 10:17:59'),(3,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 10:41:17'),(4,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 10:43:44'),(5,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 10:49:43'),(6,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:02:35'),(7,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:06:01'),(8,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:06:57'),(9,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:16:51'),(10,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:20:55'),(11,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:27:11'),(12,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:28:48'),(13,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:30:20'),(14,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-19 11:34:43'),(15,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-19 12:56:52'),(16,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-19 12:57:46'),(17,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-19 13:11:17'),(18,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-19 13:17:26'),(19,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-19 13:23:00'),(20,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-19 13:24:16'),(21,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-19 13:25:01'),(22,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-19 13:54:33'),(23,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-20 05:43:07'),(24,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-20 05:43:24'),(25,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-20 12:02:31'),(26,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 05:57:03'),(27,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 05:57:15'),(28,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 05:59:16'),(29,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:01:02'),(30,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:07:42'),(31,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:08:57'),(32,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:09:22'),(33,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:09:45'),(34,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:10:12'),(35,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:10:50'),(36,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:10:54'),(37,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:11:10'),(38,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:14:13'),(39,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:15:23'),(40,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:15:26'),(41,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:27:01'),(42,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:30:25'),(43,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:34:17'),(44,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:34:56'),(45,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:35:36'),(46,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:35:49'),(47,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:36:06'),(48,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:36:17'),(49,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:36:48'),(50,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:37:20'),(51,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:37:46'),(52,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:38:06'),(53,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:38:30'),(54,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:40:28'),(55,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:48:43'),(56,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:50:19'),(57,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:51:49'),(58,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:55:40'),(59,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 06:56:17'),(60,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:14:45'),(61,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:36:59'),(62,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:39:28'),(63,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:43:58'),(64,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:44:33'),(65,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:45:38'),(66,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:47:24'),(67,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:49:02'),(68,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 07:50:07'),(69,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 09:38:58'),(70,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:39:22'),(71,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:44:47'),(72,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:47:27'),(73,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:48:51'),(74,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:51:25'),(75,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:52:28'),(76,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:52:48'),(77,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:54:11'),(78,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 09:54:59'),(79,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 09:56:24'),(80,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 09:59:23'),(81,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 10:00:35'),(82,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 10:01:39'),(83,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 10:10:26'),(84,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 11:33:11'),(85,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 12:01:49'),(86,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-21 12:02:11'),(87,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 12:05:58'),(88,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 13:58:06'),(89,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-21 13:58:25'),(90,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-22 05:47:38'),(91,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-22 06:41:16'),(92,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-22 06:43:02'),(93,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-22 06:43:43'),(94,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-22 11:04:03'),(95,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-22 11:11:37'),(96,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-23 05:48:01'),(97,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-23 05:49:14'),(98,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-23 05:53:10'),(99,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-23 05:54:24'),(100,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-23 11:12:25'),(101,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-23 11:12:44'),(102,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-23 11:13:37'),(103,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-23 11:15:20'),(104,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-24 06:33:54'),(105,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-24 06:34:46'),(106,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-24 07:23:51'),(107,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-24 16:13:11'),(108,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-24 18:05:07'),(109,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-25 14:51:39'),(110,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-26 05:51:00'),(111,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-26 11:47:39'),(112,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-26 11:51:21'),(113,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-26 12:06:28'),(114,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-26 14:10:01'),(115,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-26 14:45:07'),(116,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-26 14:50:59'),(117,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-27 05:55:07'),(118,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-27 08:15:32'),(119,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-27 09:50:16'),(120,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-27 09:52:45'),(121,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-27 09:58:37'),(122,1,'FORGOT_PASSWORD','Password reset requested by root@example.com','2025-05-27 09:59:07'),(123,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-27 10:26:22'),(124,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-27 10:49:42'),(125,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-27 11:29:25'),(126,1,'ROOT_LOGIN','rootuser performs login activiy','2025-05-27 11:39:42');
/*!40000 ALTER TABLE `ababeel_user_log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `querytable`
--

DROP TABLE IF EXISTS `querytable`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `querytable` (
  `id` int NOT NULL AUTO_INCREMENT,
  `query` text NOT NULL,
  `query_id` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  `user_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `modified_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `querytable_chk_1` CHECK ((`status` in (0,1)))
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `querytable`
--

LOCK TABLES `querytable` WRITE;
/*!40000 ALTER TABLE `querytable` DISABLE KEYS */;
INSERT INTO `querytable` VALUES (1,'I am not able to buy this property',NULL,1,1,'2025-05-22 12:49:26','2025-05-27 07:00:14'),(3,'Is this locality safe',NULL,0,2,'2025-05-22 14:11:42','2025-05-27 06:00:21'),(4,'Owner roude',NULL,0,1,'2025-05-22 14:12:05','2025-05-27 07:44:47'),(5,'Owner roude',NULL,1,2,'2025-05-22 14:13:47','2025-05-26 09:35:22'),(6,'Hi, I’ve been experiencing an issue when trying to submit my application through the portal. Every time I click the submit button, the page reloads and all my entered information disappears. I’ve tried clearing my browser cache and even switched devices, but the issue persists. Can someone please look into this? I need to get this submitted before the deadline. Thank you!',NULL,1,NULL,'2025-05-24 19:00:25','2025-05-24 19:00:25'),(7,'Hi, I’ve been experiencing an issue when trying to submit my application through the portal. Every time I click the submit button, the page reloads and all my entered information disappears. I’ve tried clearing my browser cache and even switched devices, but the issue persists. Can someone please look into this? I need to get this submitted before the deadline. Thank you!',NULL,1,2,'2025-05-27 06:46:07','2025-05-27 06:46:07');
/*!40000 ALTER TABLE `querytable` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password_hash` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `modified_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'mehruddin','Khan','khan@gmail.com','khan123','$2b$12$SuNSM.904eh08oiykUTO/.YsfyymqyyUdb5pZOk.06pofIEoTOJ56','2025-05-15 09:41:04','2025-05-15 09:41:04'),(2,'Saif','Khan','saif@gmail.com','saif123','$2b$12$BTl8P5B9ihZcIB7bjlhOo.y6cSz6lcoaSpejj5DsKycrOx6LrcOma','2025-05-15 09:53:39','2025-05-15 09:53:39');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-05-27 20:32:05
