let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }
    slides[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

document.querySelector('.slider-btn.next')?.addEventListener('click', nextSlide);
document.querySelector('.slider-btn.prev')?.addEventListener('click', prevSlide);

setInterval(nextSlide, 5000);


// =====================
// Carousel de Planos com alinhamento certinho
// =====================
const planosSlider = document.querySelector('.planos-slider');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (planosSlider && prevBtn && nextBtn) {
    const planoCards = planosSlider.querySelectorAll('.plano-card');
    let currentPlanoIndex = 0;

    function goToPlano(index) {
        if (!planoCards.length) return;

        // limita entre 0 e último card
        if (index < 0) index = 0;
        if (index > planoCards.length - 1) index = planoCards.length - 1;

        currentPlanoIndex = index;
        const card = planoCards[currentPlanoIndex];

        // centraliza o card visível
        const containerWidth = planosSlider.clientWidth;
        const targetLeft = card.offsetLeft - (containerWidth - card.offsetWidth) / 2;

        planosSlider.scrollTo({
            left: targetLeft,
            behavior: 'smooth',
        });

        updateButtons();
    }

    function scrollPrev() {
        goToPlano(currentPlanoIndex - 1);
    }

    function scrollNext() {
        goToPlano(currentPlanoIndex + 1);
    }

    prevBtn.addEventListener('click', scrollPrev);
    nextBtn.addEventListener('click', scrollNext);

    // Se o usuário arrastar no touch, atualizamos o índice baseando na posição
    function syncIndexWithScroll() {
        if (!planoCards.length) return;

        let closestIndex = 0;
        let smallestDiff = Infinity;

        planoCards.forEach((card, i) => {
            const cardCenter = card.offsetLeft + card.offsetWidth / 2;
            const viewCenter = planosSlider.scrollLeft + planosSlider.clientWidth / 2;
            const diff = Math.abs(cardCenter - viewCenter);

            if (diff < smallestDiff) {
                smallestDiff = diff;
                closestIndex = i;
            }
        });

        currentPlanoIndex = closestIndex;
        updateButtons();
    }

    function updateButtons() {
        prevBtn.disabled = currentPlanoIndex === 0;
        nextBtn.disabled = currentPlanoIndex === planoCards.length - 1;
    }

    planosSlider.addEventListener('scroll', () => {
        // pequeno debounce visual, mas simples o suficiente
        window.clearTimeout(planosSlider._syncTimeout);
        planosSlider._syncTimeout = setTimeout(syncIndexWithScroll, 80);
    });

    window.addEventListener('resize', () => goToPlano(currentPlanoIndex));

    // começa no primeiro card
    goToPlano(0);
}


// =====================
// Menu Mobile
// =====================
const mobileBtn = document.querySelector('.mobile-menu-btn');
const menu = document.querySelector('.menu');

mobileBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});
