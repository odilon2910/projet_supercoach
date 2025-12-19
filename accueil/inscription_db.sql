-- Création de la base de données
CREATE DATABASE IF NOT EXISTS inscription_db;
USE inscription_db;

-- Suppression de la table si elle existe déjà
DROP TABLE IF EXISTS utilisateurs;

-- Création de la table utilisateurs
CREATE TABLE utilisateurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    prenom VARCHAR(50) NOT NULL,
    niveau ENUM('bepc', 'bac_A1', 'bac_A2', 'bac_C', 'bac_D') NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    genre ENUM('masculin', 'feminin') NOT NULL,
    age INT NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_niveau (niveau)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;