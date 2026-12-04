/**
 * NAVIGATION & SCROLL ENGINE
 * Divya Shree P - Portfolio Website
 */

import { throttle, $, $$ } from './utilities.js';

export const initNavigation = () => {
  const header = $('.header');
  const scrollProgressBar = $('.scroll-progress-bar');
  const backToTopBtn = $('.back-to-top');
  const mobileToggle = $('.mobile-menu-toggle');
  const navMenu = $('.nav-menu');
  const navLinks = $$('.nav-link');

  const currentPath = window.location.pathname.toLowerCase();
  const isHome = currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath === '';
  const homepagePath = currentPath.replace(/index\.html$/, '');
  const projectListing = new URL('projects.html', window.location.href);
  const linksBySection = new Map();

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;

    if (isHome) {
      const path = url.pathname.toLowerCase();
      const isHomeLink = path === homepagePath || path === homepagePath + 'index.html';
      if (isHomeLink && url.hash) {
        linksBySection.set(url.hash.slice(1), link);
      } else if (url.pathname === projectListing.pathname) {
        linksBySection.set('projects', link);
      }
      return;
    }

    const isProjectsPage = /\/projects?\.html$/.test(currentPath);
    const isBlogPage = /\/blog(?:-post)?\.html$/.test(currentPath);
    if ((isProjectsPage && /\/projects?\.html$/.test(url.pathname)) ||
        (isBlogPage && /\/blog(?:-post)?\.html$/.test(url.pathname))) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const trackedSections = $$('main section[id]').filter(section => linksBySection.has(section.id));
  let activeLink;

  const updateActiveSection = (scrollTop, maxScroll) => {
    if (!trackedSections.length) return;

    // Use a reading line below the fixed header. Unlisted sections do not clear the current link.
    const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
    const readingLine = Math.max(headerBottom + 16, window.innerHeight * 0.2);
    let activeSection = trackedSections[0];

    for (const section of trackedSections) {
      if (section.getBoundingClientRect().top > readingLine) break;
      activeSection = section;
    }

    if (maxScroll > 0 && scrollTop >= maxScroll - 2) {
      activeSection = trackedSections.at(-1);
    }

    const nextLink = linksBySection.get(activeSection.id);
    if (nextLink === activeLink) return;

    for (const link of navLinks) {
      const isActive = link === nextLink;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
    activeLink = nextLink;
  };

  // Handle Header background shrink & Scroll progress bar
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrollPercent}%`;
    }

    if (header) {
      if (scrollTop > 50 || !isHome) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    }

    updateActiveSection(scrollTop, docHeight);
  };

  window.addEventListener('scroll', throttle(handleScroll, 20), { passive: true });

  if (trackedSections.length) {
    window.addEventListener('resize', handleScroll);
    window.addEventListener('hashchange', handleScroll);
    window.addEventListener('pageshow', handleScroll);
  }

  handleScroll();

  // Back to Top functionality
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Drawer Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      navMenu.classList.toggle('open', !isOpen);
      mobileToggle.setAttribute('aria-expanded', !isOpen);
    });

    // Close mobile menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', false);
      });
    });
  }
};
