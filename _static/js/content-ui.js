// Content UI Enhancements (Cards, FAQ Accordion, Image Viewer, Related Docs, Mermaid)
function createCardElement(url, title, subtitle, type) {
    const card = document.createElement('a');
    card.href = url || 'javascript:void(0)';

    if (type === 'search-result' || type === 'quick-action') {
        card.className = `search-result-card custom-card-override ${type === 'quick-action' ? 'qa-card-override' : ''}`;
        card.innerHTML = `
            <div class="search-result-content">
                <div class="search-result-header"><h4 class="search-result-title">${title}</h4></div>
                <span class="search-result-snippet">${subtitle}</span>
            </div>
            ${url && url !== 'javascript:void(0)' ? '<div class="search-result-arrow-wrap"><i class="fa-solid fa-arrow-right"></i></div>' : ''}
        `;
    } else {
        card.className = type;
        card.innerHTML = `<div><h3>${title}</h3><p>${subtitle}</p></div><i class="fa-solid fa-arrow-right"></i>`;
    }
    return card;
}

function extractCardData(headingEl) {
    const linkEl = headingEl.querySelector('a.reference.internal, a.reference.external');
    if (!linkEl) return null;
    let pEl = headingEl.nextElementSibling;
    while (pEl && pEl.tagName !== 'P') pEl = pEl.nextElementSibling;
    return {
        url: linkEl.getAttribute('href') || '#',
        title: linkEl.textContent.trim(),
        subtitle: pEl ? pEl.textContent.trim() : '',
        pEl
    };
}

function formatOverviewCards() {
    if (!window.location.pathname.toLowerCase().includes('/00-overview')) return;

    const headings = Array.from(document.querySelectorAll('.sphinx-content h2'))
        .filter(h => h.querySelector('a.reference.internal'));
    if (!headings.length) return;

    const grid = document.createElement('div');
    grid.className = 'custom-overview-grid';
    headings[0].closest('section')?.before(grid);

    headings.forEach(h2 => {
        const data = extractCardData(h2);
        if (data) {
            grid.appendChild(createCardElement(data.url, data.title, data.subtitle, 'search-result'));
            h2.closest('section')?.style.setProperty('display', 'none');
        }
    });
}

function formatQuickActionTables() {
    document.querySelectorAll('.sphinx-content h3').forEach(h => {
        if (!h.textContent.includes('Quick Actions')) return;
        const table = h.nextElementSibling;
        if (!table || table.tagName !== 'TABLE') return;

        const grid = document.createElement('div');
        grid.className = 'custom-overview-grid qa-grid-margin';

        table.querySelectorAll('tbody td').forEach(cell => {
            const strong = cell.querySelector('strong');
            if (!strong) return;
            const title = strong.textContent.trim();
            const link = cell.querySelector('a');
            const url = link ? link.getAttribute('href') : 'javascript:void(0)';

            const clone = cell.cloneNode(true);
            clone.querySelectorAll('a, strong').forEach(el => el.remove());
            const subtitle = clone.textContent.replace(/^[\s:\-\–\—]+/, '').replace(/\s+/g, ' ').trim();

            grid.appendChild(createCardElement(url, title, subtitle, 'quick-action'));
        });

        table.before(grid);
        table.style.display = 'none';
    });
}

function formatLandingPageCards() {
    document.querySelector('#welcome-to-curq-documentation h1')?.style.setProperty('display', 'none');

    [
        { sel: '.popular-articles-section .container', grid: 'article-grid', card: 'article-card' },
        { sel: '.faq-section .container', grid: 'faq-list', card: 'faq-card' }
    ].forEach(({ sel, grid, card }) => {
        const container = document.querySelector(sel);
        if (!container) return;

        container.querySelectorAll('p.rubric').forEach(p => {
            if (!p.querySelector('a')) {
                const h2 = document.createElement('h2');
                h2.innerHTML = p.innerHTML;
                h2.className = p.className;
                p.replaceWith(h2);
            }
        });

        const headings = Array.from(container.querySelectorAll('h2, p.rubric')).filter(el => el.querySelector('a.reference'));
        if (!headings.length) return;

        const gridEl = document.createElement('div');
        gridEl.className = grid;
        container.appendChild(gridEl);

        headings.forEach(h => {
            const data = extractCardData(h);
            if (data) {
                gridEl.appendChild(createCardElement(data.url, data.title, data.subtitle, card));
                h.style.display = 'none';
                if (data.pEl) data.pEl.style.display = 'none';
            }
        });
    });
}

