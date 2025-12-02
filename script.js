// Fullscreen Scroll Navigation with Keyboard Controls
class FullscreenScroll {
    constructor() {
        this.sections = document.querySelectorAll('.fullscreen-section');
        this.currentSection = 0;
        this.isScrolling = false;
        this.scrollDelay = 800; // milliseconds between scroll actions

        this.init();
    }

    init() {
        // Add keyboard event listeners
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        // Track scroll position to update current section
        const container = document.querySelector('.scroll-container');
        container.addEventListener('scroll', () => this.updateCurrentSection());

        // Optional: Add mouse wheel support with debouncing
        let wheelTimeout;
        container.addEventListener('wheel', (e) => {
            if (this.isScrolling) return;

            clearTimeout(wheelTimeout);
            wheelTimeout = setTimeout(() => {
                if (e.deltaY > 0) {
                    this.scrollToNext();
                } else if (e.deltaY < 0) {
                    this.scrollToPrevious();
                }
            }, 50);
        }, { passive: true });
    }

    handleKeyPress(e) {
        // Prevent default for arrow keys
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
        }

        if (this.isScrolling) return;

        switch(e.key) {
            case 'ArrowDown':
            case 'ArrowRight':
                this.scrollToNext();
                break;
            case 'ArrowUp':
            case 'ArrowLeft':
                this.scrollToPrevious();
                break;
            case 'Home':
                this.scrollToSection(0);
                break;
            case 'End':
                this.scrollToSection(this.sections.length - 1);
                break;
        }
    }

    scrollToNext() {
        if (this.currentSection < this.sections.length - 1) {
            this.scrollToSection(this.currentSection + 1);
        }
    }

    scrollToPrevious() {
        if (this.currentSection > 0) {
            this.scrollToSection(this.currentSection - 1);
        }
    }

    scrollToSection(index) {
        if (index < 0 || index >= this.sections.length) return;

        this.isScrolling = true;
        this.currentSection = index;

        // Scroll to the section
        this.sections[index].scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        // Reset scrolling flag after delay
        setTimeout(() => {
            this.isScrolling = false;
        }, this.scrollDelay);
    }

    updateCurrentSection() {
        const container = document.querySelector('.scroll-container');
        const scrollPosition = container.scrollTop;
        const windowHeight = window.innerHeight;

        // Determine which section is currently in view
        this.sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPosition >= sectionTop - windowHeight / 2 &&
                scrollPosition < sectionBottom - windowHeight / 2) {
                this.currentSection = index;
            }
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FullscreenScroll();

    // Hide navigation hint after a few seconds
    setTimeout(() => {
        const hint = document.querySelector('.nav-hint');
        if (hint) {
            hint.style.transition = 'opacity 1s';
            hint.style.opacity = '0';
            setTimeout(() => hint.remove(), 1000);
        }
    }, 5000);
});
