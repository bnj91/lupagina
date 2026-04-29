/**
 * FERNÁNDEZ VILARIÑO - ESTUDIO JURÍDICO
 * JavaScript para funcionalidades del sitio
 */

document.addEventListener('DOMContentLoaded', function() {
  
  // ========================================
  // MENÚ MÓVIL
  // ========================================
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mainNav = document.querySelector('.main-nav');
  
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function() {
      mainNav.classList.toggle('active');
      
      // Animación del botón hamburguesa
      const spans = mobileMenuBtn.querySelectorAll('span');
      if (mainNav.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        mainNav.classList.remove('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }
  
  // ========================================
  // SCROLL SUAVE PARA ENLACES INTERNOS
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
  // ========================================
  // HEADER STICKY CON CAMBIO DE ESTILO
  // ========================================
  const header = document.querySelector('.header');
  let lastScroll = 0;
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
  
  // ========================================
  // FORMULARIO DE CONTACTO
  // ========================================
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Obtener valores del formulario
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Validación básica
      if (!data.nombre || !data.email || !data.asunto || !data.mensaje) {
        showNotification('Por favor complete todos los campos requeridos', 'error');
        return;
      }
      
      // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        showNotification('Por favor ingrese un email válido', 'error');
        return;
      }
      
      // Simular envío (en producción, aquí iría la llamada al backend)
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;
      
      // Simular delay de envío
      setTimeout(() => {
        showNotification('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.', 'success');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }
  
  // ========================================
  // NOTIFICACIONES
  // ========================================
  function showNotification(message, type = 'info') {
    // Eliminar notificación existente si la hay
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }
    
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close" aria-label="Cerrar">&times;</button>
      </div>
    `;
    
    // Estilos de la notificación
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      max-width: 400px;
      padding: 1rem 1.5rem;
      background-color: ${type === 'success' ? '#C5A059' : type === 'error' ? '#d32f2f' : '#002B49'};
      color: #FFFFFF;
      border-radius: 0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 9999;
      animation: slideIn 0.3s ease;
      font-family: 'Montserrat', sans-serif;
    `;
    
    // Agregar animación
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
      .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }
      .notification-message {
        flex: 1;
        font-size: 0.9rem;
        line-height: 1.4;
      }
      .notification-close {
        background: none;
        border: none;
        color: inherit;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Botón cerrar
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', function() {
      closeNotification(notification);
    });
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
      if (notification.parentNode) {
        closeNotification(notification);
      }
    }, 5000);
  }
  
  function closeNotification(notification) {
    notification.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }
  
  // ========================================
  // ANIMACIÓN DE APARICIÓN AL SCROLL
  // ========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observar elementos para animación
  const animateElements = document.querySelectorAll('.area-card, .blog-card, .about-content, .contact-form-wrapper');
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
  
  // ========================================
  // ACTIVE LINK EN NAVEGACIÓN
  // ========================================
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', function() {
    const scrollPosition = window.pageYOffset + 150;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        document.querySelectorAll('.main-nav a').forEach(link => {
          link.style.borderBottomColor = 'transparent';
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.style.borderBottomColor = '#C5A059';
          }
        });
      }
    });
  });
  
});
