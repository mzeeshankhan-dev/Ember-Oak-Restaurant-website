/* ===========================================================
   NOIR & GOLD — script.js
   Vanilla JS only (+ Swiper for testimonial carousel)
=========================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------------------------------------------------------
       1. PRELOADER
    --------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => preloader.classList.add('loaded'), 300);
    });
    // Fallback in case 'load' already fired
    if (document.readyState === 'complete') {
        setTimeout(() => preloader.classList.add('loaded'), 300);
    }

    /* ---------------------------------------------------------
       2. CURSOR GLOW (ambient, desktop only)
    --------------------------------------------------------- */
    const cursorGlow = document.getElementById('cursorGlow');
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });
    }

    /* ---------------------------------------------------------
       3. STICKY NAVBAR ON SCROLL
    --------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('[data-nav]');

    const onScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 600) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

        updateActiveNav();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------------------------------------------------------
       4. BACK TO TOP
    --------------------------------------------------------- */
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------------------------------------------------------
       5. MOBILE HAMBURGER MENU
    --------------------------------------------------------- */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileBackdrop = document.getElementById('mobileBackdrop');

    const openMobileMenu = () => {
        hamburger.classList.add('active');
        mobileMenu.classList.add('active');
        mobileBackdrop.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };

    const closeMobileMenu = () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        mobileBackdrop.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', () => {
        const isActive = mobileMenu.classList.contains('active');
        isActive ? closeMobileMenu() : openMobileMenu();
    });

    mobileBackdrop.addEventListener('click', closeMobileMenu);

    document.querySelectorAll('[data-nav-mobile]').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    /* ---------------------------------------------------------
       6. SMOOTH SCROLL + ACTIVE NAV HIGHLIGHT
    --------------------------------------------------------- */

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId.length > 1) {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const offset = 90;
                    window.scrollTo({
                        top: target.offsetTop - offset,
                        behavior: 'smooth',
                    });
                }
            }
        });
    });

    function updateActiveNav() {
        let currentSection = '';
        const scrollPos = window.scrollY + 140;

        sections.forEach((section) => {
            if (scrollPos >= section.offsetTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

    }

    /* ---------------------------------------------------------
       7. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
    --------------------------------------------------------- */
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));

    /* ---------------------------------------------------------
       8. ANIMATED STAT COUNTERS (About section)
    --------------------------------------------------------- */
    const statNums = document.querySelectorAll('.stat-card__num');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach((el) => counterObserver.observe(el));

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1400;
        const startTime = performance.now();

        function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current = Math.round(eased * target);
            el.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    /* ---------------------------------------------------------
       9. MENU DATA + RENDER + FILTER
    --------------------------------------------------------- */
    const menuItems = [
        {
            name: 'Truffle Margherita',
            category: 'pizza',
            desc: 'San Marzano tomato, buffalo mozzarella, fresh basil, black truffle shavings.',
            price: '$24',
            rating: 5,
            img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Smoked Pepperoni Stone-Bake',
            category: 'pizza',
            desc: 'Slow-smoked pepperoni, fior di latte, chili honey drizzle on charred crust.',
            price: '$22',
            rating: 4,
            img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Wagyu Signature Burger',
            category: 'burger',
            desc: 'Dry-aged wagyu patty, smoked cheddar, caramelized onion, truffle aioli.',
            price: '$28',
            rating: 5,
            img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Charcoal Brioche Burger',
            category: 'burger',
            desc: 'Black brioche bun, grilled halloumi, rocket, fig jam, balsamic glaze.',
            price: '$21',
            rating: 4,
            img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Black Truffle Tagliatelle',
            category: 'pasta',
            desc: 'Hand-cut tagliatelle, wild mushroom ragù, shaved black truffle, parmesan.',
            price: '$26',
            rating: 5,
            img: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?q=80&w=687&auto=format&fit=crop',
        },
        {
            name: 'Lobster Linguine',
            category: 'pasta',
            desc: 'Fresh linguine, butter-poached lobster, cherry tomato, white wine bisque.',
            price: '$32',
            rating: 5,
            img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Barrel-Aged Negroni',
            category: 'drinks',
            desc: 'House gin, sweet vermouth, Campari, aged six weeks in charred oak.',
            price: '$16',
            rating: 5,
            img: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Smoked Old Fashioned',
            category: 'drinks',
            desc: 'Bourbon, demerara, bitters, finished tableside with applewood smoke.',
            price: '$18',
            rating: 4,
            img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Dark Chocolate Fondant',
            category: 'desserts',
            desc: 'Molten Valrhona center, gold leaf, vanilla bean ice cream.',
            price: '$14',
            rating: 5,
            img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Burnt Honey Cheesecake',
            category: 'desserts',
            desc: 'Caramelized crust, whipped mascarpone, charred honey glaze.',
            price: '$13',
            rating: 4,
            img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Four Cheese Stone-Bake',
            category: 'pizza',
            desc: 'Gorgonzola, fontina, parmesan, mozzarella, rosemary-infused honey.',
            price: '$23',
            rating: 4,
            img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop',
        },
        {
            name: 'Double Smash Cheeseburger',
            category: 'burger',
            desc: 'Two smashed patties, American cheese, pickles, signature burger sauce.',
            price: '$19',
            rating: 4,
            img: 'https://images.unsplash.com/photo-1551615593-ef5fe247e8f7?q=80&w=600&auto=format&fit=crop',
        },
    ];

    const menuGrid = document.getElementById('menuGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function starString(rating) {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    }

    function renderMenu(filter = 'all') {
        const filtered = filter === 'all'
            ? menuItems
            : menuItems.filter((item) => item.category === filter);

        if (filtered.length === 0) {
            menuGrid.innerHTML = `<p class="menu__empty">No dishes found in this category yet.</p>`;
            return;
        }

        menuGrid.innerHTML = filtered.map((item, i) => `
      <article class="menu-card" style="animation-delay:${i * 0.05}s">
        <div class="menu-card__img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
          <span class="menu-card__category">${item.category}</span>
        </div>
        <div class="menu-card__body">
          <div class="menu-card__top">
            <h3 class="menu-card__name">${item.name}</h3>
            <span class="menu-card__price">${item.price}</span>
          </div>
          <p class="menu-card__desc">${item.desc}</p>
          <div class="menu-card__footer">
            <span class="menu-card__rating">${starString(item.rating)}</span>
            <button class="menu-card__add" aria-label="Add ${item.name} to cart" data-add-cart>
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>
      </article>
    `).join('');

        // Re-bind add-to-cart icon swap
        menuGrid.querySelectorAll('[data-add-cart]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const icon = btn.querySelector('i');
                if (!btn.classList.contains('added')) {
                    btn.classList.add('added');
                    icon.className = 'fa-solid fa-check';
                    setTimeout(() => {
                        btn.classList.remove('added');
                        icon.className = 'fa-solid fa-plus';
                    }, 1500);
                }
            });
        });
    }

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.getAttribute('data-filter'));
        });
    });

    renderMenu('all');

    /* ---------------------------------------------------------
       10. GALLERY LIGHTBOX
    --------------------------------------------------------- */
    const galleryItems = Array.from(document.querySelectorAll('.gallery__item'));
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    let currentLightboxIndex = 0;

    function openLightbox(index) {
        currentLightboxIndex = index;
        const item = galleryItems[index];
        lightboxImg.src = item.getAttribute('data-img');
        lightboxImg.alt = item.getAttribute('data-caption') || '';
        lightboxCaption.textContent = item.getAttribute('data-caption') || '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showNext() {
        currentLightboxIndex = (currentLightboxIndex + 1) % galleryItems.length;
        openLightbox(currentLightboxIndex);
    }

    function showPrev() {
        currentLightboxIndex = (currentLightboxIndex - 1 + galleryItems.length) % galleryItems.length;
        openLightbox(currentLightboxIndex);
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNext);
    lightboxPrev.addEventListener('click', showPrev);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });

    /* ---------------------------------------------------------
       11. TESTIMONIAL CAROUSEL (Swiper.js)
    --------------------------------------------------------- */
    if (typeof Swiper !== 'undefined') {
        new Swiper('.reviewsSwiper', {
            loop: true,
            autoplay: {
                delay: 4500,
                disableOnInteraction: false,
            },
            speed: 700,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            grabCursor: true,
        });
    }

    /* ---------------------------------------------------------
       12. RESERVATION FORM VALIDATION
    --------------------------------------------------------- */
    const reservationForm = document.getElementById('reservationForm');
    const formSuccess = document.getElementById('formSuccess');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[\d\s+()-]{7,20}$/;

    function setError(fieldName, message) {
        const errorEl = reservationForm.querySelector(`[data-error-for="${fieldName}"]`);
        const inputEl = document.getElementById(fieldName);
        if (errorEl) errorEl.textContent = message;
        if (inputEl) inputEl.classList.toggle('invalid', Boolean(message));
    }

    function validateReservationForm() {
        let isValid = true;
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;

        if (!fullName) {
            setError('fullName', 'Please enter your full name.');
            isValid = false;
        } else {
            setError('fullName', '');
        }

        if (!email) {
            setError('email', 'Email address is required.');
            isValid = false;
        } else if (!emailPattern.test(email)) {
            setError('email', 'Please enter a valid email address.');
            isValid = false;
        } else {
            setError('email', '');
        }

        if (!phone) {
            setError('phone', 'Phone number is required.');
            isValid = false;
        } else if (!phonePattern.test(phone)) {
            setError('phone', 'Please enter a valid phone number.');
            isValid = false;
        } else {
            setError('phone', '');
        }

        if (!date) {
            setError('date', 'Please select a date.');
            isValid = false;
        } else {
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                setError('date', 'Please choose a future date.');
                isValid = false;
            } else {
                setError('date', '');
            }
        }

        if (!time) {
            setError('time', 'Please select a time.');
            isValid = false;
        } else {
            setError('time', '');
        }

        if (!guests) {
            setError('guests', 'Please select number of guests.');
            isValid = false;
        } else {
            setError('guests', '');
        }

        return isValid;
    }

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formSuccess.classList.remove('show');

        if (validateReservationForm()) {
            formSuccess.classList.add('show');
            reservationForm.querySelectorAll('input, select').forEach((field) => {
                if (field.type !== 'submit') field.value = '';
            });
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            setTimeout(() => formSuccess.classList.remove('show'), 6000);
        }
    });

    // Live-clear error on input
    reservationForm.querySelectorAll('input, select').forEach((field) => {
        field.addEventListener('input', () => setError(field.id, ''));
        field.addEventListener('change', () => setError(field.id, ''));
    });

    /* ---------------------------------------------------------
       13. NEWSLETTER FORM
    --------------------------------------------------------- */
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterSuccess = document.getElementById('newsletterSuccess');
    const newsletterEmail = document.getElementById('newsletterEmail');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (emailPattern.test(newsletterEmail.value.trim())) {
            newsletterSuccess.classList.add('show');
            newsletterEmail.value = '';
            setTimeout(() => newsletterSuccess.classList.remove('show'), 5000);
        } else {
            newsletterEmail.classList.add('invalid');
            setTimeout(() => newsletterEmail.classList.remove('invalid'), 2000);
        }
    });

    /* ---------------------------------------------------------
       14. FOOTER YEAR
    --------------------------------------------------------- */
    document.getElementById('year').textContent = new Date().getFullYear();

    /* ---------------------------------------------------------
       15. SET MIN DATE ON RESERVATION DATE FIELD
    --------------------------------------------------------- */
    const dateField = document.getElementById('date');
    if (dateField) {
        const today = new Date().toISOString().split('T')[0];
        dateField.setAttribute('min', today);
    }

});