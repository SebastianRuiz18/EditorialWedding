// --- CONFIGURACIÓN DE IDIOMA ---
let currentLang = 'en'; // Default English

const translations = {
    en: {
        menu: "MENU",
        reserve: "RESERVE",
        story: "STORY",
        home: "HOME",
        contact: "CONTACT",
        back: "BACK",
        details: "DETAILS",
        close: "CLOSE",
        nextSection: "NEXT SECTION",
        codePrompt: "Please enter the guest code from your invitation.",
        codeLabel: "ACCESS CODE",
        codeError: "Incorrect code. Please try again.",
        enterBtn: "ENTER",
        guest: "GUEST",
        reservedFor: "We have reserved",
        seats: "seat(s) for you.",
        nameLabel: "FULL NAME",
        attendingLabel: "WILL YOU BE ATTENDING?",
        yes: "YES",
        no: "NO",
        emailLabel: "EMAIL",
        phoneLabel: "PHONE",
        dietLabel: "DIETARY RESTRICTIONS",
        none: "None",
        messageLabel: "MESSAGE FOR THE COUPLE",
        songLabel: "MUST-PLAY SONG REQUEST",
        writeMsg: "Write something nice...",
        artistSong: "Artist - Song",
        sendBtn: "SEND CONFIRMATION",
        sending: "SENDING...",
        errorSend: "ERROR SENDING",
        validationMsg: "Please complete the fields marked in red.",
        thankTitle: "THANK YOU!",
        thankMsg: "Your confirmation has been successfully received.",
        seeYou: "See you in California."
    },
    es: {
        menu: "MENÚ",
        reserve: "RESERVAR",
        story: "HISTORIA",
        home: "HOME",
        contact: "CONTACTO",
        back: "VOLVER",
        details: "DETALLES",
        close: "CERRAR",
        nextSection: "SIGUIENTE SECCION",
        codePrompt: "Por favor ingresa el código de invitado que viene en tu invitación física.",
        codeLabel: "CÓDIGO DE ACCESO",
        codeError: "Código incorrecto. Intenta de nuevo.",
        enterBtn: "ENTRAR",
        guest: "INVITADO",
        reservedFor: "Hemos reservado",
        seats: "lugar(es) para ti.",
        nameLabel: "NOMBRE COMPLETO",
        attendingLabel: "¿NOS ACOMPAÑAS?",
        yes: "SÍ",
        no: "NO",
        emailLabel: "EMAIL",
        phoneLabel: "TELÉFONO",
        dietLabel: "RESTRICCIONES ALIMENTICIAS",
        none: "Ninguna",
        messageLabel: "MENSAJE PARA LA PAREJA",
        songLabel: "CANCIÓN QUE NO PUEDE FALTAR",
        writeMsg: "Escribe algo lindo...",
        artistSong: "Artista - Canción",
        sendBtn: "ENVIAR CONFIRMACIÓN",
        sending: "ENVIANDO...",
        errorSend: "ERROR AL ENVIAR",
        validationMsg: "Por favor completa los campos marcados en rojo.",
        thankTitle: "¡GRACIAS!",
        thankMsg: "Tu confirmación ha sido recibida con éxito.",
        seeYou: "Nos vemos en California."
    }
};

