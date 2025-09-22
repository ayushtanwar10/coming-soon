// Set your target launch date and time
const launchAt = new Date('2025-12-01T10:30:00+05:30').getTime();

function updateCountdown() {
  const now = Date.now();
  let diff = Math.max(0, launchAt - now);

  // Calculate each part
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * (1000 * 60 * 60 * 24);

  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * (1000 * 60 * 60);

  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * (1000 * 60);

  const seconds = Math.floor(diff / 1000);

  // Update the DOM elements with padded numbers
  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

  // When countdown ends, you can add a message or stop the timer
  if (launchAt - now <= 0) {
    clearInterval(timer);
    // Optional: change display or show a "Launched!" message
    document.querySelector('.countdown').textContent = "We are live! Thanks for waiting.";
  }
}

// Run once immediately
updateCountdown();

// Update countdown every second
const timer = setInterval(updateCountdown, 1000);
