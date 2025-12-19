
        // Animation supplémentaire au chargement
        document.addEventListener('DOMContentLoaded', function() {
            // Ajout d'effets sur les boutons au survol
            const buttons = document.querySelectorAll('.subject-button');
            
            buttons.forEach(button => {
                button.addEventListener('mouseenter', function() {
                    const icon = this.querySelector('.subject-icon i');
                    icon.style.transform = 'rotate(360deg)';
                    icon.style.transition = 'transform 0.8s ease';
                });
                
                button.addEventListener('mouseleave', function() {
                    const icon = this.querySelector('.subject-icon i');
                    icon.style.transform = 'rotate(0deg)';
                });
            });
            
            // Animation du titre
            const title = document.querySelector('.welcome-title');
            title.addEventListener('mouseover', function() {
                this.style.transform = 'scale(1.05)';
                this.style.transition = 'transform 0.3s ease';
            });
            
            title.addEventListener('mouseout', function() {
                this.style.transform = 'scale(1)';
            });
        });
   