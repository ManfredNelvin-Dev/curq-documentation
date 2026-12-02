// CURQ Documentation Main Entrypoint
function initCurqDocs() {
    initSelectorControls();
    initSidebarScroll();
    initSidebarMenu();
    initSearch();
    formatOverviewCards();
    formatQuickActionTables();
    formatLandingPageCards();
    formatFaqCards();
    initSidebars();
    initImageViewer();
    setupRelatedDocs();
    initMermaidSizing();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCurqDocs);
} else {
    initCurqDocs();
}