// DATOS DE SECCIONES (DEMO: SIENNA & OLIVER)
const slidesData = [
    { 
        // 0. BIOGRAPHY / STORY
        img: 'https://i.pinimg.com/736x/e9/4b/6f/e94b6f5a4256011d36273347aff8d3df.jpg', 
        subtitle: { en: 'WELCOME', es: 'BIENVENIDOS' }, 
        btnText: { en: 'OUR STORY', es: 'NUESTRA HISTORIA' }, 
        title: { en: 'SIENNA & OLIVER', es: 'SIENNA & OLIVER' }, 
        detailsContent: {
            en: `<p>We met by chance in a bookstore in San Francisco. He was looking for architecture, I was looking for poetry.</p><br><p>Five years, two dogs, and endless adventures later, we are ready to write our next chapter together.</p>`,
            es: `<p>Nos conocimos por casualidad en una librería de San Francisco. Él buscaba arquitectura, yo buscaba poesía.</p><br><p>Cinco años, dos perros e infinitas aventuras después, estamos listos para escribir nuestro siguiente capítulo juntos.</p>`
        }
    },
    { 
        // 1. THE WEDDING
        img: 'https://i.pinimg.com/736x/6c/82/34/6c8234646eec2ff370afbe3781344617.jpg', 
        subtitle: { en: 'THE CELEBRATION', es: 'LA CELEBRACIÓN' }, 
        btnText: { en: 'VIEW LOCATION', es: 'VER UBICACIÓN' }, 
        title: { en: 'THE WEDDING', es: 'LA BODA' }, 
        detailsContent: {
            en: `<p><strong>SATURDAY, JUNE 20, 2026</strong></p><p>Santa Barbara Historical Museum</p><p>136 E De La Guerra St, Santa Barbara, CA</p><br><p>Black Tie Optional</p>`,
            es: `<p><strong>SÁBADO 20 DE JUNIO, 2026</strong></p><p>Museo Histórico de Santa Bárbara</p><p>136 E De La Guerra St, Santa Bárbara, CA</p><br><p>Etiqueta Opcional</p>`
        }
    },
    { 
        // 2. ITINERARY (ADAPTADO A TU PEDIDO)
        img: 'https://i.pinimg.com/736x/13/30/f2/1330f20947d80cdd8135402989b39fe1.jpg', 
        subtitle: { en: 'SCHEDULE', es: 'HORARIO' }, 
        btnText: { en: 'VIEW TIMELINE', es: 'VER ITINERARIO' }, 
        title: { en: 'ITINERARY', es: 'ITINERARIO' }, 
        detailsContent: {
            en: `
            <div style="text-align:center; line-height: 2;">
                <p><strong>CEREMONY</strong><br>4:00 PM</p>
                <br>
                <p><strong>COCKTAIL HOUR</strong><br>5:00 PM</p>
                <br>
                <p><strong>DINNER</strong><br>6:30 PM</p>
                <br>
                <p><strong>CAKE CUTTING</strong><br>8:30 PM</p>
                <br>
                <p><strong>DANCING</strong><br>9:00 PM</p>
                <br>
                <p><strong>SEND OFF</strong><br>11:00 PM</p>
            </div>`,
            es: `
            <div style="text-align:center; line-height: 2;">
                <p><strong>CEREMONIA</strong><br>4:00 PM</p>
                <br>
                <p><strong>CÓCTEL</strong><br>5:00 PM</p>
                <br>
                <p><strong>CENA</strong><br>6:30 PM</p>
                <br>
                <p><strong>PASTEL</strong><br>8:30 PM</p>
                <br>
                <p><strong>BAILE</strong><br>9:00 PM</p>
                <br>
                <p><strong>DESPEDIDA</strong><br>11:00 PM</p>
            </div>`
        }
    },
    {
        // 3. MENU / CULINARY
        img: 'https://i.pinimg.com/736x/a4/e8/6a/a4e86afd9b41f6cc7553b6b509afce5c.jpg', 
        subtitle: { en: 'CULINARY', es: 'CULINARIO' }, 
        btnText: { en: 'THE MENU', es: 'EL MENÚ' }, 
        title: { en: 'MENU', es: 'MENÚ' }, 
        detailsContent: {
            en: `
            <div class="chef-container">
                <img src="https://i.pinimg.com/1200x/88/9b/af/889bafde4a9e631fe7a39fe64ee7ada7.jpg" class="chef-photo" alt="Catering">
                <br><br>
                <h3>CALIFORNIA CUISINE</h3>
                <br>
                <p>We have curated a farm-to-table experience featuring the best local ingredients from the Central Coast.</p>
                <br>
                <p>Please let us know of any allergies in your RSVP.</p>
            </div>`,
            es: `
            <div class="chef-container">
                <img src="https://i.pinimg.com/1200x/88/9b/af/889bafde4a9e631fe7a39fe64ee7ada7.jpg" class="chef-photo" alt="Catering">
                <br><br>
                <h3>COCINA CALIFORNIANA</h3>
                <br>
                <p>Hemos curado una experiencia "farm-to-table" con los mejores ingredientes locales de la Costa Central.</p>
                <br>
                <p>Por favor indícanos cualquier alergia en tu confirmación.</p>
            </div>`
        }
    },
    { 
        // 4. DETAILS
        img: 'https://i.pinimg.com/1200x/61/d1/ce/61d1cedc0578006c93e33768718a96da.jpg', 
        subtitle: { en: 'GOOD TO KNOW', es: 'IMPORTANTE' }, 
        btnText: { en: 'GUEST INFO', es: 'INFO INVITADOS' }, 
        title: { en: 'DETAILS', es: 'DETALLES' }, 
        detailsContent: {
            en: `<p><strong>TRANSPORTATION</strong></p><p>Shuttles will be provided from Hotel Californian.</p><br><p><strong>ADULTS ONLY</strong></p><p>We love your kids, but this is a night off for you!</p>`,
            es: `<p><strong>TRANSPORTE</strong></p><p>Habrá transporte disponible desde el Hotel Californian.</p><br><p><strong>SOLO ADULTOS</strong></p><p>Amamos a sus niños, ¡pero esta noche es libre para ustedes!</p>`
        }
    },
    { 
        // 5. REGISTRY
        img: 'https://i.pinimg.com/1200x/cc/4c/f8/cc4cf87e868d988f5f6434f4c2971733.jpg', 
        subtitle: { en: 'GIFTS', es: 'REGALOS' }, 
        btnText: { en: 'VIEW REGISTRY', es: 'VER MESA' }, 
        title: { en: 'REGISTRY', es: 'MESA' }, 
        detailsContent: {
            en: `<p>Your presence is enough, but if you wish to give a gift:</p><br><p><a href="#">Crate & Barrel</a></p><p><a href="#">Bloomingdale's</a></p>`,
            es: `<p>Su presencia es suficiente, pero si desean tener un detalle:</p><br><p><a href="#">Liverpool</a></p><p><a href="#">Amazon Registry</a></p>`
        }
    },
    { 
        // 6. RSVP
        img: 'https://i.pinimg.com/1200x/75/7d/3c/757d3cc4377d90397033921beba45994.jpg', 
        subtitle: { en: 'RSVP', es: 'CONFIRMA' }, 
        btnText: { en: 'RESERVE SPOT', es: 'RESERVAR' }, 
        title: { en: 'RSVP', es: 'RSVP' }, 
        isRSVP: true
    },
    { 
        // 7. CONTACT
        img: 'https://i.pinimg.com/736x/41/6e/71/416e71e8254d813d537f3298b360276a.jpg', 
        subtitle: { en: 'QUESTIONS?', es: '¿DUDAS?' }, 
        btnText: { en: 'WRITE US', es: 'ESCRIBIRNOS' }, 
        title: { en: 'CONTACT', es: 'CONTACTO' }, 
        detailsContent: {
            en: `<p>Wedding Planner: Sarah (555-987-6543)</p><p>Email: siennaandoliver@gmail.com</p>`,
            es: `<p>Wedding Planner: Sarah (555-987-6543)</p><p>Email: siennaandoliver@gmail.com</p>`
        }
    }
];

