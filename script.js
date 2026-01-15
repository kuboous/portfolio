document.addEventListener('DOMContentLoaded', () => {

    // --- 1. EFEKT NAČTENÍ STRÁNKY ---
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 50);


    // --- 2. LIGHTBOX (Zvětšování obrázků) ---
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("expandedImg");
    const closeBtn = document.querySelector(".close-btn");

    // Kliknutí na obrázek (delegování události)
    document.body.addEventListener('click', (e) => {
        // Kontrola, zda klikáme na obrázek uvnitř placeholderu
        if (e.target.tagName === 'IMG' && e.target.closest('.img-placeholder')) {
            if (modal) {
                modal.style.display = "flex";
                modalImg.src = e.target.src;
            }
        }
    });

    // Zavření modalu křížkem
    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }
    // Zavření kliknutím vedle
    if (modal) {
        modal.onclick = (e) => {
            if (e.target === modal) modal.style.display = "none";
        };
    }


    // --- 3. CAROUSEL (Nekonečný Slider) ---
    const wrappers = document.querySelectorAll('.carousel-wrapper');

    wrappers.forEach(wrapper => {
        const track = wrapper.querySelector('.carousel-track');
        const nextBtn = wrapper.querySelector('.next-btn');
        const prevBtn = wrapper.querySelector('.prev-btn');
        //const windowElem = wrapper.querySelector('.carousel-window');

        if (!track || !nextBtn || !prevBtn || track.children.length === 0) return;

        // 1. Získání originálních prvků prvků
        const originalItems = Array.from(track.children);
        const itemCount = originalItems.length;

        // 2. Klonování prvků (pro nekonečný efekt)
        // Přidáme kopie na začátek i na konec
        originalItems.forEach(item => {
            const clone = item.cloneNode(true);
            clone.classList.add('clone-end');
            track.appendChild(clone);
        });

        originalItems.slice().reverse().forEach(item => {
            const clone = item.cloneNode(true);
            clone.classList.add('clone-start');
            track.insertBefore(clone, track.firstChild);
        });

        // Nyní máme: [3, 2, 1] [1, 2, 3] [1, 2, 3] (pro 3 položky)
        // Indexy:     0, 1, 2   3, 4, 5   6, 7, 8
        // "Reálný" start je na indexu 'itemCount' (tedy 3)

        let currentIndex = itemCount;
        let itemWidth = 0;
        let gap = 0;

        // Funkce pro výpočet šířky a nastavení pozice
        const updateDimensions = () => {
            const firstItem = track.querySelector('.project-item');
            if (firstItem) {
                gap = parseInt(window.getComputedStyle(track).gap) || 0;
                itemWidth = firstItem.offsetWidth + gap;

                // Nastavíme počáteční pozici bez animace
                track.style.transition = 'none';
                track.style.transform = `translateX(${-currentIndex * itemWidth}px)`;
            }
        };

        // Spustit hned a při resize
        updateDimensions();
        // Malé zpoždění pro jistotu načtení stylů
        setTimeout(updateDimensions, 100);
        window.addEventListener('resize', updateDimensions);

        let isTransitioning = false;

        const moveCarousel = (direction) => {
            if (isTransitioning) return;
            isTransitioning = true;

            track.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';

            if (direction === 'next') {
                currentIndex++;
            } else {
                currentIndex--;
            }

            track.style.transform = `translateX(${-currentIndex * itemWidth}px)`;
        };

        // Ošetření konce přechodu (JUMP efekt)
        track.addEventListener('transitionend', () => {
            isTransitioning = false;

            // Pokud jsme dojeli na konec (na první klon)
            // Reálné položky jsou na indexech [itemCount] až [2*itemCount - 1]
            // Clones end začínají na [2*itemCount]

            // Konec vpravo -> skok na začátek
            if (currentIndex >= 2 * itemCount) {
                track.style.transition = 'none';
                currentIndex = itemCount; // Reset na první reálný prvek
                track.style.transform = `translateX(${-currentIndex * itemWidth}px)`;
            }

            // Konec vlevo -> skok na konec
            if (currentIndex <= itemCount - 1) {
                track.style.transition = 'none';
                currentIndex = (2 * itemCount) - 1; // Reset na poslední reálný prvek
                track.style.transform = `translateX(${-currentIndex * itemWidth}px)`;
            }
        });

        nextBtn.addEventListener('click', () => moveCarousel('next'));
        prevBtn.addEventListener('click', () => moveCarousel('prev'));

        // --- DOTYKOVÉ OVLÁDÁNÍ (SWIPE) ---
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener('touchmove', (e) => {
            touchEndX = e.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener('touchend', () => {
            if (touchStartX - touchEndX > 50) {
                // Swipe doleva -> Další
                moveCarousel('next');
            }
            if (touchStartX - touchEndX < -50) {
                // Swipe doprava -> Předchozí
                moveCarousel('prev');
            }
        });
    });



    // --- 4. TYPEWRITER EFEKT ---
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
        const skills = ["VIDEOTVORBA", "WEB DESIGN", "GRAFIKA", "FOTOGRAFIE"];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentText = skills[textIndex];

            if (isDeleting) {
                typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50; // Rychlejší mazání
            } else {
                typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100; // Normální rychlost psaní
            }

            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typeSpeed = 2000; // Pauza na konci

                // Přidáme třídu pro plný kurzor (volitelné, pokud bychom chtěli měnit styl)
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % skills.length;
                typeSpeed = 500; // Pauza před novým slovem
            }

            setTimeout(type, typeSpeed);
        }

        // Spustit psaní
        setTimeout(type, 1000); // Počkat vteřinu po načtení
    }


    // --- 5. PARALLAX EFEKT NA MŘÍŽKU ---
    const gridPattern = document.querySelector('.grid-pattern');
    const container = document.querySelector('.grid-container');

    if (gridPattern && container) {
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left; // pozice X v rámci prvku
            const y = e.clientY - rect.top;  // pozice Y v rámci prvku

            // Střed
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Vzdálenost od středu (-1 až 1)
            const moveX = (x - centerX) / centerX;
            const moveY = (y - centerY) / centerY;

            // Posun pozadí (proti pohybu myši = záporná hodnota)
            const shiftX = moveX * -20;
            const shiftY = moveY * -20;

            gridPattern.style.backgroundPosition = `${shiftX}px ${shiftY}px`;
        });

        // Reset při opuštění myši (volitelné, pro jemný návrat)
        container.addEventListener('mouseleave', () => {
            gridPattern.style.transition = 'background-position 0.5s ease';
            gridPattern.style.backgroundPosition = '0 0';
            setTimeout(() => { gridPattern.style.transition = 'none'; }, 500);
        });
    }

});