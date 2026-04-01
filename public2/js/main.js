/* ============================================
   FINKELBERG Portfolio - Main JavaScript
   ============================================ */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // Smooth scroll for anchor links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerHeight = 120;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // Copy email functionality
  // ============================================
  document.querySelectorAll('.copy-email').forEach(button => {
    button.addEventListener('click', function() {
      const email = this.dataset.email;
      
      navigator.clipboard.writeText(email).then(() => {
        const originalText = this.textContent;
        this.textContent = 'скопировано!';
        this.classList.add('copied');
        
        setTimeout(() => {
          this.textContent = originalText;
          this.classList.remove('copied');
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy email:', err);
      });
    });
  });

  // ============================================
  // Header scroll effect
  // ============================================
  const header = document.querySelector('.header');
  let lastScrollY = window.scrollY;
  
  function updateHeader() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
  }
  
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ============================================
  // Intersection Observer for animations
  // ============================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
        animateOnScroll.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements that should animate on scroll
  document.querySelectorAll('.project-card, .stat-item, .project-section, .contact-item').forEach(el => {
    el.classList.add('animate-on-scroll');
    animateOnScroll.observe(el);
  });

  // ============================================
  // Button hover effects
  // ============================================
  document.querySelectorAll('.btn, .btn-write, .btn-back, .contact-btn, .project-tag').forEach(button => {
    button.addEventListener('mouseenter', function(e) {
      this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function(e) {
      this.style.transform = 'translateY(0)';
    });
    
    button.addEventListener('mousedown', function(e) {
      this.style.transform = 'translateY(0) scale(0.98)';
    });
    
    button.addEventListener('mouseup', function(e) {
      this.style.transform = 'translateY(-2px)';
    });
  });

  // ============================================
  // Page transition effect
  // ============================================
  const pageWrapper = document.querySelector('.page-wrapper');
  
  // Fade in on page load
  if (pageWrapper) {
    pageWrapper.style.opacity = '0';
    pageWrapper.style.transition = 'opacity 0.5s ease';
    
    requestAnimationFrame(() => {
      pageWrapper.style.opacity = '1';
    });
  }

  // Handle link clicks for smooth page transitions
  document.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    
    // Skip anchor links and external links
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return;
    }
    
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetUrl = this.href;
      
      if (pageWrapper) {
        pageWrapper.style.opacity = '0';
        
        setTimeout(() => {
          window.location.href = targetUrl;
        }, 300);
      } else {
        window.location.href = targetUrl;
      }
    });
  });

  // ============================================
  // Parallax effect for hero images
  // ============================================
  const heroSection = document.querySelector('.hero');
  const heroImage = document.querySelector('.hero-image');
  
  if (heroSection && heroImage) {
    window.addEventListener('scroll', function() {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.3;
      
      if (scrolled < heroSection.offsetHeight) {
        heroImage.style.transform = `translateY(${rate}px)`;
      }
    }, { passive: true });
  }

  // ============================================
  // Active navigation highlighting
  // ============================================
  function highlightActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a');
    
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 200;
      const sectionHeight = section.offsetHeight;
      
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      
      if (href.includes('#' + currentSection)) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', highlightActiveNav, { passive: true });

  // ============================================
  // Image lazy loading enhancement
  // ============================================
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('loaded');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));

  // ============================================
  // Scroll to Top Button (Кнопка "Наверх")
  // Появляется при прокрутке страницы
  // ============================================
  function createScrollToTopButton() {
    // Создаём кнопку
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Вернуться наверх');
    scrollBtn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 19V5M12 5L5 12M12 5L19 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
    document.body.appendChild(scrollBtn);

    // Показываем/скрываем кнопку при скролле
    function toggleScrollBtn() {
      if (window.scrollY > 500) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    }

    window.addEventListener('scroll', toggleScrollBtn, { passive: true });
    toggleScrollBtn();

    // Клик по кнопке - скролл наверх
    scrollBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Создаём кнопку только на страницах проектов
  if (document.querySelector('.page-wrapper-project') || document.querySelector('.page-wrapper-projects')) {
    createScrollToTopButton();
  }

  // ============================================
  // Console greeting
  // ============================================
  console.log('%cFINKELBERG Portfolio', 'color: #F4216E; font-size: 24px; font-weight: bold;');
  console.log('%cDesigned & developed with passion', 'color: #666; font-size: 14px;');

});

// ============================================
// Additional CSS for JS-driven animations
// ============================================
const style = document.createElement('style');
style.textContent = `
  /* Scroll-triggered animations */
  .animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .animate-on-scroll.animate-visible {
    opacity: 1;
    transform: translateY(0);
  }
  
  /* Stagger animations for grid items */
  .project-card.animate-on-scroll:nth-child(1) { transition-delay: 0.1s; }
  .project-card.animate-on-scroll:nth-child(2) { transition-delay: 0.2s; }
  .project-card.animate-on-scroll:nth-child(3) { transition-delay: 0.3s; }
  .project-card.animate-on-scroll:nth-child(4) { transition-delay: 0.4s; }
  .project-card.animate-on-scroll:nth-child(5) { transition-delay: 0.5s; }
  
  .stat-item.animate-on-scroll:nth-child(1) { transition-delay: 0.1s; }
  .stat-item.animate-on-scroll:nth-child(2) { transition-delay: 0.2s; }
  .stat-item.animate-on-scroll:nth-child(3) { transition-delay: 0.3s; }
  .stat-item.animate-on-scroll:nth-child(4) { transition-delay: 0.4s; }
  
  .contact-item.animate-on-scroll:nth-child(1) { transition-delay: 0.1s; }
  .contact-item.animate-on-scroll:nth-child(2) { transition-delay: 0.2s; }
  .contact-item.animate-on-scroll:nth-child(3) { transition-delay: 0.3s; }
  .contact-item.animate-on-scroll:nth-child(4) { transition-delay: 0.4s; }
  
  /* Header scroll state */
  .header.scrolled {
    background: rgba(0, 0, 0, 0.95);
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
  }
  
  /* Copy button states */
  .copy-email.copied {
    background: #00C853 !important;
  }
  
  /* Image load animation */
  img.loaded {
    animation: imageLoad 0.5s ease;
  }
  
  @keyframes imageLoad {
    from {
      opacity: 0;
      transform: scale(0.98);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  /* ============================================
     Scroll to Top Button (Кнопка "Наверх")
     ============================================ */
  .scroll-to-top {
    position: fixed;
    bottom: 40px;
    right: 40px;
    width: 56px;
    height: 56px;
    background: var(--color-accent, #F4216E);
    color: #FFFFFF;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transform: translateY(20px);
    transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease, background 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 20px rgba(244, 33, 110, 0.3);
  }
  
  .scroll-to-top.visible {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  
  .scroll-to-top:hover {
    background: var(--color-accent-hover, #d91c5f);
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(244, 33, 110, 0.4);
  }
  
  .scroll-to-top:active {
    transform: translateY(0);
  }
  
  .scroll-to-top svg {
    width: 24px;
    height: 24px;
  }
  
  @media (max-width: 768px) {
    .scroll-to-top {
      bottom: 24px;
      right: 24px;
      width: 48px;
      height: 48px;
    }
    
    .scroll-to-top svg {
      width: 20px;
      height: 20px;
    }
  }
`;
document.head.appendChild(style);
