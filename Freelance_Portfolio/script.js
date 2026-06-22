document.addEventListener('DOMContentLoaded', () => {
  // --- Preloader ---
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 500); // Small delay to let animations finish loading
  });

  // --- Custom Cursor ---
  const cursor = document.getElementById('cursorFollower');
  
  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener('mousemove', (e) => {
      cursor.classList.add('visible');
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });

    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .service-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => cursor.classList.remove('visible'));
  }

  // --- Navbar Scroll Effect ---
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      backToTop.classList.add('visible');
    } else {
      navbar.classList.remove('scrolled');
      backToTop.classList.remove('visible');
    }
  });

  // --- Mobile Menu Toggle ---
  const menuBtn = document.getElementById('navMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // --- Active Nav Links & Smooth Scroll ---
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // --- Scroll Reveal Animations (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- Number Counter Animation ---
  const stats = [
    { id: 'statProjects', target: 50, current: 0 },
    { id: 'statClients', target: 30, current: 0 },
    { id: 'statYears', target: 3, current: 0 }
  ];

  const animateValue = (obj, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function for smoother animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      obj.innerHTML = Math.floor(easeOutQuart * (end - start) + start) + '<span>+</span>';
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  const statsSection = document.querySelector('.hero-stats');
  let animated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      stats.forEach(stat => {
        const el = document.getElementById(stat.id);
        if(el) {
           animateValue(el, 0, stat.target, 2000);
        }
      });
      animated = true;
    }
  }, { threshold: 0.5 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // --- Project Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active to clicked
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projects.forEach(project => {
        // Reset animation state
        project.style.opacity = '0';
        project.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (filterValue === 'all' || project.getAttribute('data-category') === filterValue) {
            project.style.display = 'block';
            setTimeout(() => {
              project.style.opacity = '1';
              project.style.transform = 'scale(1)';
            }, 50);
          } else {
            project.style.display = 'none';
          }
        }, 300); // Wait for fade out
      });
    });
  });

  // --- Form Submission Integration (FormSubmit) ---
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Original button content
      const originalContent = submitBtn.innerHTML;
      
      // Loading state
      submitBtn.innerHTML = 'Sending...';
      submitBtn.style.opacity = '0.8';
      submitBtn.disabled = true;

      // Gather form data
      const formData = new FormData(contactForm);

      // Send to FormSubmit API (AJAX)
      fetch("https://formsubmit.co/ajax/san.dept008@gmail.com", {
        method: "POST",
        headers: { 
            'Accept': 'application/json'
        },
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        // Success state
        submitBtn.innerHTML = 'Message Sent! ✓';
        submitBtn.style.background = '#10b981'; // Green
        submitBtn.style.color = '#ffffff';
        
        // Reset form
        contactForm.reset();

        // Revert button after 3 seconds
        setTimeout(() => {
          submitBtn.innerHTML = originalContent;
          submitBtn.style.background = '';
          submitBtn.style.opacity = '1';
          submitBtn.disabled = false;
        }, 3000);
      })
      .catch(error => {
        console.error('Form submission error:', error);
        // Error state
        submitBtn.innerHTML = 'Error! Try Again';
        submitBtn.style.background = '#ef4444'; // Red
        submitBtn.style.color = '#ffffff';

        // Revert button after 3 seconds
        setTimeout(() => {
          submitBtn.innerHTML = originalContent;
          submitBtn.style.background = '';
          submitBtn.style.opacity = '1';
          submitBtn.disabled = false;
        }, 3000);
      });
    });
  }

  // --- Back to Top ---
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
