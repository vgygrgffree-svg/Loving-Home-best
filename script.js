// Loving Homes JavaScript - Single Page Application with Accessibility Features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initNavigation();
    initSmoothScrolling();
    initContactForm();
    initPackageButtons();
    initAccessibilityControls();
    initTranslation();
    initFontSizeControls();
    initTextToSpeech();
    
    // Show home screen by default
    showScreen('home');
});

// Translation System
const translations = {
    ar: {
        // Navigation
        'logo-title': 'لوفينغ هومز',
        'logo-subtitle': 'فندق الكلاب الفاخر',
        'nav-home': 'الرئيسية',
        'nav-about': 'من نحن',
        'nav-facilities': 'المرافق',
        'nav-packages': 'الباقات',
        'nav-gallery': 'معرض الصور',
        'nav-contact': 'اتصل بنا',
        
        // Home Section
        'hero-title': 'مرحباً في لوفينغ هومز',
        'hero-subtitle': 'فندق الكلاب الفاخر في هونغ كونغ',
        'hero-description': 'نقدم رعاية استثنائية ومرافق عالمية لمحبوبك',
        'hero-cta': 'احجز الآن',
        'feature-rooms-title': '🏠 غرف فاخرة',
        'feature-rooms-desc': 'تدفئة وتبريد تحت الأرضية وتلفزيون',
        'feature-outdoor-title': '🌿 مراعي آمنة',
        'feature-outdoor-desc': 'مساحات خارجية آمنة للعب والتمرين',
        'feature-transport-title': '🚗 خدمة التوصيل',
        'feature-transport-desc': 'نقل من وإلى المكان',
        
        // About Section
        'about-title': 'من نحن',
        'about-text1': 'لوفينغ هومز هو فندق للكلاب يقع في هونغ كونغ، متخصص في تقديم خدمات رعاية فائقة الجودة للكلاب. شهدت الشركة مؤخرًا زيادة في الطلب على المرافق والمنتجات التي تقدمها، ونسعى دائماً لتلبية احتياجات عملائنا.',
        'about-text2': 'نحن نؤمن بأن كل كلب يستقبل الرعاية والحب الذي يستحقه، وهذا هو ما يدفعنا لتقديم أفضل الخدمات والمرافق في هونغ كونغ.',
        'stat-years': '10+',
        'stat-years-label': 'سنوات خبرة',
        'stat-clients': '1000+',
        'stat-clients-label': 'عميل سعيد',
        'stat-service': '24/7',
        'stat-service-label': 'خدمة بيطرية',
        
        // Facilities Section
        'facilities-title': 'مرافقنا',
        'facility-grooming-title': 'صالة للحلاقة ومنتجع',
        'facility-grooming-desc': 'خدمات تجميل واسترخاء احترافية',
        'facility-rooms-title': 'غرف مزودة بتدفئة/تبريد',
        'facility-rooms-desc': 'تدفئة وتبريد تحت الأرضية وتلفزيون',
        'facility-transport-title': 'خدمة التوصيل',
        'facility-transport-desc': 'نقل "من وإلى المكان"',
        'facility-outdoor-title': 'مراعي خارجية آمنة',
        'facility-outdoor-desc': 'مساحات آمنة للعب والتمرين',
        'facility-vet-title': 'خدمات بيطرية',
        'facility-vet-desc': 'متاحة على مدار 24 ساعة',
        'facility-monitoring-title': 'مراقبة الحيوانات الأليفة',
        'facility-monitoring-desc': 'مراقبة مستمرة على مدار الساعة',
        'facility-walking-title': 'التمشية في الغابات',
        'facility-walking-desc': 'جولات مشي طبيعية',
        'facility-grass-title': 'مساحة عشب خاصة',
        'facility-grass-desc': 'مناطق لعب مخصصة',
        'facility-indoor-title': 'حظيرة لعب داخلية',
        'facility-indoor-desc': 'مناطق لعب آمنة داخلية',
        
        // Packages Section
        'packages-title': 'باقاتنا',
        'package-classic-title': 'باقة كلاسيكية',
        'package-classic-price': 'من HKD 200/يوم',
        'package-classic-feature1': '✓ المشي ثلاث مرات يومياً',
        'package-classic-feature2': '✓ ممارسة ثلاثة أنشطة يومياً',
        'package-classic-feature3': '✓ حظيرة لعب داخلية',
        'package-classic-feature4': '✓ منطقة للاسترخاء',
        'package-classic-feature5': '✓ جلسة حلاقة وتنظيف',
        'package-premium-title': 'باقة مميزة',
        'package-premium-price': 'من HKD 350/يوم',
        'package-premium-feature1': '✓ المشي أربع مرات يومياً',
        'package-premium-feature2': '✓ ممارسة أربعة أنشطة يومياً',
        'package-premium-feature3': '✓ مساحة عشب خاصة',
        'package-premium-feature4': '✓ تحديثات وصور يومية',
        'package-premium-feature5': '✓ مكافآت حسب الاتفاق',
        'package-basic-title': 'باقة اليوم',
        'package-basic-price': 'من HKD 150/يوم',
        'package-basic-feature1': '✓ المشي مرتين يومياً',
        'package-basic-feature2': '✓ منطقة لعب خارجية',
        'package-basic-feature3': '✓ مسار الرشاقة',
        'package-basic-feature4': '✓ حفر حفرة في الرمل',
        'package-popular': 'الأكثر شعبية',
        'package-select-btn': 'اختر الباقة',
        'custom-package-title': 'باقات مخصصة',
        'custom-package-desc': 'تتوفر حزم مخصصة للإقامات الطويلة أو للكلاب ذات المتطلبات الإضافية. يجب على العملاء الاتصال بالشركة لترتيب أي حزم مخصصة.',
        'custom-package-btn': 'اطلب باقة مخصصة',
        
        // Gallery Section
        'gallery-title': 'معرض الصور',
        
        // Contact Section
        'contact-title': 'اتصل بنا',
        'contact-info-title': 'معلومات الاتصال',
        'contact-address-label': '📍 العنوان:',
        'contact-address': 'هونغ كونغ، الصين',
        'contact-phone-label': '📞 الهاتف:',
        'contact-phone': '+852 1234 5678',
        'contact-email-label': '📧 البريد الإلكتروني:',
        'contact-email': 'info@lovinghomes.hk',
        'contact-hours-label': '🕐 ساعات العمل:',
        'contact-hours': '24/7 - خدمة على مدار الساعة',
        'contact-form-title': 'أرسل لنا رسالة',
        'form-name-label': 'الاسم',
        'form-email-label': 'البريد الإلكتروني',
        'form-phone-label': 'الهاتف',
        'form-message-label': 'الرسالة',
        'form-submit-btn': 'إرسال الرسالة',

        // Footer Section (NEW)
        'footer-text': '© 2026 لوفينغ هومز - جميع الحقوق محفوظة',
        'footer-privacy': 'سياسة الخصوصية',
        'footer-terms': 'الشروط والأحكام'
    },
    en: {
        // Navigation
        'logo-title': 'Loving Homes',
        'logo-subtitle': 'Luxury Dog Hotel',
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-facilities': 'Facilities',
        'nav-packages': 'Packages',
        'nav-gallery': 'Gallery',
        'nav-contact': 'Contact',
        
        // Home Section
        'hero-title': 'Welcome to Loving Homes',
        'hero-subtitle': 'Luxury Dog Hotel in Hong Kong',
        'hero-description': 'We provide exceptional care and world-class facilities for your beloved pet',
        'hero-cta': 'Book Now',
        'feature-rooms-title': '🏠 Luxury Rooms',
        'feature-rooms-desc': 'Underfloor heating/cooling and TV',
        'feature-outdoor-title': '🌿 Safe Pastures',
        'feature-outdoor-desc': 'Safe outdoor spaces for play and exercise',
        'feature-transport-title': '🚗 Delivery Service',
        'feature-transport-desc': 'Transportation to and from',
        
        // About Section
        'about-title': 'About Us',
        'about-text1': 'Loving Homes is a dog hotel located in Hong Kong, specializing in providing high-quality care services for dogs. The company has recently seen an increase in demand for the facilities and products it offers, and we always strive to meet our customers\' needs.',
        'about-text2': 'We believe that every dog deserves the care and love they deserve, and this is what drives us to provide the best services and facilities in Hong Kong.',
        'stat-years': '10+',
        'stat-years-label': 'Years Experience',
        'stat-clients': '1000+',
        'stat-clients-label': 'Happy Clients',
        'stat-service': '24/7',
        'stat-service-label': 'Veterinary Service',
        
        // Facilities Section
        'facilities-title': 'Our Facilities',
        'facility-grooming-title': 'Grooming Salon & Spa',
        'facility-grooming-desc': 'Professional beauty and relaxation services',
        'facility-rooms-title': 'Heated/Cooled Rooms',
        'facility-rooms-desc': 'Underfloor heating/cooling and TV',
        'facility-transport-title': 'Delivery Service',
        'facility-transport-desc': 'Transportation "to and from"',
        'facility-outdoor-title': 'Safe Outdoor Pastures',
        'facility-outdoor-desc': 'Safe spaces for play and exercise',
        'facility-vet-title': 'Veterinary Services',
        'facility-vet-desc': 'Available 24 hours',
        'facility-monitoring-title': 'Pet Monitoring',
        'facility-monitoring-desc': 'Continuous 24-hour monitoring',
        'facility-walking-title': 'Forest Walks',
        'facility-walking-desc': 'Natural walking tours',
        'facility-grass-title': 'Private Grass Area',
        'facility-grass-desc': 'Dedicated play areas',
        'facility-indoor-title': 'Indoor Play Barn',
        'facility-indoor-desc': 'Safe indoor play areas',
        
        // Packages Section
        'packages-title': 'Our Packages',
        'package-classic-title': 'Classic Package',
        'package-classic-price': 'From HKD 200/day',
        'package-classic-feature1': '✓ Three walks daily',
        'package-classic-feature2': '✓ Three activities daily',
        'package-classic-feature3': '✓ Indoor play barn',
        'package-classic-feature4': '✓ Relaxation area',
        'package-classic-feature5': '✓ Grooming and cleaning session',
        'package-premium-title': 'Premium Package',
        'package-premium-price': 'From HKD 350/day',
        'package-premium-feature1': '✓ Four walks daily',
        'package-premium-feature2': '✓ Four activities daily',
        'package-premium-feature3': '✓ Private grass area',
        'package-premium-feature4': '✓ Daily updates/photos',
        'package-premium-feature5': '✓ Rewards (as agreed with pet owner)',
        'package-basic-title': 'Day Package',
        'package-basic-price': 'From HKD 150/day',
        'package-basic-feature1': '✓ Two walks daily',
        'package-basic-feature2': '✓ Outdoor play area',
        'package-basic-feature3': '✓ Agility course',
        'package-basic-feature4': '✓ Sand pit digging',
        'package-popular': 'Most Popular',
        'package-select-btn': 'Select Package',
        'custom-package-title': 'Custom Packages',
        'custom-package-desc': 'Custom packages are available for long stays or dogs with additional requirements. Customers should contact the company to arrange any custom packages.',
        'custom-package-btn': 'Request Custom Package',
        
        // Gallery Section
        'gallery-title': 'Gallery',
        
        // Contact Section
        'contact-title': 'Contact Us',
        'contact-info-title': 'Contact Information',
        'contact-address-label': '📍 Address:',
        'contact-address': 'Hong Kong, China',
        'contact-phone-label': '📞 Phone:',
        'contact-phone': '+852 1234 5678',
        'contact-email-label': '📧 Email:',
        'contact-email': 'info@lovinghomes.hk',
        'contact-hours-label': '🕐 Hours:',
        'contact-hours': '24/7 - Around the clock service',
        'contact-form-title': 'Send us a message',
        'form-name-label': 'Name',
        'form-email-label': 'Email',
        'form-phone-label': 'Phone',
        'form-message-label': 'Message',
        'form-submit-btn': 'Send Message',

        // Footer Section (NEW)
        'footer-text': '© 2026 Loving Homes - All Rights Reserved',
        'footer-privacy': 'Privacy Policy',
        'footer-terms': 'Terms & Conditions'
    }
};

