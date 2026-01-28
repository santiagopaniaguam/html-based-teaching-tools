document.addEventListener('DOMContentLoaded', () => {
    const pyramidLevels = document.querySelectorAll('.pyramid-level');
    const infoBox = document.querySelector('.info-box p');

    let selectedLevel = null;

    pyramidLevels.forEach((level, index) => {
        level.addEventListener('click', () => {
            const method = level.querySelector('.method').textContent;
            const percentage = level.querySelector('.percentage').textContent;
            const tooltip = level.querySelector('.tooltip').textContent;

            if (selectedLevel === level) {
                level.classList.remove('selected');
                selectedLevel = null;
                resetInfoBox();
            } else {
                if (selectedLevel) {
                    selectedLevel.classList.remove('selected');
                }

                level.classList.add('selected');
                selectedLevel = level;

                updateInfoBox(method, percentage, tooltip);
                createParticles(level);
            }
        });

        level.addEventListener('mouseenter', () => {
            const retention = level.dataset.retention;
            animateRetentionBar(level, retention);
        });
    });

    function updateInfoBox(method, percentage, description) {
        infoBox.innerHTML = `<strong>${method}</strong>: ${percentage} retention rate<br><em>${description}</em>`;
        infoBox.style.fontSize = '1.1rem';
    }

    function resetInfoBox() {
        infoBox.innerHTML = 'Hover over each level to learn more about different learning methods';
        infoBox.style.fontSize = '1rem';
    }

    function animateRetentionBar(level, retention) {
        const bar = document.createElement('div');
        bar.className = 'retention-bar';
        bar.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            height: 4px;
            width: 0;
            background: rgba(255, 255, 255, 0.8);
            transition: width 0.5s ease-out;
        `;

        const existingBar = level.querySelector('.retention-bar');
        if (existingBar) {
            existingBar.remove();
        }

        level.appendChild(bar);

        setTimeout(() => {
            bar.style.width = retention + '%';
        }, 10);

        level.addEventListener('mouseleave', () => {
            setTimeout(() => {
                if (bar.parentNode) {
                    bar.remove();
                }
            }, 500);
        }, { once: true });
    }

    function createParticles(level) {
        const rect = level.getBoundingClientRect();
        const particleCount = 15;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const size = Math.random() * 6 + 3;
            const startX = rect.left + rect.width / 2;
            const startY = rect.top + rect.height / 2;
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = Math.random() * 50 + 30;
            const endX = startX + Math.cos(angle) * velocity;
            const endY = startY + Math.sin(angle) * velocity;

            particle.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                background: rgba(255, 255, 255, 0.8);
                border-radius: 50%;
                pointer-events: none;
                left: ${startX}px;
                top: ${startY}px;
                z-index: 1000;
            `;

            document.body.appendChild(particle);

            particle.animate([
                {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 800,
                easing: 'cubic-bezier(0, .9, .57, 1)'
            }).onfinish = () => {
                particle.remove();
            };
        }
    }

    const style = document.createElement('style');
    style.textContent = `
        .selected {
            animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
            0%, 100% {
                transform: scale(1.05) translateY(-5px);
            }
            50% {
                transform: scale(1.08) translateY(-8px);
            }
        }
    `;
    document.head.appendChild(style);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    pyramidLevels.forEach(level => {
        observer.observe(level);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && selectedLevel) {
            selectedLevel.classList.remove('selected');
            selectedLevel = null;
            resetInfoBox();
        }
    });

    console.log('%c🎓 Learning Pyramid App Loaded! ', 'background: #667eea; color: #fff; padding: 10px; font-size: 16px; border-radius: 5px;');
    console.log('Click on any pyramid level to select it and see particle effects!');
    console.log('Press ESC to deselect');
});
