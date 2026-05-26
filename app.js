/* ==========================================================================
   PRITIS DANCE ACADEMY - INTERACTIVE CORE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. DATA STORES: DANCE FORMS DEEP HISTORY & METADATA
    // ----------------------------------------------------------------------
    const danceStylesData = {
        odissi: {
            title: "Odissi Classical Heritage",
            origin: "Odisha, East India",
            instrument: "Mardala (Drum), Flute, Manjira",
            image: "assets/odissi.png",
            history: `Odissi is recognized as one of the oldest surviving classical dance forms of India, with archaeological evidence tracing its roots directly to the 2nd-century BCE rock carvings of Udayagiri and Khandagiri caves near Bhubaneswar. Originally performed by 'Maharis' (temple dancers) inside the sanctum sanctorum of the Jagannath Temple in Puri, it was a sacred form of worship. 

The dance is visually characterized by its two signature postures: 'Chowka' (a square, masculine stance symbolizing Lord Jagannath) and 'Tribhanga' (a lyrical three-bend posture emphasizing the neck, torso, and knees, reflecting elegant temple sculptures). Odissi music is distinct, utilizing the Mardala drum to dictate complex syncopated tala cycles. Masterclasses at our academy follow the pure lineage of Guru Kelucharan Mohapatra, ensuring standard hand mudras, fluid torso movements, and exquisite spiritual Abhinaya storytelling are taught with absolute fidelity.`,
            curriculum: [
                "Fundamental Chowka and Tribhanga posture geometry",
                "10 basic Stepping structures (Charis & Bhumis)",
                "28 Single-hand Mudras (Asamyuta) and 24 Double-hand Mudras (Samyuta)",
                "Traditional repertoire: Mangalacharan, Batu, Pallavi, and Ashtapadi Abhinaya",
                "Advanced Tala rhythm calculations in Ektali and Tripatta"
            ],
            schedules: [
                { code: "OD-CL-01", days: "Tue, Thu, Sat", time: "07:00 AM - 08:30 AM", mode: "Offline Campus" },
                { code: "OD-CL-02", days: "Wed, Fri, Sun", time: "05:00 PM - 06:30 PM", mode: "Offline Campus" },
                { code: "OD-ON-03", days: "Sat, Sun (Intensive)", time: "08:00 PM - 09:30 PM (IST)", mode: "Online Virtual Room" }
            ]
        },
        kathak: {
            title: "Kathak Storytelling Spins",
            origin: "Northern India (UP/Rajasthan)",
            instrument: "Tabla, Pakhawaj, Harmonium, Ghungroo",
            image: "assets/kathak.png",
            history: `Kathak derives its name from the Sanskrit word 'Katha' meaning 'story', and 'Kathakar' meaning 'storyteller'. Originating as a nomadic storytelling art in ancient northern temples, Kathak exponents recited mythological epics accompanied by music and subtle gestures. During the medieval Mughal era, the dance transitioned into royal courts, absorbing intricate Persian stylistic elements, fast footwork (Tatkar), and rapid multiple spins (Chakkars).

The beauty of Kathak lies in its striking contrast: lightning-fast rhythmic patterns performed with hundreds of heavy bronze ankle bells (ghungroos), suddenly pausing into absolute, breathless stillness. Hand movements are crisp and fluid, while facial expressions focus heavily on 'Nritta' (pure dance) and 'Abhinaya' (mime expression). Our courses cover the foundational gharana structures (Lucknow and Jaipur gharanas), focusing on graceful posture, clear technical cycles (Tintaal, Jhaptaal), and the sublime art of dramatic presentation.`,
            curriculum: [
                "Mastery of Tatkar (complex rhythmic footwork patterns)",
                "Developing speed and balance in Chakkars (multiple spins)",
                "Introduction to Tintaal (16-beat cycles) and Toda/Tukra compositions",
                "Expressive Abhinaya and Gat Nikas (dramatic walks)",
                "Advanced speed calculations (Layakari) from slow to rapid tempo"
            ],
            schedules: [
                { code: "KT-CL-01", days: "Tue, Thu, Sat", time: "05:30 PM - 07:00 PM", mode: "Offline Campus" },
                { code: "KT-CL-02", days: "Wed, Fri", time: "07:00 AM - 08:30 AM", mode: "Offline Campus" },
                { code: "KT-ON-03", days: "Sat, Sun", time: "09:00 AM - 10:30 AM (IST)", mode: "Online Virtual Room" }
            ]
        },
        bharatanatyam: {
            title: "Bharatanatyam Geometric Grace",
            origin: "Tamil Nadu, South India",
            instrument: "Nattuvangam (Cymbals), Mridangam, Veena",
            image: "assets/bharatanatyam.png",
            history: `Bharatanatyam is a major form of Indian classical dance that originated in the temples of Tamil Nadu, dating back over 2,000 years. Originally referred to as 'Sadir Attam' and performed by 'Devadasis', it was codified in the ancient text 'Natya Shastra' and further documented by the Tanjore Quartet. The name represents: Bha (Expression), Ra (Melody), Ta (Rhythm), and Natyam (Dance).

Bharatanatyam is renowned for its crisp, geometric precision. The body is treated as a series of clean triangles and straight lines, structured around the fundamental 'Araimandi' (half-sitting squat posture). The dance is a rigorous discipline involving rhythmic foot taps, precise hand gestures (mudras), and expressive eyes. Our certified syllabus provides traditional learning, taking students through basic Adavus (steps) up to complete Margam compositions, certified by authorized heritage councils.`,
            curriculum: [
                "Perfecting the Araimandi (half-squat) and Muzhumandi (full-squat) postures",
                "Graduated training in 60 fundamental Adavus (stepping blocks)",
                "Mastery of Nattuvangam rhythm triggers and ankle coordination",
                "Detailed Abhinaya theory based on rasas and bhavas",
                "Repertoire training: Alarippu, Jatiswaram, and Shabdam"
            ],
            schedules: [
                { code: "BN-CL-01", days: "Wed, Fri, Sun", time: "04:00 PM - 05:30 PM", mode: "Offline Campus" },
                { code: "BN-ON-02", days: "Sat, Sun", time: "06:30 PM - 08:00 PM (IST)", mode: "Online Virtual Room" }
            ]
        },
        bollywood: {
            title: "Bollywood Modern Fusion",
            origin: "Mumbai, India",
            instrument: "Dhol, Modern Synthesizers, Beats",
            image: "assets/bollywood.png",
            history: `Bollywood Dance is a highly energetic, colorful, and expressive commercial dance style that developed alongside the Indian Hindi Film Industry. Rather than a singular traditional form, Bollywood is a massive, joyous celebration of global rhythms. It dynamically fuses classical Indian styles (like Kathak and Bharatanatyam) with Indian folk forms (like Bhangra, Garba, and Lavani) alongside international styles (hip-hop, jazz, contemporary, and salsa).

The essence of Bollywood dance lies in its theatrical storytelling, immense charisma, and high-energy expressions. It focuses on large group synchronization, catchy hooks, and highly animated facial mimes that convey the joy, drama, and romance of Indian cinema. Our academy offers specialized hybrid modules that focus on cardiorespiratory fitness, style versatility, performance projection, and custom choreography routines designed for all age levels.`,
            curriculum: [
                "High-impact cardio and coordination routines",
                "Fusing Indian folk steps (Bhangra/Garba) with hip-hop and modern jazz",
                "Storytelling, facial expression projection, and camera angling",
                "Learning trending hooks and cinematic dance choreographies",
                "Developing stage presence and team synchronization"
            ],
            schedules: [
                { code: "BL-CL-01", days: "Tue, Thu", time: "07:00 PM - 08:30 PM", mode: "Offline Campus" },
                { code: "BL-CL-02", days: "Sat, Sun", time: "11:00 AM - 12:30 PM", mode: "Offline Campus" },
                { code: "BL-ON-03", days: "Wed, Fri", time: "08:30 PM - 10:00 PM (IST)", mode: "Online Virtual Room" }
            ]
        }
    };

    // ----------------------------------------------------------------------
    // 2. HERO TYPING TEXT LOOPER
    // ----------------------------------------------------------------------
    const typingSpan = document.getElementById('typing-text');
    const danceFormList = ["Odissi Classical", "Kathak Spins", "Bharatanatyam", "Bollywood Fusion"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 150;

    function typeEffect() {
        const currentWord = danceFormList[wordIndex];
        
        if (isDeleting) {
            charIndex--;
            typeDelay = 60; // speed up on backspace
        } else {
            charIndex++;
            typeDelay = 120; // typing speed
        }

        typingSpan.textContent = currentWord.substring(0, charIndex);

        if (!isDeleting && charIndex === currentWord.length) {
            typeDelay = 1800; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % danceFormList.length;
            typeDelay = 400; // pause before next word
        }

        setTimeout(typeEffect, typeDelay);
    }
    // Launch typing loop
    if (typingSpan) setTimeout(typeEffect, 1000);

    // ----------------------------------------------------------------------
    // 3. NAVIGATION SHADOW & MOBILE TOGGLE
    // ----------------------------------------------------------------------
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveSection();
    });

    // Mobile Hamburger Menu Action
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu on link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Scroll Observer for Active Nav highlight
    const sections = document.querySelectorAll('section, header');
    function highlightActiveSection() {
        let scrollPos = window.scrollY + 120; // offset for sticky header
        
        sections.forEach(sec => {
            if (sec.id && scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sec.id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ----------------------------------------------------------------------
    // 4. THEME TOGGLER (Obsidian Dark vs Cream Light)
    // ----------------------------------------------------------------------
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    // Check system preference or local storage
    const savedTheme = localStorage.getItem('pritis_academy_theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
        themeIcon.className = 'fa-solid fa-sun';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        document.body.classList.toggle('dark-theme');
        
        const isLight = document.body.classList.contains('light-theme');
        localStorage.setItem('pritis_academy_theme', isLight ? 'light' : 'dark');
        themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });

    // ----------------------------------------------------------------------
    // 5. DANCE SHOWCASE FILTER LOGIC
    // ----------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const danceCards = document.querySelectorAll('.dance-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            const filterValue = btn.getAttribute('data-filter');

            danceCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // ----------------------------------------------------------------------
    // 6. DETAIL MODAL DIALOGS ENGINE
    // ----------------------------------------------------------------------
    const modal = document.getElementById('dance-modal');
    const modalClose = document.getElementById('modal-close');
    const detailButtons = document.querySelectorAll('.btn-card-details');
    
    // Modal Element Pointers
    const mTitle = document.getElementById('modal-title');
    const mImg = document.getElementById('modal-img');
    const mOrigin = document.getElementById('modal-origin');
    const mInstrument = document.getElementById('modal-instrument');
    const mHistory = document.getElementById('modal-history');
    const mCurriculum = document.getElementById('modal-curriculum');
    const mScheduleRows = document.getElementById('modal-schedule-rows');
    const mCta = document.getElementById('modal-cta-btn');

    // Attach Click Events to Cards
    detailButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find which dance style was triggered
            const cardId = btn.closest('.dance-card').id;
            const styleKey = cardId.replace('card-', '');
            
            openDetailsModal(styleKey);
        });
    });

    function openDetailsModal(styleKey) {
        const data = danceStylesData[styleKey];
        if (!data) return;

        // Inject Data into Modal
        mTitle.textContent = data.title;
        mImg.src = data.image;
        mImg.alt = `High detail portrait of ${data.title}`;
        mOrigin.textContent = data.origin;
        mInstrument.textContent = data.instrument;
        mHistory.textContent = data.history;

        // Populate curriculum bullets
        mCurriculum.innerHTML = '';
        data.curriculum.forEach(step => {
            const li = document.createElement('li');
            li.textContent = step;
            mCurriculum.appendChild(li);
        });

        // Populate dynamic schedules rows
        mScheduleRows.innerHTML = '';
        data.schedules.forEach(sched => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${sched.code}</strong></td>
                <td>${sched.days}</td>
                <td>${sched.time}</td>
                <td><span class="pulse-indicator" style="border:none; background:rgba(212,175,55,0.05)">${sched.mode}</span></td>
            `;
            mScheduleRows.appendChild(tr);
        });

        // Set dynamic destination on modal enrollment button
        mCta.onclick = () => {
            closeModal();
            // Automatically pre-select style in the admission form
            const selectStyle = document.getElementById('adm-style');
            if (selectStyle) {
                selectStyle.value = styleKey;
                // Dispatch event to recalculate price or validation if any
                selectStyle.dispatchEvent(new Event('change'));
            }
        };

        // Open Modal Backdrop
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock main scroll
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock scroll
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    
    // Close modal when clicking backdrop area
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    // Keyboard ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ----------------------------------------------------------------------
    // 7. INTERACTIVE TUITION & CLASS CALCULATOR
    // ----------------------------------------------------------------------
    const calcModeRadios = document.querySelectorAll('input[name="calc-mode"]');
    const calcFrequencyInput = document.getElementById('calc-frequency');
    const freqDisplayVal = document.getElementById('freq-display-val');
    const styleCheckboxes = document.querySelectorAll('.style-calc-cb');
    
    // Display results pointers
    const priceDisplayVal = document.getElementById('estimated-price');
    const specStylesCount = document.getElementById('spec-styles-count');
    const specGuru = document.getElementById('spec-guru');
    const specMode = document.getElementById('spec-mode');

    function calculateTuition() {
        // Read Inputs
        let isOnline = document.getElementById('mode-online').checked;
        let frequency = parseInt(calcFrequencyInput.value);
        
        let selectedStyles = [];
        styleCheckboxes.forEach(cb => {
            if (cb.checked) selectedStyles.push(cb.value);
        });

        // Update classes per week display text
        freqDisplayVal.textContent = `${frequency} Sessions / wk`;

        // Validation: At least one style must be selected
        if (selectedStyles.length === 0) {
            priceDisplayVal.textContent = "0";
            specStylesCount.textContent = "0 Styles";
            specGuru.textContent = "N/A";
            specMode.textContent = "Please select at least 1 dance style";
            return;
        }

        // Base Tuition Fee logic
        // 2 classes/wk: ₹1800 base
        // 3 classes/wk: ₹2400 base
        // 5 classes/wk: ₹3600 base
        let baseRate = 2400;
        if (frequency === 2) baseRate = 1800;
        if (frequency === 5) baseRate = 3600;

        // Mode Modifier: Online classes are slightly discounted (lower campus overhead)
        let modeDiscount = isOnline ? 0.85 : 1.0; 

        // Multi-Style Multiplier: 
        // 1st style at full price. 
        // Subsequent styles added get a 35% discount on the base addition rate.
        let totalCalculatedFee = baseRate * modeDiscount;
        if (selectedStyles.length > 1) {
            for (let i = 1; i < selectedStyles.length; i++) {
                totalCalculatedFee += (baseRate * 0.65) * modeDiscount;
            }
        }

        // Round up to nearest ₹50 for tidy presentation
        totalCalculatedFee = Math.round(totalCalculatedFee / 50) * 50;

        // Render Values
        priceDisplayVal.textContent = totalCalculatedFee.toLocaleString('en-IN');
        specStylesCount.textContent = `${selectedStyles.length} Style${selectedStyles.length > 1 ? 's' : ''}`;

        // Determine Head Guru based on style profiles selected
        let guruName = "Instructor Priti";
        const hasOdissi = selectedStyles.includes('odissi');
        const hasKathak = selectedStyles.includes('kathak');
        const hasBharatanatyam = selectedStyles.includes('bharatanatyam');

        if (hasOdissi && hasKathak) {
            guruName = "Guru Shastri & Devdutt";
        } else if (hasOdissi) {
            guruName = "Guru Shastri K. Mohapatra";
        } else if (hasKathak) {
            guruName = "Guru Devdutt Roy";
        } else if (hasBharatanatyam) {
            guruName = "Guru Shastri & Academy Faculty";
        }
        specGuru.textContent = guruName;

        // Mode schedule text
        specMode.textContent = isOnline 
            ? "Online Interactive Live Room (Global)" 
            : "Offline Campus - Rasulgarh Center (Evening)";
    }

    // Attach listeners to calculator triggers
    if (calcFrequencyInput) {
        calcFrequencyInput.addEventListener('input', calculateTuition);
    }
    calcModeRadios.forEach(radio => radio.addEventListener('change', calculateTuition));
    styleCheckboxes.forEach(cb => cb.addEventListener('change', calculateTuition));

    // Run Initial Price Quote
    if (priceDisplayVal) calculateTuition();

    // Link calculator CTA button to Pre-fill Form values
    const btnCalcEnroll = document.getElementById('btn-calc-enroll');
    if (btnCalcEnroll) {
        btnCalcEnroll.addEventListener('click', () => {
            // Find selected inputs in calculator
            let isOnline = document.getElementById('mode-online').checked;
            let frequency = calcFrequencyInput.value;
            
            let firstSelectedStyle = "odissi";
            styleCheckboxes.forEach(cb => {
                if (cb.checked) firstSelectedStyle = cb.value;
            });

            // Pre-fill fields on main Admission Form
            const formStyle = document.getElementById('adm-style');
            const formMode = document.getElementById('adm-mode');
            const formFreq = document.getElementById('adm-frequency');

            if (formStyle) formStyle.value = firstSelectedStyle;
            if (formMode) formMode.value = isOnline ? 'online' : 'offline';
            if (formFreq) formFreq.value = frequency;
        });
    }

    // ----------------------------------------------------------------------
    // 8. DOUBLE-CHANNEL REGISTRATION HANDLING & MOCK DATABASE
    // ----------------------------------------------------------------------
    const admissionForm = document.getElementById('admission-form');
    const queryForm = document.getElementById('query-form');

    // Elements for Dynamic Student Profile Portal
    const portalSection = document.getElementById('student-portal');
    const pName = document.getElementById('portal-name');
    const pId = document.getElementById('portal-id');
    const pStyles = document.getElementById('portal-styles');
    const pFrequency = document.getElementById('portal-frequency');
    const pGuru = document.getElementById('portal-guru');
    const pModeBox = document.getElementById('portal-mode-box');
    const pAvatar = document.getElementById('portal-avatar');
    const pPriceDesc = document.getElementById('portal-price-desc');
    const pAccessDesc = document.getElementById('portal-access-desc');
    
    const btnPrintPortal = document.getElementById('btn-print-portal');
    const btnClearPortal = document.getElementById('btn-clear-portal');

    // Validation patterns
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    // Helper: Mark field state as invalid/valid
    function setFieldState(inputEl, isValid, errorSpanId) {
        const fieldEl = inputEl.closest('.form-field');
        const errSpan = document.getElementById(errorSpanId);
        
        if (isValid) {
            fieldEl.classList.remove('invalid');
            if (errSpan) errSpan.style.display = 'none';
        } else {
            fieldEl.classList.add('invalid');
            if (errSpan) errSpan.style.display = 'block';
        }
    }

    // Direct ADMISSION Form handler
    if (admissionForm) {
        // Real-time validations
        const fName = document.getElementById('adm-name');
        const fAge = document.getElementById('adm-age');
        const fEmail = document.getElementById('adm-email');
        const fPhone = document.getElementById('adm-phone');
        const fStyle = document.getElementById('adm-style');

        fName.addEventListener('blur', () => setFieldState(fName, fName.value.trim() !== '', 'err-adm-name'));
        fAge.addEventListener('blur', () => {
            const ageVal = parseInt(fAge.value);
            setFieldState(fAge, !isNaN(ageVal) && ageVal >= 4 && ageVal <= 90, 'err-adm-age');
        });
        fEmail.addEventListener('blur', () => setFieldState(fEmail, emailPattern.test(fEmail.value), 'err-adm-email'));
        fPhone.addEventListener('blur', () => setFieldState(fPhone, phonePattern.test(fPhone.value), 'err-adm-phone'));
        fStyle.addEventListener('change', () => setFieldState(fStyle, fStyle.value !== '', 'err-adm-style'));

        admissionForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Run bulk validation checks
            const isNameValid = fName.value.trim() !== '';
            const ageVal = parseInt(fAge.value);
            const isAgeValid = !isNaN(ageVal) && ageVal >= 4 && ageVal <= 90;
            const isEmailValid = emailPattern.test(fEmail.value);
            const isPhoneValid = phonePattern.test(fPhone.value);
            const isStyleValid = fStyle.value !== '';

            setFieldState(fName, isNameValid, 'err-adm-name');
            setFieldState(fAge, isAgeValid, 'err-adm-age');
            setFieldState(fEmail, isEmailValid, 'err-adm-email');
            setFieldState(fPhone, isPhoneValid, 'err-adm-phone');
            setFieldState(fStyle, isStyleValid, 'err-adm-style');

            if (isNameValid && isAgeValid && isEmailValid && isPhoneValid && isStyleValid) {
                // Form is 100% correct! Package Data
                const randomIdNum = Math.floor(1000 + Math.random() * 9000);
                const studentId = `PDA-2026-${randomIdNum}`;
                
                const studentRecord = {
                    name: fName.value.trim(),
                    age: ageVal,
                    email: fEmail.value.trim(),
                    phone: fPhone.value.trim(),
                    style: fStyle.value,
                    frequency: document.getElementById('adm-frequency').value,
                    mode: document.getElementById('adm-mode').value,
                    avatar: document.getElementById('adm-avatar').value,
                    studentId: studentId
                };

                // Store to local storage
                localStorage.setItem('pritis_academy_student', JSON.stringify(studentRecord));

                // Load to Dashboard
                loadStudentDashboard(studentRecord);

                // Show feedback alert & smooth scroll
                alert(`Congratulations ${studentRecord.name}! Your admission has been created successfully. Scroll below to view your digital student profile pass.`);
                
                // Reset form inputs
                admissionForm.reset();
            } else {
                // Focus first invalid element
                const firstInvalid = document.querySelector('.form-field.invalid input, .form-field.invalid select');
                if (firstInvalid) firstInvalid.focus();
            }
        });
    }

    // Fast QUERY Form handler
    if (queryForm) {
        const qName = document.getElementById('qry-name');
        const qPhone = document.getElementById('qry-phone');
        const qText = document.getElementById('qry-text');

        qName.addEventListener('blur', () => setFieldState(qName, qName.value.trim() !== '', 'err-qry-name'));
        qPhone.addEventListener('blur', () => setFieldState(qPhone, phonePattern.test(qPhone.value), 'err-qry-phone'));
        qText.addEventListener('blur', () => setFieldState(qText, qText.value.trim() !== '', 'err-qry-text'));

        queryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isNameValid = qName.value.trim() !== '';
            const isPhoneValid = phonePattern.test(qPhone.value);
            const isTextValid = qText.value.trim() !== '';

            setFieldState(qName, isNameValid, 'err-qry-name');
            setFieldState(qPhone, isPhoneValid, 'err-qry-phone');
            setFieldState(qText, isTextValid, 'err-qry-text');

            if (isNameValid && isPhoneValid && isTextValid) {
                alert(`Thank you, ${qName.value.trim()}! Your query is recorded. Our senior class coordinator at Rasulgarh center will call you back on ${qPhone.value} within the next 2 hours.`);
                queryForm.reset();
            }
        });
    }

    // ----------------------------------------------------------------------
    // 9. DASHBOARD PORTAL LOGIC & AUTO-LOAD
    // ----------------------------------------------------------------------
    function loadStudentDashboard(record) {
        if (!portalSection || !record) return;

        // Inject names and tags
        pName.textContent = record.name;
        pId.textContent = `ID: ${record.studentId}`;
        
        // Capitalize dance style
        const styleName = record.style.charAt(0).toUpperCase() + record.style.slice(1);
        pStyles.textContent = `${styleName} Heritage`;

        pFrequency.textContent = `${record.frequency} Classes Per Week`;

        // Guru Assignment matching
        let guru = "Guru Shastri K. Mohapatra";
        if (record.style === 'kathak') guru = "Guru Devdutt Roy";
        if (record.style === 'bollywood') guru = "Instructor Priti";
        pGuru.textContent = guru;

        // Update Avatar icon class based on selection
        let avatarIcon = 'fa-solid fa-user-tie';
        if (record.avatar === 'dance-pose-1') avatarIcon = 'fa-solid fa-hands-praying';
        if (record.avatar === 'dance-pose-2') avatarIcon = 'fa-solid fa-gopuram';
        if (record.avatar === 'dance-pose-3') avatarIcon = 'fa-solid fa-music';
        pAvatar.innerHTML = `<i class="${avatarIcon}"></i>`;

        // Compute localized invoice amount
        let baseRate = 2400;
        if (record.frequency === '2') baseRate = 1800;
        if (record.frequency === '5') baseRate = 3600;

        let modeDiscount = record.mode === 'online' ? 0.85 : 1.0;
        let finalFee = Math.round((baseRate * modeDiscount) / 50) * 50;

        pPriceDesc.textContent = `Your computed monthly tuition fee of ₹${finalFee.toLocaleString('en-IN')} has been locked for class code PDA-${record.style.toUpperCase().substring(0,2)}.`;

        // Setup joining instructions based on mode
        if (record.mode === 'online') {
            pModeBox.innerHTML = `<i class="fa-solid fa-laptop text-gold"></i> Online Live Room`;
            pAccessDesc.innerHTML = `<strong>Virtual Class Link:</strong> <a href='https://zoom.us/mock-academy-room' target='_blank' style='color:var(--accent); text-decoration:underline;'><i class='fa-solid fa-video'></i> Join Zoom Interactive Classroom</a>. Room passcode sent via email.`;
        } else {
            pModeBox.innerHTML = `<i class="fa-solid fa-gopuram text-gold"></i> Offline - Rasulgarh`;
            pAccessDesc.innerHTML = `<strong>Campus Guidelines:</strong> Report at Plot A-14, Rasulgarh Square Campus, 2nd Floor, Room 3A. Please bring a standard cotton dance dupatta/sash.`;
        }

        // Reveal section in DOM
        portalSection.classList.remove('hidden-section');

        // Smooth scroll to Dashboard portal
        portalSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Portal Actions - Reset / Delete
    if (btnClearPortal) {
        btnClearPortal.addEventListener('click', () => {
            if (confirm("Are you sure you want to cancel your locked quote, delete this digital ID pass, and clear the portal dashboard?")) {
                localStorage.removeItem('pritis_academy_student');
                portalSection.classList.add('hidden-section');
                alert("Your profile has been cleared. You are welcome to enroll again anytime!");
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // Portal Actions - Print Receipt / Save
    if (btnPrintPortal) {
        btnPrintPortal.addEventListener('click', () => {
            window.print();
        });
    }

    // AUTO-LOAD SYSTEM: Inspect if student already exists in LocalStorage
    const cachedStudent = localStorage.getItem('pritis_academy_student');
    if (cachedStudent) {
        try {
            const studentRecordObj = JSON.parse(cachedStudent);
            // Wait slightly for fonts and rendering layout to settle, then load portal
            setTimeout(() => {
                loadStudentDashboard(studentRecordObj);
            }, 800);
        } catch (err) {
            console.error("Error reading cached student register:", err);
        }
    }
});