let currentLanguage = 'ar';
let currentFontSize = 'normal';
let speechSynthesis = window.speechSynthesis;
let isSpeaking = false;

// Initialize accessibility controls
function initAccessibilityControls() {
    const translateBtn = document.getElementById('translateBtn');
    const fontIncreaseBtn = document.getElementById('fontIncreaseBtn');
    const fontDecreaseBtn = document.getElementById('fontDecreaseBtn');
    const speakBtn = document.getElementById('speakBtn');

    translateBtn.addEventListener('click', toggleLanguage);
    fontIncreaseBtn.addEventListener('click', increaseFontSize);
    fontDecreaseBtn.addEventListener('click', decreaseFontSize);
    speakBtn.addEventListener('click', toggleTextToSpeech);
}

// Translation functionality
function initTranslation() {
    // Set initial language
    updateLanguage('ar');
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    updateLanguage(currentLanguage);
    
    // Update button text
    const translateBtn = document.querySelector('#translateBtn .access-text');
    translateBtn.textContent = currentLanguage === 'ar' ? 'EN' : 'AR';
}

function updateLanguage(lang) {
    // Update HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.className = lang === 'ar' ? '' : 'ltr';
    
    // Update all translatable elements
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update page title
    document.title = lang === 'ar' 
        ? 'لوفينغ هومز - فندق للكلاب في هونغ كونغ'
        : 'Loving Homes - Dog Hotel in Hong Kong';
}

