
// BSmart Website JavaScript
// Modern, accessible, and performant code

class BSmart {
    constructor() {
        this.currentLanguage = this.getStoredLanguage() || 'ro';
        this.translations = {};
        this.isScrolling = false;
        this.lastScrollTop = 0;
        
        this.init();
    }

    async init() {
        await this.loadTranslations();
        this.setupEventListeners();
        this.initializeComponents();
        this.updateLanguage(this.currentLanguage);
        this.createParticles();
        this.initLazyLoading();
        
        // Initialize 3D scene if not reduced motion
        if (!this.prefersReducedMotion()) {
            this.init3DScene();
        }
    }

    // Language System
    async loadTranslations() {
        this.translations = {
            ro: {
                // Navigation
                'nav.home': 'Acasă',
                'nav.services': 'Servicii',
                'nav.bitrix24': 'Bitrix24',
                'nav.cases': 'Cazuri',
                'nav.about': 'Despre',
                'nav.contact': 'Contact',

                // Hero Section
                'hero.title': 'Transformă-ți afacerea cu<br><span class="hero__highlight">soluții CRM inteligente</span>',
                'hero.description': 'Integrăm, automatizăm și optimizăm procesele tale de vânzări cu tehnologii de vârf. De la CRM până la chatbots și landing pages personalizate.',
                'hero.cta_primary': 'Consultație Gratuită',
                'hero.cta_secondary': 'Descoperă Serviciile',

                // Services
                'services.title': 'Serviciile Noastre',
                'services.subtitle': 'Soluții complete pentru digitalizarea și automatizarea afacerii tale',
                'services.crm.title': 'Integrare CRM',
                'services.crm.description': 'Implementăm și configurăm sisteme CRM adaptate perfect nevoilor tale',
                'services.automation.title': 'Automatizări Vânzări',
                'services.automation.description': 'Automatizăm procesele de vânzări și suport pentru eficiență maximă',
                'services.pbx.title': 'Telefonie PBX',
                'services.pbx.description': 'Sisteme de telefonie inteligente integrate cu CRM-ul tău',
                'services.whatsapp.title': 'WhatsApp Business',
                'services.whatsapp.description': 'Integrare WhatsApp Business API pentru comunicare automată',
                'services.landing.title': 'Landing Pages + Chatbots',
                'services.landing.description': 'Pagini de destinație optimizate și chatbots inteligente pentru conversii maxime',
                'services.consulting.title': 'Consultanță',
                'services.consulting.description': 'Strategii personalizate pentru optimizarea proceselor de business',
                'services.featured': 'Recomandat',

                // Bitrix24
                'bitrix.title': 'Soluții Bitrix24',
                'bitrix.subtitle': 'Platformă completă pentru managementul relațiilor cu clienții',
                'bitrix.crm.title': 'CRM Integrat',
                'bitrix.crm.description': 'Gestionează leads, contacte și oportunități într-o singură platformă',
                'bitrix.pbx.title': 'Telefonie PBX',
                'bitrix.pbx.description': 'Sistem telefonic integrat cu înregistrarea apelurilor',
                'bitrix.social.title': 'Rețele Sociale',
                'bitrix.social.description': 'Integrare cu WhatsApp, Facebook și alte platforme sociale',
                'bitrix.automation.title': 'Automatizări',
                'bitrix.automation.description': 'Fluxuri de lucru automatizate pentru eficiență maximă',

                // Cases
                'cases.title': 'Studii de Caz',
                'cases.subtitle': 'Rezultate concrete pentru clienții noștri',
                'cases.case1.title': 'E-commerce Fashion',
                'cases.case1.description': 'Implementare completă CRM cu automatizări pentru procesarea comenzilor și suportul clienților.',
                'cases.case1.metric1': 'Creșterea vânzărilor',
                'cases.case1.metric2': 'Timp procesare leads',
                'cases.case2.title': 'Consultanță Juridică',
                'cases.case2.description': 'Sistem complet de management clienți cu telefonie integrată și chatbot pentru programări.',
                'cases.case2.metric1': 'Lead-uri calificate',
                'cases.case2.metric2': 'Rata de conversie',
                'cases.case3.title': 'Servicii IT',
                'cases.case3.description': 'Automatizare completă a proceselor de ticketing și suport cu integrare WhatsApp Business.',
                'cases.case3.metric1': 'Costuri operaționale',
                'cases.case3.metric2': 'Productivitatea echipei',

                // About
                'about.title': 'Despre BSmart',
                'about.description': 'Cu peste 5 ani de experiență în digitalizarea afacerilor, BSmart este partenerul tău de încredere pentru transformarea digitală. Echipa noastră de experți combină cunoștințele tehnice avansate cu înțelegerea profundă a nevoilor de business.',
                'about.feature1.title': 'Expertiză Dovedită',
                'about.feature1.description': 'Peste 100 de proiecte implementate cu succes',
                'about.feature2.title': 'Suport 24/7',
                'about.feature2.description': 'Echipa noastră este mereu disponibilă pentru tine',
                'about.feature3.title': 'Soluții Personalizate',
                'about.feature3.description': 'Fiecare proiect este adaptat nevoilor tale unice',
                'about.stat1': 'Proiecte',
                'about.stat2': 'Ani Experiență',
                'about.stat3': 'Suport',

                // Contact
                'contact.title': 'Contactează-ne',
                'contact.subtitle': 'Începe transformarea digitală a afacerii tale astăzi',
                'contact.address.title': 'Adresa',
                'contact.address.value': 'Chișinău, Moldova',
                'contact.phone.title': 'Telefon',
                'contact.email.title': 'Email',
                'contact.form.name': 'Nume complet',
                'contact.form.company': 'Compania',
                'contact.form.email': 'Email',
                'contact.form.phone': 'Telefon',
                'contact.form.interest.placeholder': 'Selectează serviciul de interes',
                'contact.form.interest.crm': 'Integrare CRM',
                'contact.form.interest.automation': 'Automatizări',
                'contact.form.interest.pbx': 'Telefonie PBX',
                'contact.form.interest.whatsapp': 'WhatsApp Business',
                'contact.form.interest.landing': 'Landing Pages',
                'contact.form.interest.chatbots': 'Chatbots',
                'contact.form.interest.consulting': 'Consultanță',
                'contact.form.interest.other': 'Altceva',
                'contact.form.message': 'Mesajul tău',
                'contact.form.gdpr': 'Sunt de acord cu prelucrarea datelor personale conform GDPR',
                'contact.form.submit': 'Trimite Mesajul',
                'contact.form.success': 'Mesajul a fost trimis cu succes! Vă vom contacta în curând.',
                'contact.form.error': 'A apărut o eroare. Vă rugăm să încercați din nou.',

                // Footer
                'footer.description': 'Transformăm afacerile prin tehnologie și inovație',
                'footer.services.title': 'Servicii',
                'footer.services.crm': 'Integrare CRM',
                'footer.services.automation': 'Automatizări',
                'footer.services.pbx': 'Telefonie PBX',
                'footer.services.consulting': 'Consultanță',
                'footer.company.title': 'Companie',
                'footer.company.about': 'Despre noi',
                'footer.company.cases': 'Studii de caz',
                'footer.company.contact': 'Contact',
                'footer.copyright': 'Toate drepturile rezervate.'
            },
            ru: {
                // Navigation
                'nav.home': 'Главная',
                'nav.services': 'Услуги',
                'nav.bitrix24': 'Bitrix24',
                'nav.cases': 'Кейсы',
                'nav.about': 'О нас',
                'nav.contact': 'Контакты',

                // Hero Section
                'hero.title': 'Трансформируйте ваш бизнес с<br><span class="hero__highlight">умными CRM решениями</span>',
                'hero.description': 'Интегрируем, автоматизируем и оптимизируем ваши процессы продаж с помощью передовых технологий. От CRM до чат-ботов и персонализированных лендингов.',
                'hero.cta_primary': 'Бесплатная Консультация',
                'hero.cta_secondary': 'Узнать об Услугах',

                // Services
                'services.title': 'Наши Услуги',
                'services.subtitle': 'Комплексные решения для цифровизации и автоматизации вашего бизнеса',
                'services.crm.title': 'Интеграция CRM',
                'services.crm.description': 'Внедряем и настраиваем CRM системы, идеально адаптированные под ваши потребности',
                'services.automation.title': 'Автоматизация Продаж',
                'services.automation.description': 'Автоматизируем процессы продаж и поддержки для максимальной эффективности',
                'services.pbx.title': 'Телефония PBX',
                'services.pbx.description': 'Умные телефонные системы, интегрированные с вашей CRM',
                'services.whatsapp.title': 'WhatsApp Business',
                'services.whatsapp.description': 'Интеграция WhatsApp Business API для автоматического общения',
                'services.landing.title': 'Лендинги + Чат-боты',
                'services.landing.description': 'Оптимизированные целевые страницы и умные чат-боты для максимальных конверсий',
                'services.consulting.title': 'Консалтинг',
                'services.consulting.description': 'Персонализированные стратегии для оптимизации бизнес-процессов',
                'services.featured': 'Рекомендуем',

                // Bitrix24
                'bitrix.title': 'Решения Bitrix24',
                'bitrix.subtitle': 'Полная платформа для управления отношениями с клиентами',
                'bitrix.crm.title': 'Интегрированная CRM',
                'bitrix.crm.description': 'Управляйте лидами, контактами и возможностями на одной платформе',
                'bitrix.pbx.title': 'Телефония PBX',
                'bitrix.pbx.description': 'Интегрированная телефонная система с записью звонков',
                'bitrix.social.title': 'Социальные Сети',
                'bitrix.social.description': 'Интеграция с WhatsApp, Facebook и другими социальными платформами',
                'bitrix.automation.title': 'Автоматизация',
                'bitrix.automation.description': 'Автоматизированные рабочие процессы для максимальной эффективности',

                // Cases
                'cases.title': 'Кейсы',
                'cases.subtitle': 'Конкретные результаты для наших клиентов',
                'cases.case1.title': 'E-commerce Мода',
                'cases.case1.description': 'Полная реализация CRM с автоматизацией для обработки заказов и поддержки клиентов.',
                'cases.case1.metric1': 'Рост продаж',
                'cases.case1.metric2': 'Время обработки лидов',
                'cases.case2.title': 'Юридическая Консультация',
                'cases.case2.description': 'Полная система управления клиентами с интегрированной телефонией и чат-ботом для записи.',
                'cases.case2.metric1': 'Квалифицированные лиды',
                'cases.case2.metric2': 'Коэффициент конверсии',
                'cases.case3.title': 'IT Услуги',
                'cases.case3.description': 'Полная автоматизация процессов тикетинга и поддержки с интеграцией WhatsApp Business.',
                'cases.case3.metric1': 'Операционные расходы',
                'cases.case3.metric2': 'Продуктивность команды',

                // About
                'about.title': 'О BSmart',
                'about.description': 'С более чем 5-летним опытом в цифровизации бизнеса, BSmart является вашим надежным партнером для цифровой трансформации. Наша команда экспертов сочетает передовые технические знания с глубоким пониманием бизнес-потребностей.',
                'about.feature1.title': 'Проверенная Экспертиза',
                'about.feature1.description': 'Более 100 успешно реализованных проектов',
                'about.feature2.title': 'Поддержка 24/7',
                'about.feature2.description': 'Наша команда всегда доступна для вас',
                'about.feature3.title': 'Персонализированные Решения',
                'about.feature3.description': 'Каждый проект адаптирован под ваши уникальные потребности',
                'about.stat1': 'Проекты',
                'about.stat2': 'Лет Опыта',
                'about.stat3': 'Поддержка',

                // Contact
                'contact.title': 'Связаться с нами',
                'contact.subtitle': 'Начните цифровую трансформацию вашего бизнеса сегодня',
                'contact.address.title': 'Адрес',
                'contact.address.value': 'Кишинев, Молдова',
                'contact.phone.title': 'Телефон',
                'contact.email.title': 'Email',
                'contact.form.name': 'Полное имя',
                'contact.form.company': 'Компания',
                'contact.form.email': 'Email',
                'contact.form.phone': 'Телефон',
                'contact.form.interest.placeholder': 'Выберите интересующую услугу',
                'contact.form.interest.crm': 'Интеграция CRM',
                'contact.form.interest.automation': 'Автоматизация',
                'contact.form.interest.pbx': 'Телефония PBX',
                'contact.form.interest.whatsapp': 'WhatsApp Business',
                'contact.form.interest.landing': 'Лендинги',
                'contact.form.interest.chatbots': 'Чат-боты',
                'contact.form.interest.consulting': 'Консалтинг',
                'contact.form.interest.other': 'Другое',
                'contact.form.message': 'Ваше сообщение',
                'contact.form.gdpr': 'Я согласен с обработкой персональных данных в соответствии с GDPR',
                'contact.form.submit': 'Отправить Сообщение',
                'contact.form.success': 'Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.',
                'contact.form.error': 'Произошла ошибка. Пожалуйста, попробуйте снова.',

                // Footer
                'footer.description': 'Трансформируем бизнес через технологии и инновации',
                'footer.services.title': 'Услуги',
                'footer.services.crm': 'Интеграция CRM',
                'footer.services.automation': 'Автоматизация',
                'footer.services.pbx': 'Телефония PBX',
                'footer.services.consulting': 'Консалтинг',
                'footer.company.title': 'Компания',
                'footer.company.about': 'О нас',
                'footer.company.cases': 'Кейсы',
                'footer.company.contact': 'Контакты',
                'footer.copyright': 'Все права защищены.'
            },
            en: {
                // Navigation
                'nav.home': 'Home',
                'nav.services': 'Services',
                'nav.bitrix24': 'Bitrix24',
                'nav.cases': 'Cases',
                'nav.about': 'About',
                'nav.contact': 'Contact',

                // Hero Section
                'hero.title': 'Transform your business with<br><span class="hero__highlight">smart CRM solutions</span>',
                'hero.description': 'We integrate, automate and optimize your sales processes with cutting-edge technologies. From CRM to chatbots and personalized landing pages.',
                'hero.cta_primary': 'Free Consultation',
                'hero.cta_secondary': 'Discover Services',

                // Services
                'services.title': 'Our Services',
                'services.subtitle': 'Complete solutions for digitizing and automating your business',
                'services.crm.title': 'CRM Integration',
                'services.crm.description': 'We implement and configure CRM systems perfectly adapted to your needs',
                'services.automation.title': 'Sales Automation',
                'services.automation.description': 'We automate sales and support processes for maximum efficiency',
                'services.pbx.title': 'PBX Telephony',
                'services.pbx.description': 'Smart phone systems integrated with your CRM',
                'services.whatsapp.title': 'WhatsApp Business',
                'services.whatsapp.description': 'WhatsApp Business API integration for automated communication',
                'services.landing.title': 'Landing Pages + Chatbots',
                'services.landing.description': 'Optimized landing pages and smart chatbots for maximum conversions',
                'services.consulting.title': 'Consulting',
                'services.consulting.description': 'Personalized strategies for business process optimization',
                'services.featured': 'Recommended',

                // Bitrix24
                'bitrix.title': 'Bitrix24 Solutions',
                'bitrix.subtitle': 'Complete platform for customer relationship management',
                'bitrix.crm.title': 'Integrated CRM',
                'bitrix.crm.description': 'Manage leads, contacts and opportunities in a single platform',
                'bitrix.pbx.title': 'PBX Telephony',
                'bitrix.pbx.description': 'Integrated phone system with call recording',
                'bitrix.social.title': 'Social Networks',
                'bitrix.social.description': 'Integration with WhatsApp, Facebook and other social platforms',
                'bitrix.automation.title': 'Automation',
                'bitrix.automation.description': 'Automated workflows for maximum efficiency',

                // Cases
                'cases.title': 'Case Studies',
                'cases.subtitle': 'Concrete results for our clients',
                'cases.case1.title': 'E-commerce Fashion',
                'cases.case1.description': 'Complete CRM implementation with automation for order processing and customer support.',
                'cases.case1.metric1': 'Sales Growth',
                'cases.case1.metric2': 'Lead Processing Time',
                'cases.case2.title': 'Legal Consulting',
                'cases.case2.description': 'Complete client management system with integrated telephony and chatbot for appointments.',
                'cases.case2.metric1': 'Qualified Leads',
                'cases.case2.metric2': 'Conversion Rate',
                'cases.case3.title': 'IT Services',
                'cases.case3.description': 'Complete automation of ticketing and support processes with WhatsApp Business integration.',
                'cases.case3.metric1': 'Operational Costs',
                'cases.case3.metric2': 'Team Productivity',

                // About
                'about.title': 'About BSmart',
                'about.description': 'With over 5 years of experience in business digitization, BSmart is your trusted partner for digital transformation. Our team of experts combines advanced technical knowledge with deep understanding of business needs.',
                'about.feature1.title': 'Proven Expertise',
                'about.feature1.description': 'Over 100 successfully implemented projects',
                'about.feature2.title': '24/7 Support',
                'about.feature2.description': 'Our team is always available for you',
                'about.feature3.title': 'Personalized Solutions',
                'about.feature3.description': 'Each project is adapted to your unique needs',
                'about.stat1': 'Projects',
                'about.stat2': 'Years Experience',
                'about.stat3': 'Support',

                // Contact
                'contact.title': 'Contact Us',
                'contact.subtitle': 'Start your business digital transformation today',
                'contact.address.title': 'Address',
                'contact.address.value': 'Chisinau, Moldova',
                'contact.phone.title': 'Phone',
                'contact.email.title': 'Email',
                'contact.form.name': 'Full Name',
                'contact.form.company': 'Company',
                'contact.form.email': 'Email',
                'contact.form.phone': 'Phone',
                'contact.form.interest.placeholder': 'Select service of interest',
                'contact.form.interest.crm': 'CRM Integration',
                'contact.form.interest.automation': 'Automation',
                'contact.form.interest.pbx': 'PBX Telephony',
                'contact.form.interest.whatsapp': 'WhatsApp Business',
                'contact.form.interest.landing': 'Landing Pages',
                'contact.form.interest.chatbots': 'Chatbots',
                'contact.form.interest.consulting': 'Consulting',
                'contact.form.interest.other': 'Other',
                'contact.form.message': 'Your Message',
                'contact.form.gdpr': 'I agree with the processing of personal data in accordance with GDPR',
                'contact.form.submit': 'Send Message',
                'contact.form.success': 'Message sent successfully! We will contact you soon.',
                'contact.form.error': 'An error occurred. Please try again.',

                // Footer
                'footer.description': 'Transforming businesses through technology and innovation',
                'footer.services.title': 'Services',
                'footer.services.crm': 'CRM Integration',
                'footer.services.automation': 'Automation',
                'footer.services.pbx': 'PBX Telephony',
                'footer.services.consulting': 'Consulting',
                'footer.company.title': 'Company',
                'footer.company.about': 'About Us',
                'footer.company.cases': 'Case Studies',
                'footer.company.contact': 'Contact',
                'footer.copyright': 'All rights reserved.'
            }
        };
    }

