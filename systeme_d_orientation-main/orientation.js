let currentStep = 1;
let selectedDiploma = '';
let userAnswers = {};
let currentQuestionIndex = 0;

// Base de données statique des filières
const orientationData = {
    BEPC: {
        questions: [
            {
                id: "maths",
                text: "Comment te sens-tu en mathématiques ?",
                options: [
                    { value: 1, text: "Je n'aime pas du tout" },
                    { value: 2, text: "C'est difficile" },
                    { value: 3, text: "Je me débrouille" },
                    { value: 4, text: "J'aime bien" },
                    { value: 5, text: "J'adore ça !" }
                ]
            },
            {
                id: "francais",
                text: "Et en français/littérature ?",
                options: [
                    { value: 1, text: "Je n'aime pas" },
                    { value: 2, text: "C'est compliqué" },
                    { value: 3, text: "Ça va" },
                    { value: 4, text: "J'aime" },
                    { value: 5, text: "Je suis passionné" }
                ]
            },
            {
                id: "sciences",
                text: "Ton intérêt pour les sciences (SVT, Physique) ?",
                options: [
                    { value: 1, text: "Aucun intérêt" },
                    { value: 2, text: "Peu intéressé" },
                    { value: 3, text: "Moyen" },
                    { value: 4, text: "Intéressé" },
                    { value: 5, text: "Très intéressé" }
                ]
            },
            {
                id: "pratique",
                text: "Aimes-tu les travaux pratiques/manuels ?",
                options: [
                    { value: 1, text: "Pas du tout" },
                    { value: 2, text: "Peu" },
                    { value: 3, text: "Moyennement" },
                    { value: 4, text: "Oui" },
                    { value: 5, text: "Beaucoup" }
                ]
            },
            {
                id: "social",
                text: "Aimes-tu travailler en groupe et aider les autres ?",
                options: [
                    { value: 1, text: "Je préfère être seul" },
                    { value: 2, text: "Parfois" },
                    { value: 3, text: "Ça dépend" },
                    { value: 4, text: "J'aime bien" },
                    { value: 5, text: "J'adore collaborer" }
                ]
            }
        ],
        series: [
            {
                id: "A",
                name: "Série A (Lettres)",
                description: "Pour les passionnés de langues, littérature et sciences humaines.",
                icon: "📚",
                competences: ["francais", "social"],
                debouches: ["Enseignement", "Journalisme", "Droit", "Traduction"]
            },
            {
                id: "D",
                name: "Série D (Sciences)",
                description: "Pour ceux qui aiment les mathématiques et les sciences expérimentales.",
                icon: "🔬",
                competences: ["maths", "sciences"],
                debouches: ["Médecine", "Ingénierie", "Recherche", "Architecture"]
            },
            {
                id: "C",
                name: "Série C (Technique)",
                description: "Pour les esprits pratiques et créatifs qui aiment le concret.",
                icon: "⚙️",
                competences: ["pratique", "maths"],
                debouches: ["Génie Civil", "Informatique", "Design", "Industrie"]
            }
        ]
    },
    
    BAC: {
        questions: [
            {
                id: "sante",
                text: "L'idée de travailler dans la santé te plaît-elle ?",
                options: [
                    { value: 1, text: "Pas du tout" },
                    { value: 2, text: "Peu" },
                    { value: 3, text: "Neutre" },
                    { value: 4, text: "Oui" },
                    { value: 5, text: "Beaucoup" }
                ]
            },
            {
                id: "technique",
                text: "Aimes-tu résoudre des problèmes techniques ?",
                options: [
                    { value: 1, text: "Non" },
                    { value: 2, text: "Rarement" },
                    { value: 3, text: "Parfois" },
                    { value: 4, text: "Souvent" },
                    { value: 5, text: "Toujours" }
                ]
            },
            {
                id: "commerce",
                text: "Ton intérêt pour le commerce et la gestion ?",
                options: [
                    { value: 1, text: "Aucun" },
                    { value: 2, text: "Faible" },
                    { value: 3, text: "Moyen" },
                    { value: 4, text: "Important" },
                    { value: 5, text: "Très important" }
                ]
            },
            {
                id: "enseignement",
                text: "Aimerais-tu enseigner ou former des gens ?",
                options: [
                    { value: 1, text: "Non" },
                    { value: 2, text: "Peut-être" },
                    { value: 3, text: "Pourquoi pas" },
                    { value: 4, text: "Oui" },
                    { value: 5, text: "Absolument" }
                ]
            },
            {
                id: "creativite",
                text: "Es-tu créatif et aimes-tu innover ?",
                options: [
                    { value: 1, text: "Pas créatif" },
                    { value: 2, text: "Peu créatif" },
                    { value: 3, text: "Moyen" },
                    { value: 4, text: "Créatif" },
                    { value: 5, text: "Très créatif" }
                ]
            }
        ],
        series: [
            {
                id: "MED",
                name: "Médecine & Santé",
                description: "Filières médicales et paramédicales pour soigner et aider.",
                icon: "🏥",
                competences: ["sante", "social"],
                debouches: ["Médecin", "Infirmier", "Pharmacien", "Kinésithérapeute"]
            },
            {
                id: "ING",
                name: "Ingénierie",
                description: "Filières techniques pour construire et innover.",
                icon: "💻",
                competences: ["technique", "creativite"],
                debouches: ["Ingénieur", "Informaticien", "Architecte", "Électronicien"]
            },
            {
                id: "ECO",
                name: "Économie & Gestion",
                description: "Filières commerciales pour manager et entreprendre.",
                icon: "📈",
                competences: ["commerce", "creativite"],
                debouches: ["Comptable", "Manager", "Entrepreneur", "Banquier"]
            },
            {
                id: "EDU",
                name: "Enseignement",
                description: "Filières éducatives pour transmettre le savoir.",
                icon: "👨‍🏫",
                competences: ["enseignement", "social"],
                debouches: ["Professeur", "Formateur", "Conseiller pédagogique"]
            }
        ]
    }
};

