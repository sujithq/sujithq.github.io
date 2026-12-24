document.addEventListener('DOMContentLoaded', function () {
  var radar = document.getElementById('radar');
  if (!radar) {
    return;
  }

  var radarDataUrl = radar.getAttribute('data-radar-url');
  var radarDate = radar.getAttribute('data-radar-date');

  if (!radarDataUrl || typeof radar_visualization !== 'function') {
    return;
  }

  fetch(radarDataUrl)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      var viewport = radar.parentElement;

      radar_visualization({
        // Below this width the legend columns overlap, so smaller screens scroll instead.
        width: Math.max(viewport.clientWidth, 1296),
        repo_url: 'https://github.com/sujithq/tech-radar',
        date: radarDate || '',
        height: 800,
        quadrants: [
          { name: 'Techniques' },
          { name: 'Tools' },
          { name: 'Platforms' },
          { name: 'Languages & Frameworks' },
        ],
        // Defined in radar.css so the chart follows the light and dark theme.
        colors: {
          background: 'transparent',
          grid: 'var(--bs-border-color)',
          inactive: 'var(--bs-secondary-color)',
          blip_text: 'var(--radar-blip-text)',
        },
        rings: [
          { name: 'Authority field', color: 'var(--radar-authority-field)' },
          { name: 'Good knowledge', color: 'var(--radar-good-knowledge)' },
          { name: 'Some knowledge', color: 'var(--radar-some-knowledge)' },
          { name: 'No knowledge', color: 'var(--radar-no-knowledge)' },
          { name: 'No Interest', color: 'var(--radar-no-interest)' },
        ],
        entries: data.entries,
      });

      // On small screens, start on the chart instead of the legend beside it.
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    })
    .catch(function (error) {
      console.error('Error loading radar.json:', error);
    });
});
