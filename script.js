class StateFlagQuiz {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.totalQuestions = 10;
        this.questions = [];
        this.userAnswers = [];
        this.hintUsed = false;
        
        this.initializeElements();
        this.setupEventListeners();
        this.startNewGame();
    }

    initializeElements() {
        this.scoreElement = document.getElementById('score');
        this.currentQuestionElement = document.getElementById('current-question');
        this.totalQuestionsElement = document.getElementById('total-questions');
        this.flagImage = document.getElementById('flag-image');
        this.loading = document.getElementById('loading');
        this.optionsContainer = document.getElementById('options');
        this.nextBtn = document.getElementById('next-btn');
        this.hintBtn = document.getElementById('hint-btn');
        this.hintElement = document.getElementById('hint');
        this.hintText = document.getElementById('hint-text');
        this.progressBar = document.getElementById('progress');
        this.gameScreen = document.getElementById('game-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.finalScore = document.getElementById('final-score');
        this.finalTotal = document.getElementById('final-total');
        this.performanceMessage = document.getElementById('performance-message');
        this.resultsDetails = document.getElementById('results-details');
        this.restartBtn = document.getElementById('restart-btn');
    }

    setupEventListeners() {
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.hintBtn.addEventListener('click', () => this.showHint());
        this.restartBtn.addEventListener('click', () => this.startNewGame());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '4') {
                const optionIndex = parseInt(e.key) - 1;
                const options = document.querySelectorAll('.option');
                if (options[optionIndex] && !options[optionIndex].classList.contains('disabled')) {
                    this.selectOption(optionIndex);
                }
            } else if (e.key === 'Enter' && this.nextBtn.style.display !== 'none') {
                this.nextQuestion();
            } else if (e.key === 'h' || e.key === 'H') {
                this.showHint();
            }
        });
    }

    startNewGame() {
        this.currentQuestion = 0;
        this.score = 0;
        this.questions = this.generateQuestions();
        this.userAnswers = [];
        
        this.gameScreen.style.display = 'block';
        this.resultsScreen.style.display = 'none';
        
        this.updateUI();
        this.loadQuestion();
    }

    generateQuestions() {
        // Shuffle the flags array and take the first 'totalQuestions' items
        const shuffled = [...stateFlags].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, this.totalQuestions).map(flag => {
            // Generate 3 wrong answers
            const wrongAnswers = stateFlags
                .filter(f => f.state !== flag.state)
                .sort(() => Math.random() - 0.5)
                .slice(0, 3)
                .map(f => f.state);
            
            // Combine correct and wrong answers, then shuffle
            const options = [flag.state, ...wrongAnswers].sort(() => Math.random() - 0.5);
            
            return {
                ...flag,
                options: options,
                correctAnswer: flag.state
            };
        });
    }

    loadQuestion() {
        if (this.currentQuestion >= this.totalQuestions) {
            this.showResults();
            return;
        }

        const question = this.questions[this.currentQuestion];
        this.hintUsed = false;
        
        // Show loading state
        this.loading.style.display = 'block';
        this.flagImage.style.display = 'none';
        
        // Load flag image
        this.flagImage.onload = () => {
            this.loading.style.display = 'none';
            this.flagImage.style.display = 'block';
        };
        
        this.flagImage.onerror = () => {
            this.loading.style.display = 'none';
            this.flagImage.style.display = 'block';
            this.flagImage.alt = 'Flag could not be loaded';
        };
        
        this.flagImage.src = question.flag;
        
        // Generate options
        this.generateOptions(question.options);
        
        // Reset UI state
        this.nextBtn.style.display = 'none';
        this.hintElement.style.display = 'none';
        this.hintBtn.disabled = false;
        
        this.updateUI();
    }

    generateOptions(options) {
        this.optionsContainer.innerHTML = '';
        
        options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => this.selectOption(index));
            
            // Add keyboard hint
            const keyHint = document.createElement('span');
            keyHint.style.opacity = '0.6';
            keyHint.style.fontSize = '0.8em';
            keyHint.textContent = ` (${index + 1})`;
            optionElement.appendChild(keyHint);
            
            this.optionsContainer.appendChild(optionElement);
        });
    }

    selectOption(selectedIndex) {
        const options = document.querySelectorAll('.option');
        const question = this.questions[this.currentQuestion];
        const selectedAnswer = question.options[selectedIndex];
        const isCorrect = selectedAnswer === question.correctAnswer;
        
        // Disable all options
        options.forEach(option => option.classList.add('disabled'));
        
        // Highlight correct and incorrect answers
        options.forEach((option, index) => {
            const optionText = question.options[index];
            if (optionText === question.correctAnswer) {
                option.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                option.classList.add('incorrect');
            }
        });
        
        // Update score
        if (isCorrect) {
            this.score++;
            this.scoreElement.textContent = this.score;
        }
        
        // Store user answer
        this.userAnswers.push({
            question: question,
            selectedAnswer: selectedAnswer,
            isCorrect: isCorrect,
            hintUsed: this.hintUsed
        });
        
        // Show next button
        this.nextBtn.style.display = 'block';
        this.hintBtn.disabled = true;
        
        // Auto-advance after 2 seconds if it's the last question
        if (this.currentQuestion === this.totalQuestions - 1) {
            setTimeout(() => {
                if (this.nextBtn.style.display !== 'none') {
                    this.nextQuestion();
                }
            }, 2000);
        }
    }

    showHint() {
        if (this.hintUsed) return;
        
        const question = this.questions[this.currentQuestion];
        this.hintText.textContent = question.hint;
        this.hintElement.style.display = 'block';
        this.hintUsed = true;
        this.hintBtn.disabled = true;
    }

    nextQuestion() {
        this.currentQuestion++;
        this.loadQuestion();
    }

    updateUI() {
        this.currentQuestionElement.textContent = this.currentQuestion + 1;
        this.totalQuestionsElement.textContent = this.totalQuestions;
        
        const progress = ((this.currentQuestion) / this.totalQuestions) * 100;
        this.progressBar.style.width = `${progress}%`;
    }

    showResults() {
        this.gameScreen.style.display = 'none';
        this.resultsScreen.style.display = 'block';
        
        this.finalScore.textContent = this.score;
        this.finalTotal.textContent = this.totalQuestions;
        
        // Calculate percentage
        const percentage = (this.score / this.totalQuestions) * 100;
        
        // Show performance message
        let message, className;
        if (percentage >= 90) {
            message = "🏆 Excellent! You're a state flag expert!";
            className = "performance-excellent";
        } else if (percentage >= 70) {
            message = "👏 Great job! You know your state flags well!";
            className = "performance-good";
        } else if (percentage >= 50) {
            message = "👍 Not bad! Keep practicing to improve your score.";
            className = "performance-average";
        } else {
            message = "📚 Keep studying! State flags can be tricky to learn.";
            className = "performance-poor";
        }
        
        this.performanceMessage.textContent = message;
        this.performanceMessage.className = `performance-message ${className}`;
        
        // Show detailed results
        this.showDetailedResults();
    }

    showDetailedResults() {
        this.resultsDetails.innerHTML = '<h3>Detailed Results:</h3>';
        
        this.userAnswers.forEach((answer, index) => {
            const resultItem = document.createElement('div');
            resultItem.className = `result-item ${answer.isCorrect ? 'correct' : 'incorrect'}`;
            
            resultItem.innerHTML = `
                <img src="${answer.question.flag}" alt="${answer.question.correctAnswer}" class="result-flag">
                <div class="result-text">
                    <strong>Q${index + 1}: ${answer.question.correctAnswer}</strong><br>
                    Your answer: ${answer.selectedAnswer}
                    ${answer.hintUsed ? ' (hint used)' : ''}
                </div>
                <div class="result-icon">
                    ${answer.isCorrect ? '✅' : '❌'}
                </div>
            `;
            
            this.resultsDetails.appendChild(resultItem);
        });
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new StateFlagQuiz();
});
