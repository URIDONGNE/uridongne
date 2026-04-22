/* js/main.js */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Header Scroll Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for Fade-In-Up Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // 3. Category Tab Filtering
    const tabBtns = document.querySelectorAll('.tab-btn');
    const programCards = document.querySelectorAll('.program-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const targetCategory = btn.getAttribute('data-target');

            // Filter cards
            programCards.forEach(card => {
                // Reset animation class so it triggers again
                card.classList.remove('visible');
                card.style.display = 'none';

                if (targetCategory === 'all' || card.getAttribute('data-category') === targetCategory) {
                    card.style.display = 'block';
                    // Slight delay to allow display:block to apply before animating opacity
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, 50);
                }
            });
        });
    });

    // 4. Modal Logic
    const modal = document.getElementById('programModal');
    const modalCloseBtn = document.querySelector('.modal-close');
    const modalImg = document.getElementById('modalImg');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    
    const detailBtns = document.querySelectorAll('.btn-detail');

    detailBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.program-card');
            
            // Get data from card
            const imgEl = card.querySelector('img');
            const catEl = card.querySelector('.category-name');
            const titleEl = card.querySelector('.program-title');
            const descEl = card.querySelector('.program-desc');

            // Populate modal
            modalImg.src = imgEl.src;
            modalCategory.textContent = catEl.textContent;
            modalTitle.textContent = titleEl.textContent;
            modalDesc.textContent = descEl.textContent;

            // Show modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    // Close Modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    modalCloseBtn.addEventListener('click', closeModal);

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // 5. Mobile Menu Toggle (Basic setup)
    const menuToggle = document.querySelector('.menu-toggle');
    menuToggle.addEventListener('click', () => {
        alert('모바일 메뉴 오픈 기능은 추가 구현이 필요합니다.');
    });
});
