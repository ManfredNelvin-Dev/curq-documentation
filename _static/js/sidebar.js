// Sidebar Navigation, Scroll Persistence & Mobile Drawers
function initSidebarScroll() {
    const sidebarContent = document.querySelector('.sidebar-content');
    if (!sidebarContent) return;

    const savedPos = sessionStorage.getItem('sidebar_scroll_position');
    if (savedPos !== null) {
        sidebarContent.scrollTop = parseInt(savedPos, 10);
    } else {
        const activeItem = sidebarContent.querySelector('.submenu-item.active');
        if (activeItem) {
            activeItem.scrollIntoView({ block: 'center', behavior: 'instant' });
        }
    }

    const savePos = () => {
        sessionStorage.setItem('sidebar_scroll_position', sidebarContent.scrollTop);
    };

    let scrollTimer;
    sidebarContent.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(savePos, 100);
    }, { passive: true });

    sidebarContent.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
            savePos();
        }
    });
}

function toggleCategory(element) {
    const submenu = element.nextElementSibling;
    const icon = element.querySelector('.cat-icon');
    if (!submenu) return;

    const isHidden = submenu.style.display === 'none' || submenu.style.display === '';
    submenu.style.display = isHidden ? 'block' : 'none';
    if (icon) {
        icon.classList.toggle('fa-chevron-down', isHidden);
        icon.classList.toggle('fa-chevron-right', !isHidden);
    }
}

function initSidebarMenu() {
    document.querySelectorAll('.nested-submenu').forEach(sub => {
        if (sub.querySelector('.submenu-item.active')) {
            sub.style.display = 'block';
            const catHeader = sub.previousElementSibling;
            if (catHeader && catHeader.classList.contains('submenu-category')) {
                const icon = catHeader.querySelector('.cat-icon');
                if (icon) {
                    icon.classList.remove('fa-chevron-right');
                    icon.classList.add('fa-chevron-down');
                }
            }
        }
    });

    const sidebarContent = document.querySelector('.sidebar-content');
    if (!sidebarContent) return;

    const sidebarSearchBox = sidebarContent.querySelector('.sidebar-search-box');
    if (sidebarSearchBox) {
        sidebarSearchBox.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && typeof window.openSearchModal === 'function') {
                e.preventDefault();
                window.openSearchModal();
            }
        });
    }

    sidebarContent.addEventListener('click', (e) => {
        const searchBox = e.target.closest('.sidebar-search-box');
        if (searchBox && sidebarContent.contains(searchBox)) {
            if (typeof window.openSearchModal === 'function') {
                window.openSearchModal();
            }
            return;
        }

        const cat = e.target.closest('.collapsible-cat');
        if (cat && sidebarContent.contains(cat)) {
            toggleCategory(cat);
            return;
        }

        const title = e.target.closest('.menu-title');
        if (title && sidebarContent.contains(title)) {
            if (title.tagName === 'A' || title.classList.contains('single-page-link')) {
                return;
            }
            const group = title.closest('.menu-group');
            const icon = title.querySelector('.toggle-icon');
            if (group) {
                group.classList.toggle('open');
                if (icon) {
                    const isOpen = group.classList.contains('open');
                    icon.classList.toggle('fa-chevron-down', isOpen);
                    icon.classList.toggle('fa-chevron-right', !isOpen);
                }
            }
            return;
        }

        const item = e.target.closest('.submenu-item');
        if (item && sidebarContent.contains(item)) {
            const href = item.getAttribute('href');
            if (!href || href === '#') {
                e.preventDefault();
            }
            sessionStorage.setItem('sidebar_scroll_position', sidebarContent.scrollTop);
            sidebarContent.querySelectorAll('.submenu-item.active').forEach(el => el.classList.remove('active'));
            item.classList.add('active');
        }
    });
}

function initSidebars() {
    const leftToggle = document.querySelector('.left-toggle');
    const rightToggle = document.querySelector('.right-toggle');
    const leftSidebar = document.querySelector('.sidebar');
    const rightSidebar = document.querySelector('.right-sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    function closeAllSidebars() {
        if (leftSidebar) leftSidebar.classList.remove('open');
        if (rightSidebar) rightSidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    }

    if (leftToggle && leftSidebar && overlay) {
        leftToggle.addEventListener('click', () => {
            leftSidebar.classList.add('open');
            overlay.classList.add('active');
        });
    }

    if (rightToggle && rightSidebar && overlay) {
        rightToggle.addEventListener('click', () => {
            rightSidebar.classList.add('open');
            overlay.classList.add('active');
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeAllSidebars);
    }

    if (leftSidebar) {
        leftSidebar.addEventListener('click', (e) => {
            if (e.target.closest('a')) closeAllSidebars();
        });
    }
    if (rightSidebar) {
        rightSidebar.addEventListener('click', (e) => {
            if (e.target.closest('a')) closeAllSidebars();
        });
    }
}

window.toggleCategory = toggleCategory;
