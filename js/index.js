document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. Active Link on Scroll
     ========================================== */
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-primary', 'font-bold');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-primary', 'font-bold');
      }
    });
  });

 
  /* ==========================================
     3. Portfolio Navs & Tabs (Filter)
     ========================================== */
  const filterBtns = document.querySelectorAll('.portfolio-filter');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'shadow-lg');
        b.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
      });
      
      btn.classList.add('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'shadow-lg');
      btn.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  /* ==========================================
     4. Testimonials Carousel
     ========================================== */
  const carousel = document.getElementById('testimonials-carousel');
  const nextBtn = document.getElementById('next-testimonial');
  const prevBtn = document.getElementById('prev-testimonial');
  const indicators = document.querySelectorAll('.carousel-indicator');
  const cards = document.querySelectorAll('.testimonial-card');
  
  let currentIndex = 0;
  
  const updateCarousel = () => {
    if(!cards.length) return;
    
    const cardWidth = cards[0].offsetWidth; 
    carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`; 

    indicators.forEach((ind, i) => {
      if(i === currentIndex) {
        ind.classList.add('bg-accent', 'scale-125');
        ind.classList.remove('bg-slate-400', 'dark:bg-slate-600');
      } else {
        ind.classList.remove('bg-accent', 'scale-125');
        ind.classList.add('bg-slate-400', 'dark:bg-slate-600');
      }
    });
  };

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      const maxIndex = cards.length - Math.round(carousel.parentElement.offsetWidth / cards[0].offsetWidth);
      if (currentIndex < maxIndex) { 
        currentIndex++;
        updateCarousel();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) { 
        currentIndex--;
        updateCarousel();
      }
    });
    
    window.addEventListener('resize', updateCarousel);
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      currentIndex = index;
      updateCarousel();
    });
  });

  /* ==========================================
     5. Settings Sidebar (Customize Template)
     ========================================== */
  const settingsToggle = document.getElementById('settings-toggle');
  const settingsSidebar = document.getElementById('settings-sidebar');
  const closeSettings = document.getElementById('close-settings');

  settingsToggle?.addEventListener('click', () => {
    settingsSidebar.classList.remove('translate-x-full');
  });

  closeSettings?.addEventListener('click', () => {
    settingsSidebar.classList.add('translate-x-full');
  });

  const fontOptions = document.querySelectorAll('.font-option');
  fontOptions.forEach(option => {
    option.addEventListener('click', () => {
      fontOptions.forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');
      
      const fontName = option.getAttribute('data-font');
      document.body.classList.remove('font-tajawal', 'font-cairo', 'font-alexandria');
      document.body.classList.add(`font-${fontName}`);
    });
  });

  const colorsGrid = document.getElementById('theme-colors-grid');
  const themeColors = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#14b8a6'];
  
  if (colorsGrid) {
    themeColors.forEach(color => {
      const colorBtn = document.createElement('button');
      colorBtn.className = 'w-10 h-10 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-transparent focus:border-slate-800 dark:focus:border-white';
      colorBtn.style.backgroundColor = color;
      
      colorBtn.addEventListener('click', () => {
        let dynamicStyle = document.getElementById('dynamic-theme-style');
        if (!dynamicStyle) {
          dynamicStyle = document.createElement('style');
          dynamicStyle.id = 'dynamic-theme-style';
          document.head.appendChild(dynamicStyle);
        }
        
        dynamicStyle.innerHTML = `
          .text-primary, .hover\\:text-primary:hover, .group:hover .group-hover\\:text-primary { color: ${color} !important; }
          .bg-primary, .hover\\:bg-primary:hover { background-color: ${color} !important; }
          .border-primary, .hover\\:border-primary:hover { border-color: ${color} !important; }
          .from-primary { --tw-gradient-from: ${color} !important; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to) !important; }
          .shadow-primary\\/50, .hover\\:shadow-primary\\/50:hover { --tw-shadow-color: ${color}80 !important; --tw-shadow: var(--tw-shadow-colored) !important; }
        `;
      });
      colorsGrid.appendChild(colorBtn);
    });
  }

  document.getElementById('reset-settings')?.addEventListener('click', () => {
    document.body.classList.remove('font-cairo', 'font-alexandria');
    document.body.classList.add('font-tajawal');
    
    const dynamicStyle = document.getElementById('dynamic-theme-style');
    if(dynamicStyle) dynamicStyle.remove();
    
    fontOptions.forEach(opt => opt.classList.remove('active'));
    document.querySelector('[data-font="tajawal"]')?.classList.add('active');
  });

  /* ==========================================
     6. Scroll to Top Button
     ========================================== */
  const scrollTopBtn = document.getElementById('scroll-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.remove('opacity-0', 'invisible');
      scrollTopBtn.classList.add('opacity-100', 'visible');
    } else {
      scrollTopBtn.classList.add('opacity-0', 'invisible');
      scrollTopBtn.classList.remove('opacity-100', 'visible');
    }
  });

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==========================================
     7. Custom Select Dropdown (Contact Form)
     ========================================== */
  const customSelects = document.querySelectorAll('.custom-select-wrapper');
  
  customSelects.forEach(wrapper => {
      const select = wrapper.querySelector('.custom-select');
      const options = wrapper.querySelector('.custom-options');
      const optionItems = wrapper.querySelectorAll('.custom-option');
      const selectedText = wrapper.querySelector('.selected-text');

      select.addEventListener('click', (e) => {
          e.stopPropagation(); 
          
          document.querySelectorAll('.custom-options').forEach(opt => {
              if (opt !== options) opt.classList.add('hidden');
          });
          document.querySelectorAll('.custom-select i').forEach(icon => {
              if (icon !== select.querySelector('i')) icon.classList.remove('rotate-180');
          });

          options.classList.toggle('hidden');
          select.querySelector('i').classList.toggle('rotate-180');
      });

      optionItems.forEach(item => {
          item.addEventListener('click', (e) => {
              e.stopPropagation();
              selectedText.textContent = item.textContent.trim();
              options.classList.add('hidden');
              select.querySelector('i').classList.remove('rotate-180');
              selectedText.classList.remove('text-slate-500', 'dark:text-slate-400');
              selectedText.classList.add('text-slate-800', 'dark:text-white');
          });
      });
  });

  document.addEventListener('click', () => {
      document.querySelectorAll('.custom-options').forEach(opt => opt.classList.add('hidden'));
      document.querySelectorAll('.custom-select i').forEach(icon => icon.classList.remove('rotate-180'));
  });

});


document.addEventListener('DOMContentLoaded', () => {

    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            const newColor = option.getAttribute('data-color');
            document.documentElement.style.setProperty('--primary-color', newColor);
        });
    });

    const fontOptions = document.querySelectorAll('.font-option');
    fontOptions.forEach(option => {
        option.addEventListener('click', () => {
            const newFont = option.getAttribute('data-font');
            document.body.style.fontFamily = newFont;
        });
    });

    const themeBtn = document.getElementById('theme-toggle-button');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
        });
    }

});


document.querySelectorAll('.color-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const color = btn.getAttribute('data-color');
    document.documentElement.style.setProperty('--primary-color', color);
  });
});

document.querySelectorAll('.font-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const font = btn.getAttribute('data-font');
    document.body.style.fontFamily = font;
  });
});


const themeBtn = document.getElementById('theme-toggle-button');
themeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ==========================================
   1. Dark & Light Theme Switch
   ========================================== */
const themeToggleBtn = document.getElementById('theme-toggle-button');
const htmlElement = document.documentElement;

if (localStorage.getItem('theme') === 'light') {
  htmlElement.classList.remove('dark');
} else {
  htmlElement.classList.add('dark');
}

themeToggleBtn?.addEventListener('click', () => {
  htmlElement.classList.toggle('dark');
  localStorage.setItem('theme', htmlElement.classList.contains('dark') ? 'dark' : 'light');
});