function closeSiblingAccordions(exceptSection) {
    document.querySelectorAll('.faq-accordion-item.open').forEach(item => {
        if (item !== exceptSection) {
            item.classList.remove('open');
            const otherAnswer = item.querySelector('.faq-answer');
            if (otherAnswer) otherAnswer.style.maxHeight = '0px';
        }
    });
}

function openAccordionSection(section) {
    closeSiblingAccordions(section);
    section.classList.add('open');
    const ans = section.querySelector('.faq-answer');
    const inner = section.querySelector('.faq-answer-inner');
    if (ans && inner) {
        ans.style.maxHeight = inner.scrollHeight + 40 + 'px';
    }
}

function formatFaqCards() {
    const path = window.location.pathname.toLowerCase();
    const mainContent = document.querySelector('.sphinx-content');
    if (!mainContent) return;

    if (!mainContent.dataset.faqDelegated) {
        mainContent.addEventListener('click', (e) => {
            const header = e.target.closest('.faq-accordion-header');
            if (!header) return;

            const section = header.closest('.faq-accordion-item');
            const answerDiv = section?.querySelector('.faq-answer');
            if (!section || !answerDiv) return;

            if (section.classList.contains('open')) {
                section.classList.remove('open');
                answerDiv.style.maxHeight = '0px';
            } else {
                openAccordionSection(section);
            }
        });
        mainContent.dataset.faqDelegated = 'true';
    }

    const isFaqPage = path.includes('/faq')
        || path.endsWith('/faq.html')
        || document.querySelector('.sphinx-content h1')?.textContent.toLowerCase().includes('faq');
    if (!isFaqPage) return;

    const sections = Array.from(mainContent.querySelectorAll('section')).filter(sec => {
        const heading = sec.querySelector('h2, h3');
        return heading && sec.parentElement && sec.parentElement.tagName === 'SECTION';
    });
    if (sections.length === 0) return;

    sections.forEach(section => {
        if (section.classList.contains('faq-accordion-item')) return;
        const heading = section.querySelector('h2, h3');
        if (!heading) return;

        section.classList.add('faq-accordion-item');

        const headerDiv = document.createElement('div');
        headerDiv.className = 'faq-accordion-header';

        const titleEl = heading.cloneNode(true);
        titleEl.classList.add('faq-question-title');
        titleEl.querySelectorAll('.headerlink').forEach(hl => hl.remove());

        const icon = document.createElement('i');
        icon.className = 'fa-solid fa-chevron-down faq-toggle-icon';

        headerDiv.appendChild(titleEl);
        headerDiv.appendChild(icon);

        const answerDiv = document.createElement('div');
        answerDiv.className = 'faq-answer';

        const answerInner = document.createElement('div');
        answerInner.className = 'faq-answer-inner';

        Array.from(section.childNodes).forEach(child => {
            if (child !== heading && child.tagName !== 'HR') {
                answerInner.appendChild(child);
            }
        });

        answerDiv.appendChild(answerInner);
        section.innerHTML = '';
        section.appendChild(headerDiv);
        section.appendChild(answerDiv);
    });

    if (window.location.hash) {
        const targetSec = document.getElementById(window.location.hash.substring(1));
        if (targetSec && targetSec.classList.contains('faq-accordion-item')) {
            openAccordionSection(targetSec);
            setTimeout(() => {
                targetSec.scrollIntoView({ behavior: 'smooth' });
            }, 200);
        }
    }

    document.querySelectorAll('.sphinx-content hr').forEach(hr => hr.remove());
}

