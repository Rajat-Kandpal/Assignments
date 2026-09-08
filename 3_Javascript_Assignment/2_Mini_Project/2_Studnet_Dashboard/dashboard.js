const highlightBtn = document.getElementById('highlight-btn');

highlightBtn.addEventListener('click', () => {
  // Select all cards
  const studentCards = document.querySelectorAll('.card');

  studentCards.forEach((card, index) => {
    // Apply Border, Radius, Shadow
    card.style.border = '2px solid #4f46e5';
    card.style.borderRadius = '14px';
    card.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';

    // Bonus: Alternate Colors
    if (index % 2 === 0) {
      card.style.backgroundColor = '#eef2ff'; // Light Indigo
    } else {
      card.style.backgroundColor = '#ecfdf5'; // Light Emerald
    }
  });
});