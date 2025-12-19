// Gestion du modal
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('loginModal');
    const openModalBtn = document.getElementById('openLoginModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const heroLoginBtn = document.getElementById('heroLoginBtn');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Ouvrir le modal depuis le header
    openModalBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal();
    });

    // Ouvrir le modal depuis le bouton hero
    heroLoginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal();
    });

    // Fonction pour ouvrir le modal
    function openModal() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Fermer le modal
    closeModalBtn.addEventListener('click', function() {
        closeModal();
    });

    // Fonction pour fermer le modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Fermer le modal en cliquant en dehors
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Gestion des onglets
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Désactiver tous les onglets
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Activer l'onglet courant
            this.classList.add('active');
            document.getElementById(tabId + '-tab').classList.add('active');
        });
    });

    // Gestion du formulaire de connexion
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // Gestion du formulaire d'inscription
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegister();
        });
    }

    // Fonction pour obtenir la page de redirection selon le niveau
    function getRedirectPageByNiveau(niveau) {
        if (niveau === 'bepc') {
            return '../FN/Accueil.html';
        } else if (niveau === 'bac_A1' || niveau === 'bac_A2' || 
                   niveau === 'bac_C' || niveau === 'bac_D') {
            return '../home_terminal_supercoach-main/index.html';
        } else {
            return '../FN/Accueil.html';
        }
    }

    // Fonction de connexion (sans PHP)
    function handleLogin() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const messageDiv = document.getElementById('login-message');
        
        // Validation basique
        if (!email || !password) {
            showMessage(messageDiv, 'Veuillez remplir tous les champs', 'error');
            return;
        }
        
        // Simulation de connexion réussie
        showMessage(messageDiv, 'Connexion réussie ! Redirection...', 'success');
        
        // Créer des données utilisateur
        const userData = {
            email: email,
            nom: "Utilisateur",
            prenom: email.split('@')[0], // Prend le nom avant @
            niveau: 'bac_A1', // Par défaut
            genre: 'masculin',
            age: 18
        };
        
        // Demander le niveau pour savoir où rediriger
        const niveau = prompt("Pour quel niveau souhaitez-vous accéder ?\n\nEntrez:\n- 'bepc' pour BEPC\n- 'bac' pour BAC");
        
        if (niveau) {
            if (niveau.toLowerCase().includes('bepc')) {
                userData.niveau = 'bepc';
            } else if (niveau.toLowerCase().includes('bac')) {
                userData.niveau = 'bac_A1';
            }
            
            // Stocker les données dans localStorage
            localStorage.setItem('userData', JSON.stringify(userData));
            
            // Redirection selon le niveau
            const redirectPage = getRedirectPageByNiveau(userData.niveau);
            
            setTimeout(() => {
                closeModal();
                window.location.href = redirectPage;
            }, 1500);
        }
    }

    // Fonction d'inscription (sans PHP)
    function handleRegister() {
        const nom = document.getElementById('nom').value;
        const prenom = document.getElementById('prenom').value;
        const email = document.getElementById('register-email').value;
        const genre = document.getElementById('genre').value;
        const age = document.getElementById('age').value;
        const niveau = document.getElementById('niveau').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const messageDiv = document.getElementById('register-message');
        
        // Validation
        if (!nom || !prenom || !email || !genre || !age || !niveau || !password || !confirmPassword) {
            showMessage(messageDiv, 'Veuillez remplir tous les champs', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showMessage(messageDiv, 'Les mots de passe ne correspondent pas', 'error');
            return;
        }
        
        if (password.length < 6) {
            showMessage(messageDiv, 'Le mot de passe doit contenir au moins 6 caractères', 'error');
            return;
        }
        
        if (age < 10 || age > 30) {
            showMessage(messageDiv, 'L\'âge doit être compris entre 10 et 30 ans', 'error');
            return;
        }
        
        // Simulation d'inscription réussie
        showMessage(messageDiv, 'Inscription réussie ! Redirection...', 'success');
        
        // Stocker les données utilisateur dans localStorage
        const userData = {
            nom: nom,
            prenom: prenom,
            email: email,
            genre: genre,
            age: age,
            niveau: niveau
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Redirection selon le niveau sélectionné
        const redirectPage = getRedirectPageByNiveau(niveau);
        
        setTimeout(() => {
            closeModal();
            window.location.href = redirectPage;
        }, 1500);
    }

    // Fonction pour afficher les messages
    function showMessage(element, message, type) {
        element.textContent = message;
        element.className = `message ${type}`;
    }

    // Menu mobile
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
        
        // Fermer le menu quand on clique sur un lien
        document.querySelectorAll('.main-nav a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });
    }

    // Gestion du formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Message envoyé! Nous vous répondrons bientôt.');
            this.reset();
        });
    }
});