//
// Fonctions anle affichage
//

function showStep(stepNumber) {
    // Masquer toutes les étapes
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Afficher l'étape demandée
    document.getElementById(`step${stepNumber}`).classList.add('active');
    currentStep = stepNumber;
    
    // Mettre à jour la barre de progression
    updateProgressBar();
    
    // Initialiser l'étape si nécessaire
    if (stepNumber === 2) {
        initQuestionnaire();
    } else if (stepNumber === 3) {
        showResults();
    }
}

function updateProgressBar() {
    const progress = (currentStep / 3) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
}

//
// Étape 1: Choix du diplôme
//

function initStep1() {
    const choiceButtons = document.querySelectorAll('.choice-btn');
    
    choiceButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Désélectionner tous les boutons
            choiceButtons.forEach(b => {
                b.classList.remove('active');
            });
            
            // Sélectionner le bouton cliqué
            this.classList.add('active');
            selectedDiploma = this.dataset.diploma;
            
            // Activer le bouton suivant
            document.getElementById('nextToQuestions').disabled = false;
        });
    });
    
    document.getElementById('nextToQuestions').addEventListener('click', function() {
        if (selectedDiploma) {
            showStep(2);
        }
    });
}

//
// Étape 2: Questionnaire
//

function initQuestionnaire() {
    currentQuestionIndex = 0;
    userAnswers = {};
    displayQuestion();
}

