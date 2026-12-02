function setWhatsNewLanguage(lang) {
    var isNl = (lang === 'nl' || lang === 'nl_NL');
    var enHeader = document.getElementById('whats-new-header-en');
    var nlHeader = document.getElementById('whats-new-header-nl');
    var enFeed = document.getElementById('whats-new-feed-en');
    var nlFeed = document.getElementById('whats-new-feed-nl');

    if (enHeader) enHeader.classList.toggle('whats-new-hidden', isNl);
    if (nlHeader) nlHeader.classList.toggle('whats-new-hidden', !isNl);
    if (enFeed) enFeed.classList.toggle('whats-new-hidden', isNl);
    if (nlFeed) nlFeed.classList.toggle('whats-new-hidden', !isNl);

    try {
        localStorage.setItem('preferred_lang', isNl ? 'nl' : 'en');
    } catch (e) {}

    // Synchronize all language selector dropdowns
    document.querySelectorAll('.language-selector').forEach(function(sel) {
        sel.value = isNl ? 'nl' : 'en';
    });
}

// Expose globally so main.js switchLanguage calls it
window.setWhatsNewLanguage = setWhatsNewLanguage;

(function initWhatsNewLanguage() {
    var preferred = 'en';
    try {
        var urlLang = new URLSearchParams(window.location.search).get('lang');
        preferred = urlLang || localStorage.getItem('preferred_lang') || 'en';
    } catch (e) {}

    if (preferred === 'nl' || preferred === 'nl_NL') {
        setWhatsNewLanguage('nl');
    }
})();