// Font size controls
function initFontSizeControls() {
    setFontSize('normal');
}

function increaseFontSize() {
    const sizes = ['small', 'normal', 'large', 'extra-large'];
    const currentIndex = sizes.indexOf(currentFontSize);
    const nextIndex = Math.min(currentIndex + 1, sizes.length - 1);
    setFontSize(sizes[nextIndex]);
}

function decreaseFontSize() {
    const sizes = ['small', 'normal', 'large', 'extra-large'];
    const currentIndex = sizes.indexOf(currentFontSize);
    const prevIndex = Math.max(currentIndex - 1, 0);
    setFontSize(sizes[prevIndex]);
}

function setFontSize(size) {
    currentFontSize = size;
    document.body.className = document.body.className.replace(/font-size-\w+/, '');
    document.body.classList.add(`font-size-${size}`);
    
    // Update button states
    const increaseBtn = document.getElementById('fontIncreaseBtn');
    const decreaseBtn = document.getElementById('fontDecreaseBtn');
    
    // Disable buttons if at limits
    decreaseBtn.disabled = size === 'small';
    increaseBtn.disabled = size === 'extra-large';
    
    // Update button opacity
    decreaseBtn.style.opacity = size === 'small' ? '0.5' : '1';
    increaseBtn.style.opacity = size === 'extra-large' ? '0.5' : '1';
}

