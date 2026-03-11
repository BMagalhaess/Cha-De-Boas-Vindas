// script.js - Página animada para o chá do Mathias

// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    
    // Elementos que serão animados
    const title = document.querySelector('.title');
    const subtitle = document.querySelector('.subtitle');
    const icon = document.querySelector('.icon-baby');
    const button = document.getElementById('redirectButton');
    const hearts = document.querySelectorAll('.divider-heart');
    
    // URL de redirecionamento (SUBSTITUA PELO SEU LINK FUTURAMENTE)
    const REDIRECT_URL = 'https://chadeboasvindosmathias.listaideal.com.br/pt';
    
    // Animação de entrada suave para elementos
    if (title) {
        title.style.opacity = '0';
        title.style.animation = 'fadeInUp 0.8s ease forwards';
    }
    
    if (subtitle) {
        subtitle.style.opacity = '0';
        subtitle.style.animation = 'fadeInUp 0.8s ease 0.2s forwards';
    }
    
    if (icon) {
        icon.style.animation = 'bounce 3s infinite ease-in-out, fadeIn 1s ease';
    }
    
    // Função para redirecionamento
    function redirectToLink() {
        // Efeito visual antes do redirecionamento
        button.style.transform = 'scale(0.95)';
        button.style.opacity = '0.8';
        
        // Feedback visual
        button.innerHTML = '<span>Redirecionando...</span>';
        
        // Pequeno atraso para dar tempo de ver o feedback
        setTimeout(() => {
            window.location.href = REDIRECT_URL;
        }, 300);
    }
    
    // Adiciona evento de clique ao botão
    if (button) {
        button.addEventListener('click', redirectToLink);
        
        // Efeito de hover mais suave
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }
    
    // Animação dos corações pulsantes
    hearts.forEach((heart, index) => {
        heart.style.animation = `pulse 2s ${index * 0.3}s infinite`;
    });
    
    // Efeito de partículas suaves ao mover o mouse (opcional, para mais magia)
    document.addEventListener('mousemove', function(e) {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        // Pequeno movimento parallax nos elementos flutuantes
        const clouds = document.querySelectorAll('.cloud');
        clouds.forEach((cloud, i) => {
            const speed = (i + 1) * 10;
            const moveX = (x - 0.5) * speed;
            const moveY = (y - 0.5) * speed;
            cloud.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
    
    // Mostra mensagem de boas-vindas no console (para desenvolvedores)
    console.log('💙 Bem-vindo à página do Mathias!');
    console.log('🔗 Link de redirecionamento configurado para:', REDIRECT_URL);
    
    // Verifica se a URL foi alterada (aviso amigável)
    if (REDIRECT_URL === 'https://www.exemplo.com/lista-do-mathias') {
        console.warn('⚠️ Lembre-se de alterar o REDIRECT_URL no script.js para o seu link real!');
    }
});

// Animações extras definidas via JS (para garantir compatibilidade)
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);