function initImageViewer() {
    const content = document.querySelector('.sphinx-content');
    if (!content || !content.querySelector('img')) return;

    let retries = 0;
    function setupViewer() {
        if (typeof Viewer === 'undefined') {
            if (retries < 40) {
                retries += 1;
                setTimeout(setupViewer, 50);
            }
            return;
        }

        if (content._viewerInstance) {
            try {
                content._viewerInstance.destroy();
            } catch (e) {}
        }

        if (!content.dataset.viewerBound) {
            content.dataset.viewerBound = 'true';
            content.addEventListener('click', (e) => {
                const img = e.target.closest('img');
                if (!img || !content.contains(img)) return;
                if (img.classList.contains('no-zoom') || img.classList.contains('onestein-badge-logo')) return;
                const link = img.closest('a');
                if (link) {
                    const href = link.getAttribute('href') || '';
                    if (href === '#' || href === 'javascript:void(0)' || /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(href)) {
                        e.preventDefault();
                    }
                }
            });
        }

        content._viewerInstance = new Viewer(content, {
            filter(image) {
                if (image.classList.contains('no-zoom') || image.classList.contains('onestein-badge-logo')) {
                    return false;
                }
                if (image.complete && image.naturalWidth && (image.naturalWidth < 40 || image.naturalHeight < 40)) {
                    return false;
                }
                return true;
            },
            button: true,
            navbar: false,
            title: false,
            toolbar: {
                zoomIn: 1,
                zoomOut: 1,
                oneToOne: 1,
                reset: 1,
            },
            tooltip: false,
            zoomRatio: 0.3,
            movable: true,
            zoomable: true,
            rotatable: false,
            scalable: false,
            transition: true,
            backdrop: true,
        });
    }

    setupViewer();
}

function setupRelatedDocs() {
    const relatedSec = document.getElementById('related-documentation');
    if (!relatedSec) return;

    const furtherWithList = document.querySelector('.right-sidebar .right-sidebar-list');
    if (furtherWithList) {
        const links = Array.from(relatedSec.querySelectorAll('a'))
            .filter(a => !a.classList.contains('headerlink') && a.textContent.trim() !== '¶');

        if (links.length > 0) {
            furtherWithList.innerHTML = '';
            const moduleParam = new URLSearchParams(window.location.search).get('module');

            links.forEach(a => {
                const li = document.createElement('li');
                const newA = document.createElement('a');
                let href = a.getAttribute('href');
                if (moduleParam && href && !href.includes('module=')) {
                    if (href.includes('#')) {
                        const [p, f] = href.split('#', 2);
                        const sep = p.includes('?') ? '&' : '?';
                        href = `${p}${sep}module=${moduleParam}#${f}`;
                    } else {
                        const sep = href.includes('?') ? '&' : '?';
                        href = `${href}${sep}module=${moduleParam}`;
                    }
                }
                newA.href = href;
                newA.textContent = a.textContent.trim();
                li.appendChild(newA);
                furtherWithList.appendChild(li);
            });
        }
    }

    const prev = relatedSec.previousElementSibling;
    if (prev && prev.tagName === 'HR') prev.remove();
    relatedSec.remove();

    document.querySelectorAll('.toc-container a[href="#related-documentation"]').forEach(el => {
        el.closest('li')?.remove();
    });
}

function initMermaidSizing() {
    function constrainSvgs() {
        document.querySelectorAll('.mermaid svg, pre.mermaid > svg').forEach(svg => {
            const vb = svg.getAttribute('viewBox');
            if (!vb) return;
            const parts = vb.trim().split(/[\s,]+/).map(Number);
            if (parts.length >= 4 && parts[2] > 0) {
                svg.style.setProperty('max-width', Math.min(parts[2], 1020) + 'px', 'important');
                svg.style.setProperty('width', '100%', 'important');
            }
        });
    }

    const observer = new MutationObserver(constrainSvgs);
    const content = document.querySelector('.sphinx-content') || document.body;
    observer.observe(content, { childList: true, subtree: true });
    constrainSvgs();
}