// DOM & SWIPER
const bgLayer = document.getElementById('bg-layer');
const subtitleEl = document.getElementById('subtitle');
const ctaBtn = document.getElementById('cta-btn');
const langOpts = document.querySelectorAll('.lang-opt');
const swiperWrapper = document.getElementById('dynamic-swiper-wrapper');
const mainHero = document.getElementById('main-hero');
let swiper = null;

// FUNCION RE-CONSTRUIR SWIPER
function rebuildSwiper(initialIndex = 0) {
    if (swiper !== null) {
        swiper.destroy(true, true);
    }

    swiperWrapper.innerHTML = '';

    slidesData.forEach(slide => {
        const slideDiv = document.createElement('div');
        slideDiv.className = 'swiper-slide';
        slideDiv.innerHTML = `<div class="slide-inner"><h2 class="slide-title">${slide.title[currentLang]}</h2></div>`;
        swiperWrapper.appendChild(slideDiv);
    });

    swiper = new Swiper(".text-swiper", {
        loop: false, 
        slidesPerView: "auto", 
        centeredSlides: true, 
        speed: 600, 
        grabCursor: true, 
        initialSlide: initialIndex,
        mousewheel: true, 
        keyboard: { enabled: true },
        roundLengths: true, 
        observer: true, 
        observeParents: true,

        breakpoints: { 320: { spaceBetween: 20 }, 768: { spaceBetween: 50 } },
        on: {
            init: function () { updateContent(this.realIndex); },
            slideChange: function () { updateContent(this.realIndex); }
        }
    });
}

