/*
 * menu.js: hamburger menu for the whole portfolio (new in PD3).
 *
 * Works with the markup in .site-nav:
 *   button.nav-toggle  (aria-expanded + aria-controls)
 *   .nav-menu          (the dropdown panel)
 *
 * The "js" class is added to <html> by a one-line script in each page's <head>.
 * If this file fails to load, the menu stays open as a normal list of links.
 */
(function () {
    'use strict';

    var nav = document.querySelector('.site-nav');
    if (!nav) { return; }

    var toggle = nav.querySelector('.nav-toggle');
    var menu = nav.querySelector('.nav-menu');
    if (!toggle || !menu) { return; }

    // Open or close the panel and keep aria-expanded in sync for screen readers
    function setOpen(open) {
        toggle.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('is-open', open);
    }

    function isOpen() {
        return toggle.getAttribute('aria-expanded') === 'true';
    }

    // Click the hamburger button
    toggle.addEventListener('click', function () {
        setOpen(!isOpen());
    });

    // Choosing a link closes the menu (in-page links do not reload the page)
    menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) { setOpen(false); }
    });

    // Click anywhere outside the navigation closes the menu
    document.addEventListener('click', function (event) {
        if (isOpen() && !nav.contains(event.target)) { setOpen(false); }
    });

    // Escape closes the menu and returns focus to the button
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && isOpen()) {
            setOpen(false);
            toggle.focus();
        }
    });

    // Tabbing out of the navigation closes the menu
    nav.addEventListener('focusout', function (event) {
        if (isOpen() && event.relatedTarget && !nav.contains(event.relatedTarget)) {
            setOpen(false);
        }
    });
})();