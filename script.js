class InteractivMenu {
    constructor() {
        this.menuBtn = document.getElementById('menuBtn');
        this.menuBg = document.getElementById('menuBg');
        this.navigation = document.getElementById('nav');
        this.isOpen = false;
        this.init();
    }
    init() {
        this.bindEvent();
        this.createParticles();
    }
    bindEvent() {};
    // Метод частиц для фона
    createParticles() {
        for(let i = 0; i < 20; i++) {
            const particle = document.createElement('figure');
            particle.className = 'particle';
            particle.style.cssText = `
            position: fixed;
            width: 15px;
            height: 15px;
            background: rgba(255, 255, 255, ${Math.random() * .3 + .1});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 1;
            `;
            document.body.appendChild(particle);
            this.animateParticle(particle);
        };
    };
    animateParticle(particle) {
        const duration = Math.random() * 10 + 5;
        particle.animate(
            [
                { transform: 'translate(0, 0)', opacity: particle.style.opacity },
                { transform: 'translate(100px, 50px)', opacity: '.1' },
            ],
            {
                duration: duration * 1000,
                iterations: Infinity,
                direction: 'alternate',
                easing: 'ease-in-out',
            }
        )
    }
};
document.addEventListener('DOMContentLoaded', () => {
    new InteractivMenu();
});