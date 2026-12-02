function _isVersionSegment(seg, curVer) {
    return Boolean(seg && (seg === curVer || /^v?\d+(\.\d+)*$/.test(seg) || seg === 'main' || seg === 'latest'));
}

async function _resolveReachablePath(candidates) {
    for (const candidate of candidates) {
        if (!candidate) continue;
        try {
            const response = await fetch(candidate, { method: 'HEAD' });
            if (response.ok) return candidate;
        } catch (e) {
            return candidate;
        }
    }
    return '';
}

// Language & Version Switching
async function switchLanguage(lang) {
    try {
        localStorage.setItem('preferred_lang', lang);
    } catch (e) {}

    // On What's New page, toggle directly between English and Dutch release feeds
    if (typeof window.setWhatsNewLanguage === 'function') {
        window.setWhatsNewLanguage(lang);
        return;
    }

    const currentPath = window.location.pathname;
    const isDutch = /^\/nl(\/|$)/.test(currentPath);
    const currentLang = isDutch ? 'nl' : 'en';

    if (lang === currentLang) return;

    const curVer = (window.CURQ_CONFIG && window.CURQ_CONFIG.currentVersion) || '18.0';
    let trimmed = currentPath.replace(/^\/+/, '');
    if (isDutch) {
        trimmed = trimmed.replace(/^nl\/?/, '');
    }

    let pathVersion = '';
    let docPath = trimmed;
    const match = trimmed.match(/^([^\/]+)\/(.*)$/);
    if (match && _isVersionSegment(match[1], curVer)) {
        pathVersion = match[1];
        docPath = match[2];
    }

    if (!docPath) docPath = 'index.html';

    const targetVer = pathVersion || curVer;
    const candidates = lang === 'nl'
        ? [
            pathVersion ? `/nl/${targetVer}/${docPath}` : null,
            `/nl/${docPath}`,
            pathVersion ? `/nl/${targetVer}/index.html` : null,
            '/nl/index.html',
        ]
        : [
            pathVersion ? `/${targetVer}/${docPath}` : null,
            `/${docPath}`,
            pathVersion ? `/${targetVer}/index.html` : null,
            '/index.html',
        ];

    const primaryTarget = candidates.find(Boolean) || '/';
    if (primaryTarget === currentPath) return;

    if (window.location.protocol === 'file:') {
        window.location.href = primaryTarget + window.location.search;
        return;
    }

    const resolved = await _resolveReachablePath(candidates);
    if (resolved) {
        window.location.href = resolved + window.location.search;
    }
}

function switchVersion(targetUrl) {
    if (targetUrl) {
        window.location.href = targetUrl;
    }
}

function onSidebarVersionChange(selectEl) {
    if (!selectEl) return;
    const selectedOption = selectEl.options[selectEl.selectedIndex];
    const targetUrl = selectedOption.value;
    const ver = selectedOption.getAttribute('data-version') || selectEl.value;

    if (ver) {
        localStorage.setItem('curq_doc_version', ver);
    }

    if (targetUrl && (targetUrl.includes('.html') || targetUrl.includes('/'))) {
        window.location.href = targetUrl;
        return;
    }

    if (ver) {
        window.location.href = '/' + encodeURIComponent(ver) + '/index.html';
    }
}

function syncSidebarVersionSelector() {
    if (typeof showReleaseForVersion !== 'function') return;
    const savedVer = localStorage.getItem('curq_doc_version');
    if (!savedVer) return;

    document.querySelectorAll('.version-selector').forEach(sel => {
        for (let i = 0; i < sel.options.length; i++) {
            const opt = sel.options[i];
            const optVer = opt.getAttribute('data-version') || opt.value;
            if (optVer === savedVer) {
                sel.selectedIndex = i;
                break;
            }
        }
    });
}

function initSelectorControls() {
    const isDutch = /^\/nl(\/|$)/.test(window.location.pathname);
    const currentLang = isDutch ? 'nl' : 'en';

    document.querySelectorAll('.language-selector').forEach(sel => {
        sel.value = currentLang;
        sel.addEventListener('change', () => switchLanguage(sel.value));
    });

    try {
        localStorage.setItem('preferred_lang', currentLang);
    } catch (e) {}

    document.querySelectorAll('.version-selector').forEach(sel => {
        sel.addEventListener('change', () => onSidebarVersionChange(sel));
    });

    syncSidebarVersionSelector();
}

window.switchLanguage = switchLanguage;
window.switchVersion = switchVersion;
window.onSidebarVersionChange = onSidebarVersionChange;