function displayQuestion() {
    const questions = orientationData[selectedDiploma].questions;
    const question = questions[currentQuestionIndex];
    
    document.getElementById('questionContainer').innerHTML = `
        <div class="question">
            <h2 class="step-title">Question ${currentQuestionIndex + 1}</h2>
            <p class="question-text">${question.text}</p>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option ${userAnswers[question.id] === option.value ? 'selected' : ''}" 
                         onclick="selectOption(${index})">
                        <input type="radio" name="answer" value="${option.value}" 
                               ${userAnswers[question.id] === option.value ? 'checked' : ''}>
                        <span class="option-label">${option.text}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Mettre à jour le compteur
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = questions.length;
    
    // Mettre à jour les boutons
    updateQuestionButtons();
}

// Fonction globale pour sélectionner une option
window.selectOption = function(optionIndex) {
    const questions = orientationData[selectedDiploma].questions;
    const question = questions[currentQuestionIndex];
    const selectedValue = question.options[optionIndex].value;
    
    // Sauvegarder la réponse
    userAnswers[question.id] = selectedValue;
    
    // Mettre à jour l'affichage
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[optionIndex].classList.add('selected');
    
    // Activer le bouton suivant
    document.getElementById('nextQuestion').disabled = false;
};

function updateQuestionButtons() {
    const questions = orientationData[selectedDiploma].questions;
    const hasAnswer = userAnswers[questions[currentQuestionIndex].id];
    
    document.getElementById('nextQuestion').disabled = !hasAnswer;
    
    // Changer le texte du bouton si c'est la dernière question
    if (currentQuestionIndex === questions.length - 1) {
        document.getElementById('nextQuestion').innerHTML = 'Voir les résultats <span>→</span>';
    } else {
        document.getElementById('nextQuestion').innerHTML = 'Suivant <span>→</span>';
    }
}

//
// Navigation du questionnaire
//

function initStep2Navigation() {
    document.getElementById('prevToDiploma').addEventListener('click', () => {
        showStep(1);
    });
    
    document.getElementById('nextQuestion').addEventListener('click', () => {
        const questions = orientationData[selectedDiploma].questions;
        
        if (currentQuestionIndex < questions.length - 1) {
            // Passer à la question suivante
            currentQuestionIndex++;
            displayQuestion();
        } else {
            // Dernière question : afficher les résultats
            showStep(3);
        }
    });
}

// ==============================================
// Étape 3: Résultats
// ==============================================

function calculateResults() {
    const questions = orientationData[selectedDiploma].questions;
    const series = orientationData[selectedDiploma].series;
    
    // Calculer les scores
    const scores = series.map(serie => {
        let score = 0;
        let matched = 0;
        
        serie.competences.forEach(competence => {
            if (userAnswers[competence]) {
                score += userAnswers[competence];
                matched++;
            }
        });
        
        // Score moyen sur 100
        const avgScore = matched > 0 ? (score / matched) * 20 : 50;
        const finalScore = Math.min(100, Math.round(avgScore));
        
        return {
            ...serie,
            score: finalScore,
            matched: matched
        };
    });
    
    // Trier par score descendant
    return scores.sort((a, b) => b.score - a.score);
}

function showResults() {
    const results = calculateResults();
    const bestResult = results[0];
    
    document.getElementById('resultsContainer').innerHTML = `
        <h2 class="step-title">🎯 Ta meilleure orientation</h2>
        
        <div class="result-card">
            <div class="result-icon">${bestResult.icon}</div>
            <h3 class="result-title">${bestResult.name}</h3>
            <p class="result-description">${bestResult.description}</p>
            <div class="match-score">${bestResult.score}% de correspondance</div>
            
            <div class="result-details">
                <h4>📊 Détails de ton profil :</h4>
                <div class="detail-item">
                    <strong>Correspondance :</strong> ${bestResult.score}% avec tes réponses
                </div>
                <div class="detail-item">
                    <strong>Compétences correspondantes :</strong> ${bestResult.matched}/${bestResult.competences.length}
                </div>
                <div class="detail-item">
                    <strong>Principaux débouchés :</strong> ${bestResult.debouches.join(', ')}
                </div>
            </div>
        </div>
        
        ${results.length > 1 ? `
            <h3 style="margin: 25px 0 15px; color: #2c3e50;">Autres options possibles :</h3>
            ${results.slice(1, 3).map(serie => `
                <div style="background: #f8f9fa; border-radius: 10px; padding: 15px; margin-bottom: 10px;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
                        <span style="font-size: 24px;">${serie.icon}</span>
                        <div>
                            <strong style="color: #2c3e50;">${serie.name}</strong>
                            <div style="color: #6c757d; font-size: 14px;">${serie.score}% de match</div>
                        </div>
                    </div>
                </div>
            `).join('')}
        ` : ''}
        
        <div style="margin-top: 25px; padding: 15px; background: #fff3cd; border-radius: 10px; border: 1px solid #ffeaa7;">
            <strong>💡 Prochaine étape :</strong>
            <p style="margin-top: 5px; color: #856404;">
                Consulte un conseiller d'orientation pour valider ce choix et découvrir 
                les établissements qui proposent cette filière.
            </p>
        </div>
    `;
}

//
// Boutons des résultats
//

function initStep3Buttons() {
    document.getElementById('restartTest').addEventListener('click', () => {
        // Réinitialiser tout
        selectedDiploma = '';
        userAnswers = {};
        currentQuestionIndex = 0;
        
        // Désélectionner les boutons de diplôme
        document.querySelectorAll('.choice-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Désactiver le bouton suivant
        document.getElementById('nextToQuestions').disabled = true;
        
        // Retour à l'étape 1
        showStep(1);
    });
    
    document.getElementById('shareResults').addEventListener('click', () => {
        const results = calculateResults();
        const best = results[0];
        
        const message = `🎓 Résultat d'orientation :\n` +
                      `Je suis fait pour : ${best.name}\n` +
                      `Score : ${best.score}%\n` +
                      `Débouchés : ${best.debouches.slice(0, 2).join(', ')}\n\n` +
                      `⚠️ Résultat indicatif - À confirmer avec un conseiller.`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Mes résultats d\'orientation',
                text: message,
                url: window.location.href
            });
        } else {
            // Copier dans le presse-papier
            navigator.clipboard.writeText(message)
                .then(() => alert('Résultats copiés ! Partage-les avec tes proches.'))
                .catch(() => alert('Message : ' + message));
        }
    });
}

//
// Initialisation de l'application
//

function initApp() {
    // Désactiver le bouton "Commencer" au départ
    document.getElementById('nextToQuestions').disabled = true;
    
    // Initialiser toutes les étapes
    initStep1();
    initStep2Navigation();
    initStep3Buttons();
    
    // Initialiser la barre de progression
    updateProgressBar();
    
    console.log("✅ Système d'orientation initialisé avec succès !");
}

//
// Démarrage de l'application
//

// Attendre que le DOM soit complètement chargé
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    // DOM déjà chargé
    initApp();
}