// CARGA INICIAL
window.addEventListener('load', () => {
    document.fonts.ready.then(() => {
        rebuildSwiper(0);
        setTimeout(() => {
            mainHero.classList.remove('loading-state');
            mainHero.classList.add('loaded-visible');
            if(swiper) swiper.update();
        }, 100);
    });
});

// CAMBIO DE IDIOMA
langOpts.forEach(opt => {
    opt.addEventListener('click', () => {
        const selectedLang = opt.getAttribute('data-lang');
        if(selectedLang !== currentLang) {
            currentLang = selectedLang;
            updateLanguage();
        }
    });
});

function updateLanguage() {
    const t = translations[currentLang];
    const currentIndex = swiper ? swiper.activeIndex : 0;

    document.getElementById('nav-menu-text').textContent = t.menu;
    document.getElementById('nav-reserve-text').textContent = t.reserve;
    document.getElementById('menu-home-btn').textContent = t.home;
    document.getElementById('menu-contact-btn').textContent = t.contact;
    document.getElementById('back-to-home').textContent = t.back;
    
    const isExpanded = document.getElementById('details-content-box').classList.contains('expanded');
    document.getElementById('detail-toggle-text').textContent = isExpanded ? t.close : t.details;

    langOpts.forEach(o => {
        if(o.getAttribute('data-lang') === currentLang) o.classList.add('active-lang');
        else o.classList.remove('active-lang');
    });

    const menuLinks = document.querySelectorAll('.menu-items .menu-link');
    menuLinks.forEach(link => {
        const idx = link.getAttribute('data-index');
        if(slidesData[idx]) link.textContent = slidesData[idx].title[currentLang];
    });

    const swiperContainer = document.querySelector('.text-swiper');
    swiperContainer.classList.add('opacity-zero');
    
    setTimeout(() => {
        rebuildSwiper(currentIndex);
        swiperContainer.classList.remove('opacity-zero');
    }, 200);

    if (document.body.classList.contains('details-mode')) {
        openDetailsMode(currentIndex);
    }
}

// UPDATE CONTENT
function updateContent(index) {
    const data = slidesData[index];
    if(!data) return;
    
    bgLayer.style.opacity = '0';
    subtitleEl.style.opacity = '0';
    ctaBtn.style.opacity = '0';
    
    setTimeout(() => {
        bgLayer.style.setProperty('--bg-img', `url('${data.img}')`);
        bgLayer.style.opacity = '1';
        
        subtitleEl.textContent = data.subtitle[currentLang];
        ctaBtn.textContent = data.btnText[currentLang];
        ctaBtn.setAttribute('href', data.btnLink || '#');
        subtitleEl.style.opacity = '1';
        ctaBtn.style.opacity = '1';
    }, 400); 
}

// BOTON RESERVE (HEADER)
const reserveBtn = document.getElementById('nav-reserve-text');
if(reserveBtn) {
    reserveBtn.addEventListener('click', (e) => {
        e.preventDefault();
        swiper.slideTo(6); 
        openDetailsMode(6);
    });
}

// MENU LOGIC
const mainLogo = document.getElementById('main-logo');
mainLogo.addEventListener('click', () => {
    swiper.slideTo(0);
    closeDetailsMode();
    const menuOverlay = document.getElementById('menu-overlay');
    const menuBtn = document.getElementById('menu-btn-trigger');
    if (menuOverlay.classList.contains('active')) {
        menuOverlay.classList.remove('active');
        menuBtn.classList.remove('menu-text-active');
    }
});

