// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Navbar shrink on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('shrink');
    } else {
      navbar.classList.remove('shrink');
    }
  });

  // View More Projects functionality
  const viewMoreBtn = document.getElementById('viewMoreBtn');
  const hiddenProjects = document.querySelectorAll('.hidden-project');
  let isExpanded = false;

  if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', function() {
      if (!isExpanded) {
        // Show all projects
        hiddenProjects.forEach(project => {
          project.style.display = 'block';
          project.style.animation = 'fadeInUp 0.6s ease forwards';
        });
        viewMoreBtn.textContent = 'View Less';
        isExpanded = true;
      } else {
        // Hide projects again
        hiddenProjects.forEach(project => {
          project.style.display = 'none';
          project.style.animation = 'none';
        });
        viewMoreBtn.textContent = 'View More Projects';
        isExpanded = false;
      }
    });
  }

  // Dark Mode Toggle functionality
  const darkModeToggle = document.getElementById('darkModeToggle');
  const toggleIcon = darkModeToggle.querySelector('.toggle-icon');
  
  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateToggleIcon(currentTheme);

  darkModeToggle.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateToggleIcon(newTheme);
  });

  function updateToggleIcon(theme) {
    toggleIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
  }

  // Contact form success message and reset
  const contactForm = document.querySelector('.contact-form');
  const contactSuccess = document.getElementById('contact-success');
  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(contactForm);
      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })
      .then(response => {
        if (response.ok) {
          contactForm.reset();
          contactSuccess.style.display = 'block';
          contactSuccess.classList.remove('hide');
          setTimeout(() => {
            contactSuccess.classList.add('hide');
            setTimeout(() => {
              contactSuccess.style.display = 'none';
            }, 800);
          }, 3000);
          window.location.hash = '#contact';
        } else {
          response.json().then(data => {
            contactSuccess.textContent = data.error || 'Oops! Something went wrong.';
            contactSuccess.style.display = 'block';
            contactSuccess.classList.remove('hide');
          });
        }
      })
      .catch(() => {
        contactSuccess.textContent = 'Oops! Something went wrong.';
        contactSuccess.style.display = 'block';
        contactSuccess.classList.remove('hide');
      });
    });
  }
});

// Add CSS animation for smooth reveal
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);
