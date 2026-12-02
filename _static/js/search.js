// CURQ Documentation Search Engine (MiniSearch + Mark.js)
(function () {
    const searchCache = new Map();
    const MODULE_DISPLAY_MAP = {
        'accounting': 'Accounting',
        'articles': 'Articles',
        'calendar': 'Calendar',
        'contacts': 'Contacts',
        'crm': 'CRM',
        'dashboards': 'Dashboards',
        'discuss': 'Discuss',
        'email-marketing': 'Email Marketing',
        'expenses': 'Expenses',
        'general-settings': 'General Settings',
        'helpdesk': 'Helpdesk',
        'inventory': 'Inventory',
        'project': 'Project',
        'purchase': 'Purchase',
        'sales': 'Sales',
        'time-off': 'Time Off',
        'timesheet': 'Timesheet',
        'website': 'Website',
    };
    const SECTION_DISPLAY_MAP = {
        'manual': 'Manual',
        'articles': 'Article',
        'article': 'Article',
        'faq': 'FAQ',
        'faqs': 'FAQ',
        'procedures': 'Procedure',
        'procedure': 'Procedure',
        'tutorials': 'Tutorial',
        'tutorial': 'Tutorial',
        'how-to': 'How-To',
        'howto': 'How-To',
        'explanation': 'Explanation',
        'explanations': 'Explanation',
        'reference': 'Reference',
        'references': 'Reference',
        'getting-started': 'Getting Started',
        'getting started': 'Getting Started',
        'configurations': 'Configurations',
        'task-guides': 'Task Guides',
        'task guides': 'Task Guides',
        'core-concepts': 'Core Concepts',
        'core concepts': 'Core Concepts',
        'settings-and-fields': 'Settings and Fields',
        'settings and fields': 'Settings and Fields',
    };

    let miniSearch = null;

    function debounce(func, delay = 200) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), delay);
        };
    }

    function parseDocMetadata(docname) {
        const parts = docname.split('/');
        let moduleName = 'General';
        let sectionName = 'Article';

        if (parts.length >= 2 && parts[0] === 'docs') {
            const p1 = parts[1].toLowerCase();
            if (p1 === 'faq') {
                return { module: 'General', section: 'FAQ', metaLine: 'FAQ · General' };
            }
            if (p1 === 'support') {
                return { module: 'Support', section: 'Contact', metaLine: 'Contact · Support' };
            }
            const rawMod = parts[1];
            moduleName = MODULE_DISPLAY_MAP[rawMod.toLowerCase()] || rawMod;
            if (parts.length >= 3) {
                const rawSec = parts[2].toLowerCase();
                sectionName = SECTION_DISPLAY_MAP[rawSec]
                    || rawSec.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
            }
        }

        return {
            module: moduleName,
            section: sectionName,
            metaLine: `${sectionName} · ${moduleName}`
        };
    }

    function cleanTitle(title) {
        if (!title) return '';
        return title
            .replace(/^\d+(\.\d+)*\s*/, '')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .trim();
    }

    function buildMiniSearchIndex(index) {
        if (!index || !index.docnames) return;

        if (typeof MiniSearch === 'undefined') {
            window.addEventListener('load', () => buildMiniSearchIndex(index));
            return;
        }

        const docCount = index.docnames.length;
        const docs = [];
        let baseUrl = '/';
        if (window.location.protocol === 'file:') {
            baseUrl = (window.CURQ_CONFIG && window.CURQ_CONFIG.baseUrl) || '';
        } else if (window.CURQ_CONFIG && typeof window.CURQ_CONFIG.baseUrl === 'string') {
            baseUrl = new URL(window.CURQ_CONFIG.baseUrl || '.', window.location.href).pathname;
        } else {
            const segs = window.location.pathname.split('/').filter(Boolean);
            const isVer = s => Boolean(s && (/^v?\d+(\.\d+)*$/.test(s) || s === 'main' || s === 'latest'));
            if (segs[0] === 'nl') {
                baseUrl = (segs.length > 1 && isVer(segs[1])) ? `/nl/${segs[1]}/` : '/nl/';
            } else if (segs.length > 0 && isVer(segs[0])) {
                baseUrl = `/${segs[0]}/`;
            }
        }

        for (let id = 0; id < docCount; id++) {
            const docname = index.docnames[id] || '';
            if (
                !docname ||
                docname === 'index' ||
                docname.includes('popular_articles') ||
                docname.includes('landing_faq')
            ) {
                continue;
            }

            const title = cleanTitle((index.titles && index.titles[id]) || '');
            const meta = parseDocMetadata(docname);

            const headings = [];
            if (index.alltitles) {
                for (const hText in index.alltitles) {
                    const entries = index.alltitles[hText];
                    for (let i = 0; i < entries.length; i++) {
                        if (entries[i][0] === id) {
                            headings.push(cleanTitle(hText));
                        }
                    }
                }
            }

            const keywords = [];
            if (index.terms) {
                for (const term in index.terms) {
                    const d = index.terms[term];
                    if (Array.isArray(d) ? d.includes(id) : d === id) {
                        keywords.push(term);
                    }
                }
            }

            docs.push({
                id,
                title,
                docname,
                module: meta.module,
                section: meta.section,
                metaLine: meta.metaLine,
                headings: headings.join(' '),
                firstHeading: headings[0] || '',
                keywords: keywords.join(' '),
                url: baseUrl + docname + '.html'
            });
        }

        miniSearch = new MiniSearch({
            fields: ['title', 'module', 'section', 'headings', 'keywords'],
            storeFields: ['title', 'module', 'section', 'metaLine', 'firstHeading', 'docname', 'url'],
            searchOptions: {
                boost: { title: 4, module: 2.5, section: 2, headings: 1.5, keywords: 1 },
                prefix: true,
                fuzzy: 0.2
            }
        });

        miniSearch.addAll(docs);
    }

    window.Search = {
        setIndex: function (index) {
            buildMiniSearchIndex(index);
        }
    };

    function loadSearchIndex() {
        if (window.CURQ_CONFIG && window.CURQ_CONFIG.searchIndexUrl) {
            const script = document.createElement('script');
            script.src = window.CURQ_CONFIG.searchIndexUrl;
            document.head.appendChild(script);
        }
    }

    function searchDocumentation(rawQuery) {
        const query = rawQuery.trim();
        if (!query || !miniSearch) return [];

        const key = query.toLowerCase();
        if (searchCache.has(key)) {
            return searchCache.get(key);
        }

        const results = miniSearch.search(query, {
            prefix: true,
            fuzzy: query.length > 3 ? 0.2 : false,
            combineWith: 'AND'
        }).filter(res => {
            const doc = (res.docname || '').toLowerCase();
            return !doc.includes('popular_articles') && !doc.includes('landing_faq') && doc !== 'index';
        }).slice(0, 15);

        searchCache.set(key, results);
        return results;
    }

    function renderSearchResults(results, labelElement, resultsContainer, query) {
        if (!query || !query.trim()) {
            labelElement.textContent = 'SEARCH';
            resultsContainer.innerHTML = '';
            return;
        }

        labelElement.textContent = `RESULTS FOR "${query.toUpperCase()}"`;

        if (!miniSearch) {
            resultsContainer.innerHTML = '<p class="search-status-msg">Loading search index...</p>';
            return;
        }

        if (results.length === 0) {
            resultsContainer.innerHTML = `<p class="search-status-msg">No results found for "${query}".</p>`;
            return;
        }

        resultsContainer.innerHTML = results.map((res, index) => {
            const snippet = res.firstHeading
                ? `Section: ${res.firstHeading}`
                : `Documentation resource for ${res.section} in ${res.module}.`;

            return `
                <a href="${res.url}" class="search-result-card${index === 0 ? ' selected' : ''}" data-index="${index}">
                    <div class="search-result-content">
                        <div class="search-result-header">
                            <h4 class="search-result-title">${res.title}</h4>
                            <span class="search-result-badge">${res.metaLine}</span>
                        </div>
                        <p class="search-result-snippet">${snippet}</p>
                    </div>
                    <div class="search-result-arrow-wrap">
                        <i class="fa-solid fa-arrow-right"></i>
                    </div>
                </a>
            `;
        }).join('');

        if (typeof Mark !== 'undefined') {
            const marker = new Mark(resultsContainer);
            marker.mark(query.trim().split(/\s+/).filter(t => t.length > 0), {
                className: 'search-highlight',
                separateWordSearch: true
            });
        }
    }

    function setupKeyboardNavigation(inputEl, resultsContainer, onClose) {
        let selectedIndex = 0;

        resultsContainer._resetSelection = function () {
            selectedIndex = 0;
        };

        const getCards = () => Array.from(resultsContainer.querySelectorAll('.search-result-card'));

        function updateSelection(cards) {
            cards.forEach((card, idx) => {
                const isSel = (idx === selectedIndex);
                card.classList.toggle('selected', isSel);
                if (isSel) {
                    card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                }
            });
        }

        resultsContainer.addEventListener('mouseover', (e) => {
            const card = e.target.closest('.search-result-card');
            if (card && resultsContainer.contains(card)) {
                const cards = getCards();
                const idx = cards.indexOf(card);
                if (idx !== -1) {
                    selectedIndex = idx;
                    updateSelection(cards);
                }
            }
        });

        inputEl.addEventListener('keydown', (e) => {
            const cards = getCards();
            if (cards.length === 0) return;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                selectedIndex = (selectedIndex + 1) % cards.length;
                updateSelection(cards);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                selectedIndex = (selectedIndex - 1 + cards.length) % cards.length;
                updateSelection(cards);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const target = cards[selectedIndex] || cards[0];
                const targetUrl = target?.getAttribute('href');
                if (targetUrl) window.location.href = targetUrl;
            } else if (e.key === 'Escape') {
                e.preventDefault();
                if (onClose) onClose();
            }
        });
    }

    function setupSearchInput(inputEl, labelEl, resultsEl, containerEl, onClose) {
        if (!inputEl) return;

        const debouncedSearch = debounce((query) => {
            if (query.length > 0) {
                if (containerEl) containerEl.style.display = 'block';
                const results = searchDocumentation(query);
                renderSearchResults(results, labelEl, resultsEl, query);
                resultsEl._resetSelection?.();
            } else {
                if (containerEl) containerEl.style.display = 'none';
                labelEl.textContent = 'SEARCH';
                resultsEl.innerHTML = '';
            }
        }, 150);

        inputEl.addEventListener('input', (e) => debouncedSearch(e.target.value.trim()));
        setupKeyboardNavigation(inputEl, resultsEl, onClose);

        if (resultsEl) {
            resultsEl.addEventListener('click', (e) => {
                if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
                const card = e.target.closest('.search-result-card');
                if (card && resultsEl.contains(card)) {
                    const url = card.getAttribute('href');
                    if (url && url !== '#' && !url.startsWith('javascript:')) {
                        e.preventDefault();
                        window.location.href = url;
                    }
                }
            });
        }
    }

    function initSearch() {
        loadSearchIndex();

        const landingInput = document.getElementById('landing-search-input');
        const landingDropdown = document.getElementById('landing-search-dropdown');
        const landingLabel = document.getElementById('landing-search-results-label');
        const landingResults = document.getElementById('landing-search-results');

        if (landingInput) {
            setupSearchInput(landingInput, landingLabel, landingResults, landingDropdown, () => {
                landingDropdown.style.display = 'none';
            });

            document.getElementById('close-landing-search')?.addEventListener('click', () => {
                landingDropdown.style.display = 'none';
                landingInput.value = '';
            });
        }

        const searchModal = document.getElementById('search-modal');
        const modalInput = document.getElementById('search-modal-input');
        const modalLabel = document.getElementById('search-results-label');
        const modalResults = document.getElementById('search-modal-results');

        if (searchModal && modalInput) {
            window.openSearchModal = function () {
                searchModal.classList.add('active');
                modalInput.focus();
            };

            window.closeSearchModal = function () {
                searchModal.classList.remove('active');
                modalInput.value = '';
                if (modalLabel) modalLabel.textContent = 'SEARCH';
                if (modalResults) modalResults.innerHTML = '';
            };

            document.querySelector('.close-modal')?.addEventListener('click', window.closeSearchModal);
            searchModal.addEventListener('click', function (e) {
                if (e.target === this) window.closeSearchModal();
            });

            setupSearchInput(modalInput, modalLabel, modalResults, null, window.closeSearchModal);

            document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                    e.preventDefault();
                    if (!searchModal.classList.contains('active')) {
                        window.openSearchModal();
                    }
                }
            });
        }
    }

    window.initSearch = initSearch;
})();
