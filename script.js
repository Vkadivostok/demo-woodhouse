/* ==========================================================================
   WOODHOUSE - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initHeaderScroll();
    initCalculator();
    initContactForms();
});

/* 1. Mobile Navigation Toggle */
function initMobileNav() {
    const toggleBtn = document.querySelector('.nav-toggle');
    const menu = document.querySelector('nav');
    
    if (!toggleBtn || !menu) return;
    
    toggleBtn.addEventListener('click', () => {
        menu.classList.toggle('active');
        toggleBtn.classList.toggle('active');
    });
}

/* 2. Header Scroll Effect */
function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* 3. Cost Calculator Logic */
function initCalculator() {
    const areaInput = document.getElementById('calc-area');
    const areaValDisplay = document.getElementById('calc-area-val');
    const styleCards = document.querySelectorAll('.style-group .option-card');
    const finishCards = document.querySelectorAll('.finish-group .option-card');
    const foundationCards = document.querySelectorAll('.foundation-group .option-card');
    
    // Result displays
    const priceDisplay = document.getElementById('calc-total-price');
    const areaResult = document.getElementById('res-area');
    const styleResult = document.getElementById('res-style');
    const finishResult = document.getElementById('res-finish');
    const foundationResult = document.getElementById('res-foundation');

    if (!areaInput || !priceDisplay) return;

    // Active options state
    let selectedArea = parseInt(areaInput.value);
    let selectedStyleMultiplier = 1.0;
    let selectedStyleName = 'Скандинавский';
    let selectedFinishBase = 15000;
    let selectedFinishName = 'Под усадку';
    let selectedFoundationPrice = 120000;
    let selectedFoundationName = 'Свайный';

    // 1. Area Range change listener
    areaInput.addEventListener('input', () => {
        selectedArea = parseInt(areaInput.value);
        if (areaValDisplay) areaValDisplay.textContent = selectedArea;
        updateCalculator();
    });

    // 2. Style selector
    styleCards.forEach(card => {
        card.addEventListener('click', () => {
            styleCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedStyleMultiplier = parseFloat(card.getAttribute('data-multiplier'));
            selectedStyleName = card.getAttribute('data-name');
            updateCalculator();
        });
    });

    // 3. Finish/Timber type selector
    finishCards.forEach(card => {
        card.addEventListener('click', () => {
            finishCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedFinishBase = parseInt(card.getAttribute('data-price-per-m'));
            selectedFinishName = card.getAttribute('data-name');
            updateCalculator();
        });
    });

    // 4. Foundation selector
    foundationCards.forEach(card => {
        card.addEventListener('click', () => {
            foundationCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedFoundationPrice = parseInt(card.getAttribute('data-price'));
            selectedFoundationName = card.getAttribute('data-name');
            updateCalculator();
        });
    });

    // Run calculation logic
    function updateCalculator() {
        // Calculations formula: (Area * FinishPricePerM) * StyleMultiplier + FoundationPrice
        const rawPrice = (selectedArea * selectedFinishBase) * selectedStyleMultiplier + selectedFoundationPrice;
        
        // Format to readable currency
        const formattedPrice = Math.round(rawPrice).toLocaleString('ru-RU') + ' ₽';
        
        // Update price display
        priceDisplay.textContent = formattedPrice;

        // Update side breakdown text
        if (areaResult) areaResult.textContent = `${selectedArea} м²`;
        if (styleResult) styleResult.textContent = selectedStyleName;
        if (finishResult) finishResult.textContent = selectedFinishName;
        if (foundationResult) foundationResult.textContent = selectedFoundationName;
    }

    // Run initial calc on script load
    updateCalculator();
}

/* 4. Form submissions with popup feedback */
function initContactForms() {
    const forms = document.querySelectorAll('form');
    if (forms.length === 0) return;

    // Create a beautiful confirmation popup if not already present
    let popup = document.querySelector('.popup-notification');
    if (!popup) {
        popup = document.createElement('div');
        popup.className = 'popup-notification';
        popup.innerHTML = `
            <span class="popup-icon">🏡</span>
            <div>
                <h4 style="font-weight: 700; margin-bottom: 2px; font-family: 'Outfit', sans-serif;">Заявка отправлена!</h4>
                <p style="font-size: 0.8rem; color: #d97706;">Мы свяжемся с вами в течение 15 минут для консультации.</p>
            </div>
        `;
        document.body.appendChild(popup);
    }

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = form.querySelector('input[type="text"]');
            const phoneInput = form.querySelector('input[type="tel"]');
            
            // Simple validation
            if ((nameInput && !nameInput.value.trim()) || (phoneInput && !phoneInput.value.trim())) {
                alert('Пожалуйста, заполните ваши контактные данные.');
                return;
            }

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.innerHTML : 'Отправить';
            
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Отправка...';
            }

            // Mock submission animation
            setTimeout(() => {
                if (submitBtn) {
                    submitBtn.innerHTML = 'Принято!';
                }
                
                // Show modal popup
                popup.classList.add('active');
                
                // Reset form
                form.reset();

                setTimeout(() => {
                    popup.classList.remove('active');
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                    }
                }, 4000);

            }, 1200);
        });
    });
}