const menuBtn = document.getElementById('menu-btn-trigger');
const menuOverlay = document.getElementById('menu-overlay');
const menuLinks = document.querySelectorAll('.menu-link');
const homeBtn = document.getElementById('menu-home-btn');
const contactBtn = document.getElementById('menu-contact-btn');

function toggleMenu() {
    const isActive = menuOverlay.classList.contains('active');
    if (isActive) {
        menuOverlay.classList.remove('active');
        menuBtn.classList.remove('menu-text-active');
    } else {
        menuOverlay.classList.add('active');
        menuBtn.classList.add('menu-text-active');
    }
}
menuBtn.addEventListener('click', toggleMenu);
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        const index = parseInt(link.getAttribute('data-index'));
        swiper.slideTo(index);
        toggleMenu();
        closeDetailsMode();
    });
});
menuOverlay.addEventListener('click', (e) => { if (e.target === menuOverlay) toggleMenu(); });
homeBtn.addEventListener('click', () => { swiper.slideTo(0); toggleMenu(); closeDetailsMode(); });
contactBtn.addEventListener('click', () => { swiper.slideTo(7); toggleMenu(); closeDetailsMode(); });

// DETAILS LOGIC
const detailsBar = document.getElementById('details-bar');
const detailsContentBox = document.getElementById('details-content-box');
const detailBarTitle = document.getElementById('detail-bar-title');
const detailFullTitle = document.getElementById('detail-full-title');
const detailBodyText = document.getElementById('detail-body-text');
const detailIcon = document.getElementById('detail-icon');
const detailToggleText = document.getElementById('detail-toggle-text');
const closeDetailsBtn = document.getElementById('close-details-btn');
const backToHomeBtn = document.getElementById('back-to-home');
const nextSectionBar = document.getElementById('next-section-bar');
const nextSectionTitle = document.getElementById('next-section-title');

ctaBtn.addEventListener('click', (e) => { e.preventDefault(); openDetailsMode(swiper.activeIndex); });

function openDetailsMode(index) {
    const data = slidesData[index];
    const t = translations[currentLang];
    
    let nextIndex = index + 1;
    if (nextIndex >= slidesData.length) nextIndex = 0;
    const nextData = slidesData[nextIndex];

    detailBarTitle.textContent = data.title[currentLang];
    detailFullTitle.textContent = data.title[currentLang];
    nextSectionTitle.textContent = t.nextSection + ": " + nextData.title[currentLang];
    nextSectionBar.setAttribute('data-next-index', nextIndex);

    if (data.isRSVP) {
        detailBodyText.innerHTML = `
            <div id="rsvp-login-view" class="rsvp-step-container">
                <p>${t.codePrompt}</p>
                <label class="rsvp-label">${t.codeLabel}</label>
                <input type="text" id="rsvp-code-input" class="rsvp-input" placeholder="Ej. BODA2">
                <div id="rsvp-error-msg" class="rsvp-error">${t.codeError}</div>
                <button id="rsvp-check-btn" class="rsvp-btn">${t.enterBtn}</button>
            </div>
        `;
        initRSVPLogin();
    } else {
        detailBodyText.innerHTML = data.detailsContent[currentLang];
    }

    document.body.classList.add('details-mode');
    detailsContentBox.classList.remove('expanded');
    detailIcon.classList.remove('fa-minus');
    detailIcon.classList.add('fa-plus');
    detailToggleText.textContent = t.details;
    
    swiper.keyboard.disable();
    swiper.mousewheel.disable();
}

