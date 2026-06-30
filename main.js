/* ==========================================================================
   BINTECH Solutions Shared Script
   Handles Navigation Effects, Mobile Menu, Tech Grid Filtering & Form Submission
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMobileMenu();
  initTechFilterGrid();
  initContactForm();
});

/**
 * Navigation Effects (Sticky Header with Scroll styling & Active state detection)
 */
function initNavigation() {
  const header = document.querySelector('.site-header');
  
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Active Navigation link detection based on current URL path
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      // Check if current page is home or matching other pages
      const isHome = currentPath.endsWith('/') || currentPath.endsWith('index.html');
      const linkIsHome = href === 'index.html' || href === './';
      
      if (isHome && linkIsHome) {
        link.classList.add('active');
      } else if (!linkIsHome && currentPath.includes(href)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

/**
 * Mobile Hamburger Menu toggle logic
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
      
      // Update hamburger icon visual
      if (navMenu.classList.contains('open')) {
        toggleBtn.innerHTML = '&#10005;'; // Close symbol (X)
      } else {
        toggleBtn.innerHTML = '&#9776;'; // Hamburger symbol
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        navMenu.classList.remove('open');
        toggleBtn.innerHTML = '&#9776;';
      }
    });
  }
}

/**
 * Interactive Tech Stack Grid filtering
 */
function initTechFilterGrid() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const techCards = document.querySelectorAll('.tech-card');
  
  if (filterBtns.length > 0 && techCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        techCards.forEach(card => {
          const categories = card.getAttribute('data-categories').split(' ');
          
          if (filterValue === 'all' || categories.includes(filterValue)) {
            card.classList.remove('hidden');
            // Quick visual animation trigger
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
              card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            }, 50);
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }
}

/**
 * Contact & Project Intake Form Validation and Submission
 */
function initContactForm() {
  const form = document.getElementById('projectIntakeForm');
  const formWrapper = document.getElementById('contactFormWrapper');
  const successMsg = document.getElementById('contactSuccessMessage');
  
  if (form && successMsg && formWrapper) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Perform manual validation check
      let isValid = true;
      const requiredInputs = form.querySelectorAll('[required]');
      
      requiredInputs.forEach(input => {
        // Simple error styling reset
        input.style.borderColor = 'rgba(255, 255, 255, 0.08)';
        
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#ff3333';
        }
        
        // Email pattern check
        if (input.type === 'email' && input.value) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(input.value)) {
            isValid = false;
            input.style.borderColor = '#ff3333';
          }
        }
      });
      
      if (isValid) {
        // Display submission state (Visual indicator)
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Processing Intake...';
        
        setTimeout(() => {
          // Hide form and show success visual
          form.style.display = 'none';
          successMsg.style.display = 'flex';
          
          // Scroll to the contact card block smoothly
          formWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 1200);
      }
    });

    // Provide reset interface button logic
    const resetBtn = document.getElementById('successResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        successMsg.style.display = 'none';
        form.style.display = 'grid';
        
        // Reset submit button
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Submit Request';
      });
    }
  }
}
