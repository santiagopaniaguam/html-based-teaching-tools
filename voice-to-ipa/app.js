// Main application logic
class VoiceToIPAApp {
    constructor() {
        this.ipaConverter = new IPAConverter();
        this.recognition = null;
        this.isRecording = false;
        this.transcriptText = '';

        this.initElements();
        this.initSpeechRecognition();
        this.attachEventListeners();
    }

    initElements() {
        this.recordBtn = document.getElementById('recordBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.transcriptElement = document.getElementById('transcriptText');
        this.ipaOutputElement = document.getElementById('ipaOutput');
        this.statusElement = document.getElementById('status');
    }

    initSpeechRecognition() {
        // Check for browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            this.showStatus('Speech recognition is not supported in this browser. Please use Chrome or Edge.', 'error');
            this.recordBtn.disabled = true;
            return;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';

        // Event handlers
        this.recognition.onstart = () => {
            this.isRecording = true;
            this.recordBtn.classList.add('recording');
            this.recordBtn.textContent = 'Recording...';
            this.stopBtn.disabled = false;
            this.showStatus('Listening... Speak now!', 'listening');
        };

        this.recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript + ' ';
                } else {
                    interimTranscript += transcript;
                }
            }

            if (finalTranscript) {
                this.transcriptText += finalTranscript;
                this.updateTranscript();
                this.updateIPA();
            }

            // Show interim results in status
            if (interimTranscript) {
                this.showStatus(`Hearing: "${interimTranscript}"`, 'listening');
            }
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            let errorMessage = 'Error: ';

            switch (event.error) {
                case 'no-speech':
                    errorMessage += 'No speech detected. Please try again.';
                    break;
                case 'audio-capture':
                    errorMessage += 'No microphone found. Please connect a microphone.';
                    break;
                case 'not-allowed':
                    errorMessage += 'Microphone access denied. Please allow microphone access.';
                    break;
                default:
                    errorMessage += event.error;
            }

            this.showStatus(errorMessage, 'error');
        };

        this.recognition.onend = () => {
            this.isRecording = false;
            this.recordBtn.classList.remove('recording');
            this.recordBtn.textContent = 'Start Recording';
            this.stopBtn.disabled = true;

            if (this.transcriptText.trim()) {
                this.showStatus('Recording stopped. Click "Start Recording" to continue.', 'info');
            } else {
                this.hideStatus();
            }
        };
    }

    attachEventListeners() {
        this.recordBtn.addEventListener('click', () => this.startRecording());
        this.stopBtn.addEventListener('click', () => this.stopRecording());
        this.clearBtn.addEventListener('click', () => this.clear());
    }

    startRecording() {
        if (!this.recognition) {
            this.showStatus('Speech recognition not available', 'error');
            return;
        }

        // Don't start if already recording
        if (this.isRecording) {
            this.showStatus('Already recording!', 'info');
            return;
        }

        try {
            this.recognition.start();
        } catch (error) {
            console.error('Error starting recognition:', error);
            this.showStatus('Could not start recording. Please try again.', 'error');
        }
    }

    stopRecording() {
        if (this.recognition && this.isRecording) {
            this.recognition.stop();
        }
    }

    clear() {
        this.transcriptText = '';
        this.updateTranscript();
        this.ipaOutputElement.innerHTML = '';
        this.hideStatus();
    }

    updateTranscript() {
        if (this.transcriptText.trim()) {
            this.transcriptElement.textContent = this.transcriptText.trim();
            this.transcriptElement.classList.remove('empty');
        } else {
            this.transcriptElement.textContent = 'Press "Start Recording" and speak...';
            this.transcriptElement.classList.add('empty');
        }
    }

    updateIPA() {
        const text = this.transcriptText.trim();
        if (!text) {
            this.ipaOutputElement.innerHTML = '';
            return;
        }

        const ipaResults = this.ipaConverter.convertText(text);
        this.renderIPASyllables(ipaResults);
    }

    renderIPASyllables(ipaResults) {
        this.ipaOutputElement.innerHTML = '';

        for (const result of ipaResults) {
            for (let i = 0; i < result.syllables.length; i++) {
                const syllable = result.syllables[i];
                const stress = result.stress[i];

                const syllableBox = document.createElement('div');
                syllableBox.className = 'syllable-box';
                syllableBox.textContent = syllable;

                // Apply stress styling
                if (stress === 1) {
                    syllableBox.classList.add('primary-stress');
                } else if (stress === 2) {
                    syllableBox.classList.add('secondary-stress');
                }

                // Add tooltip with word
                syllableBox.title = `From word: "${result.word}"`;

                this.ipaOutputElement.appendChild(syllableBox);
            }
        }
    }

    showStatus(message, type) {
        this.statusElement.textContent = message;
        this.statusElement.className = `status ${type}`;
        this.statusElement.style.display = 'block';
    }

    hideStatus() {
        this.statusElement.style.display = 'none';
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new VoiceToIPAApp();
});