function initRSVPLogin() {
    setTimeout(() => {
        const checkBtn = document.getElementById('rsvp-check-btn');
        const codeInput = document.getElementById('rsvp-code-input');
        const errorMsg = document.getElementById('rsvp-error-msg');
        
        if(checkBtn) {
            checkBtn.addEventListener('click', () => {
                const code = codeInput.value.toUpperCase().trim();
                let guests = 0;
                // CÓDIGOS BODA
                if (code === 'BODA1') guests = 1;
                else if (code === 'BODA2') guests = 2;
                else if (code === 'BODA3' || code === 'FAMILIA3') guests = 3;
                else if (code === 'BODA4') guests = 4;

                if (guests > 0) {
                    generateRSVPForm(guests);
                } else {
                    errorMsg.style.display = 'block';
                    codeInput.style.borderBottom = '1px solid rgb(133, 39, 34)';
                }
            });
        }
    }, 100);
}

function generateRSVPForm(count) {
    const t = translations[currentLang];
    let formHTML = `<div class="rsvp-step-container"><p>${t.reservedFor} <strong>${count} ${t.seats}</strong></p><br>`;
    
    for (let i = 1; i <= count; i++) {
        formHTML += `
            <div class="guest-block">
                <div class="guest-number">${t.guest} ${i}</div>
                <label class="rsvp-label">${t.nameLabel}</label>
                <input type="text" id="name_${i}" class="rsvp-input required-field" placeholder="">
                <label class="rsvp-label">${t.attendingLabel}</label>
                <div class="radio-group" id="attendance_group_${i}">
                    <label class="radio-label"><input type="radio" name="asistencia_${i}" value="si"> ${t.yes}</label>
                    <label class="radio-label"><input type="radio" name="asistencia_${i}" value="no"> ${t.no}</label>
                </div>
                ${ i === 1 ? `
                <label class="rsvp-label">${t.emailLabel}</label>
                <input type="email" id="email_1" class="rsvp-input" placeholder="">
                <label class="rsvp-label">${t.phoneLabel}</label>
                <input type="tel" id="tel_1" class="rsvp-input" placeholder="">
                ` : '' }
                <label class="rsvp-label">${t.dietLabel}</label>
                <input type="text" id="diet_${i}" class="rsvp-input" placeholder="${t.none}">
            </div>
        `;
    }
    
    formHTML += `
        <div class="guest-block" style="border:none;">
            <label class="rsvp-label">${t.messageLabel}</label>
            <textarea id="guest_message" class="rsvp-textarea" placeholder="${t.writeMsg}"></textarea>
            <label class="rsvp-label">${t.songLabel}</label>
            <input type="text" id="guest_song" class="rsvp-input" placeholder="${t.artistSong}">
        </div>
        <div id="form-warning" class="rsvp-error" style="text-align:center; margin-bottom:15px;">${t.validationMsg}</div>
        <button id="rsvp-submit-final" class="rsvp-btn">${t.sendBtn}</button>
    </div>`;
    
    detailBodyText.innerHTML = formHTML;

    setTimeout(() => {
        document.getElementById('rsvp-submit-final').addEventListener('click', (e) => {
            const btn = e.target;
            let isValid = true;
            let formData = { _subject: `Wedding RSVP (${currentLang.toUpperCase()})`, _captcha: "false" };

            for (let i = 1; i <= count; i++) {
                const nameInput = document.getElementById(`name_${i}`);
                if (!nameInput.value.trim()) {
                    nameInput.classList.add('input-error');
                    isValid = false;
                } else {
                    nameInput.classList.remove('input-error');
                }

                const radios = document.getElementsByName(`asistencia_${i}`);
                let radioChecked = false;
                let asistenciaVal = "Pending";
                for (const r of radios) { 
                    if (r.checked) { 
                        radioChecked = true; 
                        asistenciaVal = r.value === 'si' ? 'YES (SI)' : 'NO';
                    } 
                }
                const radioContainer = document.getElementById(`attendance_group_${i}`).previousElementSibling;
                if (!radioChecked) {
                    radioContainer.style.color = "rgb(133, 39, 34)";
                    isValid = false;
                } else {
                    radioContainer.style.color = "#000";
                }

                formData[`Guest_${i}_Name`] = nameInput.value;
                formData[`Guest_${i}_Attending`] = asistenciaVal;
                formData[`Guest_${i}_Diet`] = document.getElementById(`diet_${i}`).value || "None";
            }

            const email1 = document.getElementById('email_1') ? document.getElementById('email_1').value : '';
            const tel1 = document.getElementById('tel_1') ? document.getElementById('tel_1').value : '';
            const message = document.getElementById('guest_message').value;
            const song = document.getElementById('guest_song').value;

            if(email1) formData["Contact_Email"] = email1;
            if(tel1) formData["Contact_Phone"] = tel1;
            if(message) formData["Message"] = message;
            if(song) formData["Song_Request"] = song;

            const warningMsg = document.getElementById('form-warning');
            
            if (isValid) {
                warningMsg.style.display = 'none';
                btn.textContent = t.sending;
                btn.disabled = true;

                // --- MODO DEMO (SIN CORREOS) ---
                console.log("DATOS A ENVIAR (SIMULACIÓN):", formData);

                setTimeout(() => {
                    // Simulación de éxito inmediato
                    detailBodyText.innerHTML = `
                        <div style="text-align:center; padding: 40px 0;">
                            <h3 class="story-heading">${t.thankTitle}</h3>
                            <p>${t.thankMsg}</p>
                            <br><p>${t.seeYou}</p>
                        </div>
                    `;
                }, 1500); // 1.5 segundos de espera falsa para realismo

                /* --- CÓDIGO REAL (Descomentar para activar correos) ---
                fetch("https://formsubmit.co/ajax/madebyslivermx@gmail.com", {
                    method: "POST",
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify(formData)
                })
                .then(response => response.json())
                .then(data => {
                    detailBodyText.innerHTML = `
                        <div style="text-align:center; padding: 40px 0;">
                            <h3 class="story-heading">${t.thankTitle}</h3>
                            <p>${t.thankMsg}</p>
                            <br><p>${t.seeYou}</p>
                        </div>
                    `;
                })
                .catch(error => {
                    console.error('Error:', error);
                    btn.textContent = t.errorSend;
                    btn.disabled = false;
                    alert("Network error. Please try again.");
                });
                */
                
            } else {
                warningMsg.style.display = 'block';
            }
        });
    }, 100);
}

