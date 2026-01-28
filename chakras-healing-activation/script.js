// Chakra navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const chakraButtons = document.querySelectorAll('.chakra-btn');
    const chakraSections = document.querySelectorAll('.chakra-section');

    // Audio context for tone generation
    let audioContext = null;
    let currentOscillator = null;
    let currentGainNode = null;

    // Initialize audio context on first user interaction
    function initAudioContext() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        return audioContext;
    }

    // Play pure tone at specified frequency
    function playTone(frequency, duration = 5000) {
        const context = initAudioContext();

        // Stop any currently playing tone
        stopTone();

        // Create oscillator (tone generator)
        currentOscillator = context.createOscillator();
        currentOscillator.type = 'sine'; // Pure tone
        currentOscillator.frequency.setValueAtTime(frequency, context.currentTime);

        // Create gain node for volume control
        currentGainNode = context.createGain();
        currentGainNode.gain.setValueAtTime(0, context.currentTime);
        currentGainNode.gain.linearRampToValueAtTime(0.15, context.currentTime + 0.1); // Fade in

        // Connect nodes
        currentOscillator.connect(currentGainNode);
        currentGainNode.connect(context.destination);

        // Start the tone
        currentOscillator.start(context.currentTime);

        // Schedule fade out and stop
        currentGainNode.gain.linearRampToValueAtTime(0, context.currentTime + duration / 1000 - 0.1);
        currentOscillator.stop(context.currentTime + duration / 1000);

        // Clear references after stopping
        currentOscillator.onended = function() {
            currentOscillator = null;
            currentGainNode = null;
        };
    }

    // Stop currently playing tone
    function stopTone() {
        if (currentOscillator) {
            currentGainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.1);
            currentOscillator.stop(audioContext.currentTime + 0.1);
            currentOscillator = null;
            currentGainNode = null;
        }
    }

    // Add event listeners to play tone buttons
    const playToneButtons = document.querySelectorAll('.play-tone-btn');
    playToneButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering parent elements
            const frequency = parseInt(this.getAttribute('data-frequency'));

            if (this.classList.contains('playing')) {
                // Stop the tone
                stopTone();
                this.textContent = 'Play Tone';
                this.classList.remove('playing');
            } else {
                // Stop any other playing tones and reset their buttons
                playToneButtons.forEach(btn => {
                    btn.textContent = 'Play Tone';
                    btn.classList.remove('playing');
                });

                // Play the new tone
                playTone(frequency);
                this.textContent = 'Stop Tone';
                this.classList.add('playing');

                // Auto-reset after 5 seconds
                setTimeout(() => {
                    this.textContent = 'Play Tone';
                    this.classList.remove('playing');
                }, 5000);
            }
        });
    });

    // Show root chakra by default
    document.getElementById('root').classList.add('active');
    document.querySelector('[data-chakra="root"]').classList.add('active');

    // Add click event to each button
    chakraButtons.forEach(button => {
        button.addEventListener('click', function() {
            const chakraId = this.getAttribute('data-chakra');

            // Remove active class from all buttons and sections
            chakraButtons.forEach(btn => btn.classList.remove('active'));
            chakraSections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked button and corresponding section
            this.classList.add('active');
            document.getElementById(chakraId).classList.add('active');

            // Smooth scroll to content
            document.getElementById(chakraId).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Add hover effects for content cards
    const contentCards = document.querySelectorAll('.content-card');
    contentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderLeft = '4px solid #667eea';
        });

        card.addEventListener('mouseleave', function() {
            this.style.borderLeft = 'none';
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const activeButton = document.querySelector('.chakra-btn.active');
        const buttons = Array.from(chakraButtons);
        const currentIndex = buttons.indexOf(activeButton);

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % buttons.length;
            buttons[nextIndex].click();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevIndex = (currentIndex - 1 + buttons.length) % buttons.length;
            buttons[prevIndex].click();
        }
    });
});