// Text-to-speech functionality
function initTextToSpeech() {
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
        const speakBtn = document.getElementById('speakBtn');
        speakBtn.style.display = 'none';
        return;
    }
}

function toggleTextToSpeech() {
    if (isSpeaking) {
        stopSpeaking();
    } else {
        startSpeaking();
    }
}

function startSpeaking() {
    // Get current screen content
    const activeScreen = document.querySelector('.screen.active');
    const textContent = getScreenTextContent(activeScreen);
    
    if (!textContent) return;
    
    // Create utterance
    const utterance = new SpeechSynthesisUtterance(textContent);
    utterance.lang = currentLanguage === 'ar' ? 'ar-SA' : 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 0.8;
    
    // Set up event handlers
    utterance.onstart = () => {
        isSpeaking = true;
        updateSpeakButton(true);
    };
    
    utterance.onend = () => {
        isSpeaking = false;
        updateSpeakButton(false);
    };
    
    utterance.onerror = () => {
        isSpeaking = false;
        updateSpeakButton(false);
    };
    
    // Start speaking
    speechSynthesis.speak(utterance);
}

function stopSpeaking() {
    speechSynthesis.cancel();
    isSpeaking = false;
    updateSpeakButton(false);
}

function updateSpeakButton(speaking) {
    const speakBtn = document.getElementById('speakBtn');
    const icon = speakBtn.querySelector('.access-icon');
    
    if (speaking) {
        icon.textContent = '🔇';
        speakBtn.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
    } else {
        icon.textContent = '🔊';
        speakBtn.style.background = 'linear-gradient(135deg, #1e3c72, #667eea)';
    }
}

