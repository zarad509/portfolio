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
