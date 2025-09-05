
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1, // adjust this value for earlier or later trigger
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

