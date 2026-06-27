document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Sticky Navigation Header and Back-to-Top Button
  const header = document.getElementById('main-header');
  const backToTopBtn = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('shadow-md', 'py-3');
      header.classList.remove('py-5');
    } else {
      header.classList.remove('shadow-md', 'py-3');
      header.classList.add('py-5');
    }

    if (window.scrollY > 500) {
      backToTopBtn.classList.remove('opacity-0', 'translate-y-10', 'pointer-events-none');
      backToTopBtn.classList.add('opacity-100', 'translate-y-0');
    } else {
      backToTopBtn.classList.add('opacity-0', 'translate-y-10', 'pointer-events-none');
      backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
    }
  });

  // Back to Top functionality
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  function toggleMobileMenu() {
    mobileMenu.classList.toggle('hidden');
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
    
    // Change menu icon from burger to close (or toggle icons if we have separate svgs)
    const burgerIcon = mobileMenuBtn.querySelector('.burger-icon');
    const closeIcon = mobileMenuBtn.querySelector('.close-icon');
    if (burgerIcon && closeIcon) {
      burgerIcon.classList.toggle('hidden');
      closeIcon.classList.toggle('hidden');
    }
  }

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      const burgerIcon = mobileMenuBtn.querySelector('.burger-icon');
      const closeIcon = mobileMenuBtn.querySelector('.close-icon');
      if (burgerIcon && closeIcon) {
        burgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      }
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Active Navigation Link Highlight on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNavOnScroll() {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active-nav-link');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active-nav-link');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  // Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed to keep page performance clean
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });

  // Testimonials Slider / Fade Transition
  const testimonialItems = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentTestimonialIndex = 0;

  function showTestimonial(index) {
    testimonialItems.forEach((item, idx) => {
      item.classList.add('hidden', 'opacity-0');
      item.classList.remove('flex');
      if (idx === index) {
        item.classList.remove('hidden');
        setTimeout(() => {
          item.classList.add('opacity-100');
          item.classList.add('flex');
        }, 50);
      }
    });
  }

  if (prevBtn && nextBtn && testimonialItems.length > 0) {
    showTestimonial(currentTestimonialIndex);

    nextBtn.addEventListener('click', () => {
      currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonialItems.length;
      showTestimonial(currentTestimonialIndex);
    });

    prevBtn.addEventListener('click', () => {
      currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonialItems.length) % testimonialItems.length;
      showTestimonial(currentTestimonialIndex);
    });

    // Auto rotate every 8 seconds
    setInterval(() => {
      currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonialItems.length;
      showTestimonial(currentTestimonialIndex);
    }, 8000);
  }

  // Portfolio Filters
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active states from all buttons
      filterBtns.forEach(b => b.classList.remove('bg-salonAccent', 'text-white'));
      filterBtns.forEach(b => b.classList.add('bg-white', 'text-salonMuted', 'border', 'border-salonBorder'));
      
      // Add active state to clicked button
      btn.classList.add('bg-salonAccent', 'text-white');
      btn.classList.remove('bg-white', 'text-salonMuted', 'border', 'border-salonBorder');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.classList.add('hidden');
          }, 300);
        }
      });
    });
  });

  // Contact Form Submission Handlers
  const contactForm = document.getElementById('bridal-contact-form');
  const formSuccessState = document.getElementById('form-success-state');

  if (contactForm && formSuccessState) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Extract form values for potential personalized messaging or validation
      const name = document.getElementById('form-name').value;
      const phone = document.getElementById('form-phone').value;
      const service = document.getElementById('form-service').value;
      const date = document.getElementById('form-date').value;
      const message = document.getElementById('form-message').value;

      // Disable inputs and buttons
      const formElements = contactForm.elements;
      for (let i = 0; i < formElements.length; i++) {
        formElements[i].disabled = true;
      }

      // Simulate API loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg class="animate-spin h-5 w-5 mr-3 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0/0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Registering Booking Consultation...
      `;

      setTimeout(() => {
        // Success Transition
        contactForm.classList.add('transition-all', 'duration-500', 'opacity-0', 'scale-95');
        
        setTimeout(() => {
          contactForm.classList.add('hidden');
          formSuccessState.classList.remove('hidden');
          formSuccessState.classList.add('opacity-0', 'scale-95', 'flex');
          
          // Animate success state in
          setTimeout(() => {
            formSuccessState.classList.remove('opacity-0', 'scale-95');
            formSuccessState.classList.add('opacity-100', 'scale-100');
          }, 50);

          // Customize WhatsApp link for dynamic continuation based on form details
          const dynamicWaBtn = document.getElementById('dynamic-whatsapp-submit');
          if (dynamicWaBtn) {
            const formattedDate = date ? ` on ${date}` : '';
            const formattedService = service ? ` for ${service}` : ' bridal consultation';
            const textMsg = `Hello Sari Bridal Salon, my name is ${name}. I would like to confirm my booking request${formattedService}${formattedDate}. My phone is ${phone}.`;
            const waEncoded = encodeURIComponent(textMsg);
            dynamicWaBtn.href = `https://wa.me/923189009110?text=${waEncoded}`;
          }
        }, 500);

      }, 1500);
    });

    // Reset Form button action
    const resetFormBtn = document.getElementById('reset-form-btn');
    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        const formElements = contactForm.elements;
        for (let i = 0; i < formElements.length; i++) {
          formElements[i].disabled = false;
        }
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.innerHTML = `Book Bridal Consultation`;

        formSuccessState.classList.add('hidden');
        contactForm.classList.remove('hidden', 'opacity-0', 'scale-95');
        contactForm.classList.add('opacity-100', 'scale-100');
      });
    }
  }

  // Interactive Booking Card Trigger Buttons (Pre-fills appointment form with service name)
  const bookTriggers = document.querySelectorAll('.service-booking-trigger');
  const appointmentServiceSelect = document.getElementById('form-service');
  const appointmentSection = document.getElementById('booking-consultation');

  bookTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const selectedService = trigger.getAttribute('data-service');
      if (appointmentServiceSelect && selectedService) {
        appointmentServiceSelect.value = selectedService;
      }
      if (appointmentSection) {
        appointmentSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
