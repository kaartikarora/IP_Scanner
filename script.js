
const form = document.getElementById('ipForm');


form.addEventListener('submit', function(event) {
  event.preventDefault(); 


  const ip = document.getElementById('ipInput').value;

  // Validate the IP address format
  fetch('http://localhost:3000/scan', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ ip: ip })
  })
  .then(response => response.json())
  .then(data => {
    
    const resultBox = document.getElementById('resultBox');
    const resultDiv = document.getElementById('result');

    const score = data.abuseConfidenceScore;
    let scoreClass = '';
    let threatClass = '';
    let threatLabel = '';

    if (score >= 75) {
      scoreClass = 'abuse-high';
      threatClass = 'threat-danger';
      threatLabel = '<span class="threat-label label-danger">🚨 High Threat</span>';
    } else if (score >= 25) {
      scoreClass = 'abuse-medium';
      threatClass = 'threat-medium';
      threatLabel = '<span class="threat-label label-medium">⚠️ Moderate Risk</span>';
    } else {
      scoreClass = 'abuse-low';
      threatClass = 'threat-safe';
      threatLabel = '<span class="threat-label label-safe">✅ Safe</span>';
    }

    const output = `
      ${threatLabel}
      <p><strong>IP Address:</strong> ${data.ip}</p>
      <p><strong>Abuse Score:</strong> <span class="${scoreClass}">${score}</span></p>
      <p><strong>Country:</strong> ${data.country}</p>
      <p><strong>ISP:</strong> ${data.isp}</p>
      <p><strong>Usage Type:</strong> ${data.usageType}</p>
      <p><strong>Domain:</strong> ${data.domain || 'N/A'}</p>
      <p><strong>Last Reported:</strong> ${data.lastReportedAt || 'Not reported'}</p>
    `;

    resultDiv.innerHTML = output;

    
    resultBox.className = '';
    resultBox.classList.add(threatClass);
    resultBox.style.display = 'block';
  })
  .catch(error => {
    console.error('Error while contacting server:', error);
    const resultBox = document.getElementById('resultBox');
    const resultDiv = document.getElementById('result');
    resultBox.className = '';
    resultDiv.innerHTML = '<p style="color:red;">❌ Error fetching scan result. Please try again.</p>';
    resultBox.style.display = 'block';
  });
});
