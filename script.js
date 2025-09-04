// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// FAQ Toggle Functionality
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        faqItems.forEach(faq => faq.classList.remove('active'));
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Game Modal Functionality
const gameCards = document.querySelectorAll('.game-card-full');
const gameModal = document.getElementById('gameModal');
const gameFrame = document.getElementById('gameFrame');
const gameTitle = document.getElementById('gameTitle');
const closeGame = document.getElementById('closeGame');

// Game titles mapping
const gameTitles = {
    'edbbaebf77684e2487c978537a37e5f4': 'Street Hoops',
    '05040a1c4bf5403b94241aff55439297': 'Soccer Legends', 
    '050f03be01934480a7ec1b8b9d2a4057': 'Skate Revolution',
    '9ab793f828274581b717f1471dbc513c': 'Urban Football',
    'ce51ec5132e640b0bae06b129d14bef8': 'Ice Hockey Pro',
    '46e8360b2d194ffabcc00cbb1699e7c8': 'Beach Volleyball'
};

if (gameCards.length > 0) {
    gameCards.forEach(card => {
        const playBtn = card.querySelector('.game-play-btn');
        const gameUrl = card.dataset.gameUrl;
        
        const openGame = () => {
            if (gameUrl) {
                // Extract game ID from URL for title
                const gameId = gameUrl.split('/').slice(-2)[0];
                const title = gameTitles[gameId] || 'Sports Game';
                
                gameTitle.textContent = title;
                gameFrame.src = gameUrl;
                gameModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        };

        playBtn.addEventListener('click', openGame);
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('game-play-btn')) {
                openGame();
            }
        });
    });

    // Close game modal
    const closeModal = () => {
        gameModal.classList.remove('active');
        gameFrame.src = '';
        document.body.style.overflow = 'auto';
    };

    closeGame.addEventListener('click', closeModal);
    
    gameModal.addEventListener('click', (e) => {
        if (e.target === gameModal) {
            closeModal();
        }
    });

    // Close with escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && gameModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add fade-in animation to elements when they come into view
const observeElements = () => {
    const elements = document.querySelectorAll('.game-card, .game-card-full, .stat-card, .faq-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });

    elements.forEach(element => {
        observer.observe(element);
    });
};

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', observeElements);

// Add parallax effect to floating cards
const addParallaxEffect = () => {
    const cards = document.querySelectorAll('.floating-card');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        cards.forEach((card, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            card.style.transform = `translateY(${yPos}px)`;
        });
    });
};

// Initialize parallax effect
if (document.querySelector('.floating-card')) {
    addParallaxEffect();
}

// Add dynamic background effect
const createBackgroundEffect = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '-1';
    canvas.style.pointerEvents = 'none';
    
    document.body.appendChild(canvas);
    
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const particles = [];
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: Math.random() * 2 - 1,
            speedY: Math.random() * 2 - 1,
            opacity: Math.random() * 0.5 + 0.2
        });
    }
    
    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 255, ${particle.opacity})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animate);
    };
    
    animate();
};

// Initialize background effect
createBackgroundEffect();