function getScreenTextContent(screen) {
    if (!screen) return '';
    
    // Get all text content from the screen, excluding buttons and navigation
    const textElements = screen.querySelectorAll('h1, h2, h3, p, li, strong, label');
    const texts = Array.from(textElements).map(el => el.textContent.trim());
    
    // Filter out empty texts and navigation items
    const filteredTexts = texts.filter(text => 
        text && 
        !text.includes('🔊') && 
        !text.includes('🌐') && 
        !text.includes('A+') && 
        !text.includes('A-')
    );
    
    return filteredTexts.join('. ');
}

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showScreen(targetId);
        });
    });
}

// Screen management
function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        targetScreen.scrollIntoView({ behavior: 'smooth' });
    }

    // Update active nav link
    updateActiveNavLink(screenId);
}

// Update active navigation link
function updateActiveNavLink(screenId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${screenId}`) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling
function initSmoothScrolling() {
    // Add smooth scrolling behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Scroll to specific section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        showScreen(sectionId);
    }
}

// Contact form handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                message: formData.get('message')
            };

            // Validate form
            if (!validateContactForm(data)) {
                return;
            }

            // Show success message
            showContactSuccess();
            
            // Reset form
            contactForm.reset();
        });
    }
}

// Validate contact form
function validateContactForm(data) {
    let isValid = true;

    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        showFieldError('name', 'الرجاء إدخال اسم صحيح');
        isValid = false;
    } else {
        clearFieldError('name');
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError('email', 'الرجاء إدخال بريد إلكتروني صحيح');
        isValid = false;
    } else {
        clearFieldError('email');
    }

    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        showFieldError('message', 'الرجاء إدخال رسالة تحتوي على 10 أحرف على الأقل');
        isValid = false;
    } else {
        clearFieldError('message');
    }

    return isValid;
}

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const existingError = field.parentNode.querySelector('.error-message');
    
    if (existingError) {
        existingError.remove();
    }

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';
    
    field.style.borderColor = '#e74c3c';
    field.parentNode.appendChild(errorDiv);
}

// Clear field error
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const existingError = field.parentNode.querySelector('.error-message');
    
    if (existingError) {
        existingError.remove();
    }
    
    field.style.borderColor = '#e9ecef';
}

// Show contact success message
function showContactSuccess() {
    // Create success modal
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="success-icon">✓</div>
            <h3>تم الإرسال بنجاح!</h3>
            <p>شكراً لتواصلك معنا. سنتواصل معك في أقرب وقت ممكن.</p>
            <button class="modal-close">حسناً</button>
        </div>
    `;

    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        padding: 3rem;
        border-radius: 15px;
        text-align: center;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;

    const successIcon = modal.querySelector('.success-icon');
    successIcon.style.cssText = `
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #27ae60, #2ecc71);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        margin: 0 auto 1rem;
    `;

    const modalClose = modal.querySelector('.modal-close');
    modalClose.style.cssText = `
        background: linear-gradient(135deg, #1e3c72, #667eea);
        color: white;
        border: none;
        padding: 12px 30px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
        margin-top: 1.5rem;
    `;

    document.body.appendChild(modal);

    // Close modal
    modalClose.addEventListener('click', function() {
        modal.remove();
    });

    // Auto close after 5 seconds
    setTimeout(() => {
        if (document.body.contains(modal)) {
            modal.remove();
        }
    }, 5000);
}

