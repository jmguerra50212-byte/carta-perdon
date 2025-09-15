// Configuración inicial
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupEventListeners();
    createFloatingParticles();
});

// Inicializar animaciones
function initializeAnimations() {
    // Animación de entrada para la carta
    const letter = document.querySelector('.letter');
    letter.style.opacity = '0';
    letter.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        letter.style.transition = 'all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        letter.style.opacity = '1';
        letter.style.transform = 'translateY(0)';
    }, 300);
}

// Configurar event listeners
function setupEventListeners() {
    const animateBtn = document.getElementById('animateBtn');
    const heartBtn = document.getElementById('heartBtn');
    const letter = document.querySelector('.letter');
    
    // Botón de animar carta
    animateBtn.addEventListener('click', function() {
        animateLetter();
        createSparkleEffect();
    });
    
    // Botón de enviar amor
    heartBtn.addEventListener('click', function() {
        createHeartRain();
        animateHeartButton();
    });
    
    // Efecto hover en la carta
    letter.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotateX(5deg)';
    });
    
    letter.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateX(0deg)';
    });
    
    // Efecto de escritura en el texto
    typeWriterEffect();
}

// Animación de la carta
function animateLetter() {
    const letter = document.querySelector('.letter');
    const animateBtn = document.getElementById('animateBtn');
    
    // Deshabilitar botón temporalmente
    animateBtn.disabled = true;
    animateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Animando...';
    
    // Agregar clase de animación
    letter.classList.add('animate');
    
    // Efecto de brillo
    setTimeout(() => {
        letter.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 30px rgba(102, 126, 234, 0.5)';
    }, 500);
    
    // Restaurar después de la animación
    setTimeout(() => {
        letter.classList.remove('animate');
        letter.style.boxShadow = '';
        animateBtn.disabled = false;
        animateBtn.innerHTML = '<i class="fas fa-magic"></i> Animar Carta';
    }, 3000);
}

// Crear efecto de brillo
function createSparkleEffect() {
    const letter = document.querySelector('.letter');
    const sparkles = ['✨', '⭐', '💫', '🌟'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'absolute';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.animation = 'sparkleFloat 2s ease-out forwards';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            
            letter.appendChild(sparkle);
            
            // Remover después de la animación
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 2000);
        }, i * 100);
    }
}

// Crear lluvia de corazones
function createHeartRain() {
    const heartsContainer = document.getElementById('heartsContainer');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            heartsContainer.appendChild(heart);
            
            // Remover después de la animación
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 4000);
        }, i * 100);
    }
}

// Animación del botón de corazón
function animateHeartButton() {
    const heartBtn = document.getElementById('heartBtn');
    const originalContent = heartBtn.innerHTML;
    
    heartBtn.innerHTML = '<i class="fas fa-heart fa-beat"></i> ¡Amor Enviado!';
    heartBtn.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a24)';
    
    setTimeout(() => {
        heartBtn.innerHTML = originalContent;
        heartBtn.style.background = '';
    }, 2000);
}

// Efecto de escritura
function typeWriterEffect() {
    const messageTexts = document.querySelectorAll('.message-text');
    
    messageTexts.forEach((text, index) => {
        const originalText = text.textContent;
        text.textContent = '';
        text.style.opacity = '0';
        
        setTimeout(() => {
            text.style.transition = 'opacity 0.5s ease-in-out';
            text.style.opacity = '1';
            typeText(text, originalText, 50);
        }, 1000 + (index * 300));
    });
}

// Función auxiliar para escribir texto
function typeText(element, text, speed) {
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
}

// Crear partículas flotantes adicionales
function createFloatingParticles() {
    const container = document.querySelector('.container');
    
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% de probabilidad
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.background = 'rgba(255, 255, 255, 0.8)';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '100%';
            particle.style.animation = 'floatUp 8s linear forwards';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1';
            
            container.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 8000);
        }
    }, 2000);
}

// Efecto de parallax en el scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {
        const speed = 0.5 + (index * 0.1);
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Efecto de click en la carta
document.querySelector('.letter').addEventListener('click', function(e) {
    const ripple = document.createElement('div');
    const rect = this.getBoundingClientRect();
    const size = 50;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.position = 'absolute';
    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.background = 'rgba(102, 126, 234, 0.3)';
    ripple.style.borderRadius = '50%';
    ripple.style.animation = 'ripple 0.6s ease-out forwards';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '1000';
    
    this.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
});

// Agregar estilos CSS dinámicos para animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleFloat {
        0% {
            opacity: 1;
            transform: translateY(0) scale(0.5);
        }
        50% {
            opacity: 0.8;
            transform: translateY(-20px) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-40px) scale(0.5);
        }
    }
    
    @keyframes floatUp {
        0% {
            opacity: 0;
            transform: translateY(0);
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: translateY(-100vh);
        }
    }
    
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .fa-beat {
        animation: heartbeat 1s ease-in-out infinite;
    }
    
    @keyframes heartbeat {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
    }
`;
document.head.appendChild(style);
