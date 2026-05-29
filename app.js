// Gerenciador de navegação do menu
document.addEventListener('DOMContentLoaded', function() {
    const menuButtons = document.querySelectorAll('.menu-btn');
    const sections = document.querySelectorAll('.section');

    menuButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            
            // Remove classe active de todos os botões e seções
            menuButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Adiciona classe active ao botão clicado e sua seção correspondente
            this.classList.add('active');
            document.getElementById(sectionId).classList.add('active');
            
            // Dispõe novamente o canvas p5.js quando a seção home é ativada
            if (sectionId === 'home' && typeof p5Instance !== 'undefined') {
                setTimeout(() => {
                    if (p5Instance && p5Instance.windowResized) {
                        p5Instance.windowResized();
                    }
                }, 100);
            }
        });
    });

    // Adiciona efeito de scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Animação ao carregar a página
    console.log('🤠 Bem-vindo ao Velho Oeste! 🌵');
    console.log('Projeto desenvolvido com p5.js');
});

// Função para adicionar mais interatividade
function addHoverEffect() {
    const cards = document.querySelectorAll('.info-card, .gallery-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Executar efeitos ao carregar
addHoverEffect();