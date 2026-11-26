
const languageToggle = document.getElementById('language-toggle');

const title = document.getElementById('title');
const description = document.getElementById('description');

const englishOption = document.getElementById('english-option');
const portugueseOption = document.getElementById('portuguese-option');

let currentLanguage = 'en';

const translations = {
    en: {
        title: 'Improve your front-end skills by building projects',
        description: 'Scan the QR code to visit Frontend Mentor and take your coding skills to the next level',
        imageAlt: 'QR Code to access Frontend Mentor',
        buttonLabel: 'Change language'
    },

    pt: {
        title: 'Melhore suas habilidades em front-end criando projetos',
        description: 'Escaneie o QR Code para visitar o Frontend Mentor e elevar suas habilidades de programação',
        imageAlt: 'QR Code para acessar o Frontend Mentor',
        buttonLabel: 'Alterar idioma'
    }
};

languageToggle.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'en' ? 'pt' : 'en';

    const language = translations[currentLanguage];

    title.textContent = language.title;
    description.textContent = language.description;

    document.getElementById('qr-image').alt = language.imageAlt;

    document.documentElement.lang = currentLanguage;

    languageToggle.setAttribute('aria-label', language.buttonLabel);

    englishOption.classList.toggle('active', currentLanguage === 'en');
    portugueseOption.classList.toggle('active', currentLanguage === 'pt');
});