function closeDetailsMode() {
    document.body.classList.remove('details-mode');
    detailsContentBox.classList.remove('expanded');
    swiper.keyboard.enable();
    swiper.mousewheel.enable();
}

nextSectionBar.addEventListener('click', () => {
    const nextIndex = parseInt(nextSectionBar.getAttribute('data-next-index'));
    swiper.slideTo(nextIndex);
    openDetailsMode(nextIndex);
});

detailsBar.addEventListener('click', toggleDetailsBox);
closeDetailsBtn.addEventListener('click', toggleDetailsBox);
backToHomeBtn.addEventListener('click', closeDetailsMode);

function toggleDetailsBox() {
    const t = translations[currentLang];
    const isExpanded = detailsContentBox.classList.contains('expanded');
    if (isExpanded) {
        detailsContentBox.classList.remove('expanded');
        detailIcon.classList.remove('fa-minus');
        detailIcon.classList.add('fa-plus');
        detailToggleText.textContent = t.details;
    } else {
        detailsContentBox.classList.add('expanded');
        detailIcon.classList.remove('fa-plus');
        detailIcon.classList.add('fa-minus');
        detailToggleText.textContent = t.close;
    }
}

const leftZone = document.getElementById('nav-left');
const rightZone = document.getElementById('nav-right');
if (leftZone && rightZone) {
    leftZone.addEventListener('click', () => { if(!document.body.classList.contains('details-mode')) swiper.slidePrev(); });
    rightZone.addEventListener('click', () => { if(!document.body.classList.contains('details-mode')) swiper.slideNext(); });
}

const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
const icon = musicBtn.querySelector('i');
let isPlaying = false;
musicBtn.addEventListener('click', () => {
    if (isPlaying) { bgMusic.pause(); icon.classList.replace('fa-pause', 'fa-play'); isPlaying = false; }
    else { bgMusic.play(); icon.classList.replace('fa-play', 'fa-pause'); isPlaying = true; }
});

document.addEventListener('visibilitychange', () => {
    if (document.hidden) { bgMusic.pause(); } 
    else { if (isPlaying) { bgMusic.play(); } }
});