// Package buttons handling
function initPackageButtons() {
    const packageButtons = document.querySelectorAll('.package-btn');
    
    packageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const packageCard = this.closest('.package-card');
            const packageName = packageCard.querySelector('h3').textContent;
            const packagePrice = packageCard.querySelector('.price').textContent;
            
            showPackageModal(packageName, packagePrice);
        });
    });
}

// Show package selection modal
function showPackageModal(packageName, price) {
    const modal = document.createElement('div');
    modal.className = 'package-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>اختيار الباقة</h3>
            <p>لقد اخترت: <strong>${packageName}</strong></p>
            <p>السعر: <strong>${price}</strong></p>
            <p>لإتمام الحجز، يرجى التواصل معنا عبر الهاتف أو ملء نموذج الاتصال.</p>
            <div class="modal-buttons">
                <button class="modal-contact-btn">اتصل بنا</button>
                <button class="modal-close-btn">إغلاق</button>
            </div>
        </div>
    `;

    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        padding: 2.5rem;
        border-radius: 15px;
        text-align: center;
        max-width: 450px;
        animation: slideIn 0.3s ease;
    `;

    const modalButtons = modal.querySelector('.modal-buttons');
    modalButtons.style.cssText = `
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 1.5rem;
    `;

    const contactBtn = modal.querySelector('.modal-contact-btn');
    contactBtn.style.cssText = `
        background: linear-gradient(135deg, #1e3c72, #667eea);
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
    `;

    const closeBtn = modal.querySelector('.modal-close-btn');
    closeBtn.style.cssText = `
        background: #e9ecef;
        color: #2c3e50;
        border: none;
        padding: 12px 25px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
    `;

    document.body.appendChild(modal);

    // Handle button clicks
    contactBtn.addEventListener('click', function() {
        modal.remove();
        scrollToSection('contact');
    });

    closeBtn.addEventListener('click', function() {
        modal.remove();
    });

    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideIn {
        from { 
            opacity: 0;
            transform: translateY(-30px);
        }
        to { 
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Gallery image lightbox functionality
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    
    galleryItems.forEach(img => {
        img.addEventListener('click', function() {
            createLightbox(this.src, this.alt);
        });
    });
}

// Create lightbox for gallery images
function createLightbox(imgSrc, imgAlt) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="${imgSrc}" alt="${imgAlt}">
            <button class="lightbox-close">&times;</button>
        </div>
    `;

    // Add lightbox styles
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const lightboxContent = lightbox.querySelector('.lightbox-content');
    lightboxContent.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
    `;

    const img = lightbox.querySelector('img');
    img.style.cssText = `
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: 10px;
    `;

    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        padding: 0;
    `;

    document.body.appendChild(lightbox);

    // Close lightbox
    closeBtn.addEventListener('click', function() {
        lightbox.remove();
    });

    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.remove();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            lightbox.remove();
        }
    });
}

// Initialize gallery lightbox when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initGalleryLightbox, 100);
});

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.facility-card, .package-card, .gallery-item, .stat');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initScrollAnimations, 200);
});