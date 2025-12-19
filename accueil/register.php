<?php
session_start();
header('Content-Type: application/json');

// Configuration de la base de données
$host = 'localhost';
$dbname = 'inscription_db';
$username = 'root'; // À modifier selon votre configuration
$password = ''; // À modifier selon votre configuration

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Erreur de connexion à la base de données']);
    exit;
}

// Récupération des données
$nom = filter_input(INPUT_POST, 'nom', FILTER_SANITIZE_STRING);
$prenom = filter_input(INPUT_POST, 'prenom', FILTER_SANITIZE_STRING);
$email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
$genre = filter_input(INPUT_POST, 'genre', FILTER_SANITIZE_STRING);
$age = filter_input(INPUT_POST, 'age', FILTER_VALIDATE_INT);
$niveau = filter_input(INPUT_POST, 'niveau', FILTER_SANITIZE_STRING);
$password = $_POST['password'];
$confirm_password = $_POST['confirm_password'];

// Validation des données
$errors = [];

if (empty($nom)) $errors[] = 'Le nom est requis';
if (empty($prenom)) $errors[] = 'Le prénom est requis';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Email invalide';
if (!in_array($genre, ['masculin', 'feminin'])) $errors[] = 'Genre invalide';
if ($age < 10 || $age > 30) $errors[] = 'L\'âge doit être entre 10 et 30 ans';
if (!in_array($niveau, ['bepc', 'bac_A1', 'bac_A2', 'bac_C', 'bac_D'])) $errors[] = 'Niveau invalide';
if (strlen($password) < 6) $errors[] = 'Le mot de passe doit contenir au moins 6 caractères';
if ($password !== $confirm_password) $errors[] = 'Les mots de passe ne correspondent pas';

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode('<br>', $errors)]);
    exit;
}

// Vérification si l'email existe déjà
$stmt = $pdo->prepare("SELECT id FROM utilisateurs WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->fetch()) {
    echo json_encode(['success' => false, 'message' => 'Cet email est déjà utilisé']);
    exit;
}

// Hashage du mot de passe
$hashed_password = password_hash($password, PASSWORD_DEFAULT);

// Insertion dans la base de données
try {
    $stmt = $pdo->prepare("INSERT INTO utilisateurs (nom, prenom, email, genre, age, niveau, mot_de_passe) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([$nom, $prenom, $email, $genre, $age, $niveau, $hashed_password]);
    
    // Récupération de l'utilisateur créé
    $user_id = $pdo->lastInsertId();
    $stmt = $pdo->prepare("SELECT * FROM utilisateurs WHERE id = ?");
    $stmt->execute([$user_id]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // Connexion automatique après inscription
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_nom'] = $user['nom'];
    $_SESSION['user_prenom'] = $user['prenom'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['user_niveau'] = $user['niveau'];
    $_SESSION['user_genre'] = $user['genre'];
    $_SESSION['user_age'] = $user['age'];
    
    echo json_encode([
        'success' => true, 
        'message' => 'Inscription réussie ! Bienvenue ' . $prenom . ' ' . $nom,
        'user' => [
            'id' => $user['id'],
            'nom' => $user['nom'],
            'prenom' => $user['prenom'],
            'email' => $user['email'],
            'niveau' => $user['niveau'],
            'genre' => $user['genre'],
            'age' => $user['age']
        ]
    ]);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Erreur lors de l\'inscription: ' . $e->getMessage()]);
}
?>