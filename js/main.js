document.addEventListener('DOMContentLoaded', () => {

  // ─── Page Loader ───
  const loader = document.querySelector('.page-loader');
  if (loader) {
    window.addEventListener('load', () => setTimeout(() => loader.classList.add('hidden'), 400));
    setTimeout(() => loader.classList.add('hidden'), 2500);
  }

  // ─── Scroll Progress ───
  const progressBar = document.querySelector('.scroll-progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
    });
  }

  // ─── Navbar ───
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    navbar.classList.toggle('scrolled', current > 60);
    lastScroll = current;
  });

  // ─── Mobile Hamburger ───
  const hamburger = document.querySelector('.nav-hamburger');
  const navMiddle = document.querySelector('.nav-middle');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMiddle.classList.toggle('open');
    });
    document.querySelectorAll('.nav-middle a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMiddle.classList.remove('open');
      });
    });
  }

  // ─── Active Nav Link ───
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-middle a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  // ─── Scroll Reveal (Intersection Observer) ───
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale, ' +
    '.service-card, .team-card, .portfolio-item, .testimonial-card, ' +
    '.value-item, .pricing-card, .process-step'
  ).forEach(el => revealObserver.observe(el));

  // ─── Counter Animation ───
  const counters = document.querySelectorAll('.hero-stat-value');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent;
          const suffix = text.replace(/[\d.]/g, '').trim();
          const targetNum = parseFloat(text.replace(/[^0-9.]/g, ''));
          if (isNaN(targetNum)) return;

          const duration = 2000;
          const start = performance.now();
          const isDecimal = targetNum % 1 !== 0;

          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * targetNum;

            if (isDecimal) {
              el.textContent = current.toFixed(1) + (suffix ? ' ' + suffix : '');
            } else {
              el.textContent = Math.round(current) + (suffix ? suffix : '');
            }

            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = text;
          }
          requestAnimationFrame(update);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));
  }

  // ─── Typewriter ───
  const typewriterEl = document.querySelector('.typewriter');
  if (typewriterEl) {
    const words = JSON.parse(typewriterEl.dataset.words || '["Intelligence","Software","Digital"]');
    let wordIndex = 0, charIndex = 0, isDeleting = false;
    let currentText = '';
    let isPaused = false;

    function type() {
      if (isPaused) return;
      const word = words[wordIndex];
      if (isDeleting) {
        currentText = word.substring(0, charIndex - 1);
        charIndex--;
      } else {
        currentText = word.substring(0, charIndex + 1);
        charIndex++;
      }
      typewriterEl.innerHTML = currentText + '<span style="opacity:1;font-weight:300">|</span>';

      if (!isDeleting && charIndex === word.length) {
        isPaused = true;
        setTimeout(() => { isDeleting = true; isPaused = false; type(); }, 2200);
        return;
      }
      if (isDeleting && charIndex === 0) {
        isPaused = true;
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(() => { isPaused = false; type(); }, 500);
        return;
      }
      setTimeout(type, isDeleting ? 40 : 90);
    }
    type();
  }

  // ─── Parallax Orbs ───
  const hero = document.querySelector('.hero');
  if (hero) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      hero.querySelectorAll('.hero-orb').forEach((orb, i) => {
        const factor = (i + 1) * 15;
        orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    });
  }

  // ─── Portfolio Filter ───
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  if (filterBtns.length && portfolioItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        portfolioItems.forEach((item, i) => {
          const match = filter === 'all' || item.dataset.category === filter;
          if (match) {
            item.style.display = 'block';
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            }, i * 80);
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // ─── Contact Form ───
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.form-submit');
      const original = btn.innerHTML;
      btn.innerHTML = 'Sending<span class="icon-arrow">→</span>';
      btn.disabled = true;

      setTimeout(() => {
        contactForm.style.display = 'none';
        formSuccess.classList.add('show');
        btn.innerHTML = original;
        btn.disabled = false;
      }, 1500);
    });
  }

  // ─── Back to Top ───
  const backBtn = document.querySelector('.back-to-top');
  if (backBtn) {
    window.addEventListener('scroll', () => {
      backBtn.classList.toggle('visible', window.scrollY > 600);
    });
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── Smooth Scroll for Anchor Links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ─── Stagger Child Reveal ───
  document.querySelectorAll('[data-stagger]').forEach(parent => {
    const children = parent.children;
    const delay = parseFloat(parent.dataset.stagger) || 0.1;
    const revealChildObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          Array.from(children).forEach((child, i) => {
            child.style.transitionDelay = `${i * delay}s`;
            child.classList.add('visible');
          });
          revealChildObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealChildObserver.observe(parent);
  });

});
