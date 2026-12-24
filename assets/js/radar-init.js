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
      radar_visualization({
        repo_url: 'https://github.com/sujithq/tech-radar',
        date: radarDate || '',
        height: 800,
        quadrants: [
          { name: 'Techniques' },
          { name: 'Tools' },
          { name: 'Platforms' },
          { name: 'Languages & Frameworks' },
        ],
        rings: [
          { name: 'Authority field', color: '#0f6cbd' },
          { name: 'Good knowledge', color: '#03787c' },
          { name: 'Some knowledge', color: '#8764b8' },
          { name: 'No knowledge', color: '#7a7a7a' },
          { name: 'No Interest', color: '#bc4b09' },
        ],
        entries: data.entries,
      });
    })
    .catch(function (error) {
      console.error('Error loading radar.json:', error);
    });
});
