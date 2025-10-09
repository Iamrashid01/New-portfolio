// ✅ Mobile menu toggle
document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenu?.classList.toggle('hidden');
});

// ✅ Certification filter functionality
const filterButtons = document.querySelectorAll('.cert-filter-btn');
const certCards = document.querySelectorAll('.cert-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Filter cards
    certCards.forEach(card => {
      if (filter === 'all' || card.classList.contains(filter)) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 100);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});

// ✅ Helper: Collapse all expanded certification sections
function collapseExpandedSections() {
  document.querySelectorAll('.cert-expanded.active').forEach(expanded => {
    expanded.classList.remove('active');
    const icon = expanded.closest('.cert-card')?.querySelector('.expand-btn svg');
    if (icon) icon.style.transform = 'rotate(0deg)';
  });
}

// ✅ Fixed Overlay-style expand/collapse with back button
function toggleCertDetails(button) {
  const clickedCard = button.closest('.cert-card');
  const expanded = clickedCard?.querySelector('.cert-expanded');
  const icon = button.querySelector('svg');

  if (expanded?.classList.contains('active')) {
    expanded.classList.remove('active');
    icon.style.transform = 'rotate(0deg)';
    return;
  }

  collapseExpandedSections(); // Collapse others
  if (expanded) {
    expanded.classList.add('active');
    icon.style.transform = 'rotate(180deg)';
  }
}

// ✅ Back button functionality
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('back-btn')) {
    collapseExpandedSections();
  }
});

// ✅ Close expanded content when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.cert-card')) {
    collapseExpandedSections();
  }
});

// ✅ Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ✅ Scroll-triggered animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-slide-up');
    }
  });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.cert-card, .roadmap-card, .timeline-item').forEach(el => {
  observer.observe(el);
});

// ✅ Initialize card transitions
certCards.forEach(card => {
  card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
});