    getStoredLanguage() {
        return localStorage.getItem('bsmart-language');
    }

    setStoredLanguage(lang) {
        localStorage.setItem('bsmart-language', lang);
    }

    updateLanguage(lang) {
        this.currentLanguage = lang;
        this.setStoredLanguage(lang);
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Update all translatable elements
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.translations[lang]?.[key];
            if (translation) {
                element.innerHTML = translation;
            }
        });
        
        // Update language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }

    // Event Listeners
    setupEventListeners() {
        // Language switcher
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.updateLanguage(btn.dataset.lang);
            });
        });

        // Mobile menu toggle
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        navToggle?.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu on link click
        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle?.classList.remove('active');
                navMenu?.classList.remove('active');
            });
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Header scroll behavior
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            if (this.isScrolling) return;
            
            this.isScrolling = true;
            requestAnimationFrame(() => {
                const header = document.getElementById('header');
                const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
                
                if (currentScroll > lastScrollTop && currentScroll > 100) {
                    // Scrolling down
                    header.classList.add('header--hidden');
                } else {
                    // Scrolling up
                    header.classList.remove('header--hidden');
                }
                
                lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
                this.isScrolling = false;
            });
        });

        // Contact form
        const contactForm = document.getElementById('contact-form');
        contactForm?.addEventListener('submit', this.handleFormSubmit.bind(this));

        // Intersection Observer for animations
        this.setupScrollAnimations();
    }

    // Components
    initializeComponents() {
        this.initBitrixSlider();
        this.initContactForm();
    }

    initBitrixSlider() {
        const slides = document.querySelectorAll('.bitrix__slide');
        const dots = document.querySelectorAll('.bitrix__dot');
        const prevBtn = document.querySelector('.bitrix__prev');
        const nextBtn = document.querySelector('.bitrix__next');
        
        let currentSlide = 0;
        
        const showSlide = (index) => {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        };
        
        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        };
        
        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        };
        
        nextBtn?.addEventListener('click', nextSlide);
        prevBtn?.addEventListener('click', prevSlide);
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });
        
        // Auto-advance slides
        setInterval(nextSlide, 5000);
    }

    initContactForm() {
        const form = document.getElementById('contact-form');
        const inputs = form?.querySelectorAll('.form__input, .form__textarea');
        
        // Floating label animation
        inputs?.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
            
            // Check if input has value on load
            if (input.value) {
                input.parentElement.classList.add('focused');
            }
        });
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const statusElement = document.getElementById('form-status');
        const submitButton = form.querySelector('button[type="submit"]');
        
        // Disable submit button
        submitButton.disabled = true;
        submitButton.textContent = 'Se trimite...';
        
        try {
            // Using EmailJS for form submission
            const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    service_id: 'service_bsmart',
                    template_id: 'template_contact',
                    user_id: 'user_bsmart_public_key',
                    template_params: {
                        name: formData.get('name'),
                        company: formData.get('company'),
                        email: formData.get('email'),
                        phone: formData.get('phone'),
                        interest: formData.get('interest'),
                        message: formData.get('message'),
                        to_email: 'morari.nicolae1998@gmail.com'
                    }
                })
            });
            
            if (response.ok) {
                statusElement.className = 'form__status success';
                statusElement.textContent = this.translations[this.currentLanguage]['contact.form.success'];
                form.reset();
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            statusElement.className = 'form__status error';
            statusElement.textContent = this.translations[this.currentLanguage]['contact.form.error'];
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = this.translations[this.currentLanguage]['contact.form.submit'];
        }
    }

    // 3D Scene (optional, lightweight)
    init3DScene() {
        const hero3D = document.getElementById('hero-3d');
        if (!hero3D) return;
        
        // Create a simple CSS 3D transform animation
        const createFloatingElement = (delay = 0) => {
            const element = document.createElement('div');
            element.style.cssText = `
                position: absolute;
                width: 100px;
                height: 100px;
                background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
                border-radius: 50%;
                opacity: 0.1;
                animation: float 6s ease-in-out infinite;
                animation-delay: ${delay}s;
            `;
            return element;
        };
        
        // Add floating elements
        for (let i = 0; i < 3; i++) {
            const element = createFloatingElement(i * 2);
            element.style.left = `${20 + i * 30}%`;
            element.style.top = `${20 + i * 20}%`;
            hero3D.appendChild(element);
        }
    }

    // Particles System
    createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: var(--accent-color);
                border-radius: 50%;
                opacity: ${Math.random() * 0.5 + 0.1};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
        
        // Add particle animation CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                0% {
                    transform: translateY(100vh) translateX(0px);
                    opacity: 0;
                }
                10% {
                    opacity: 0.5;
                }
                90% {
                    opacity: 0.5;
                }
                100% {
                    transform: translateY(-100px) translateX(100px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Scroll Animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-up');
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animationElements = document.querySelectorAll(`
            .service__card,
            .case__card,
            .about__feature,
            .contact__item,
            .bitrix__slide
        `);
        
        animationElements.forEach(el => observer.observe(el));
    }

    // Lazy Loading
    initLazyLoading() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Utility Methods
    prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new BSmart();
});

// Service Worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
