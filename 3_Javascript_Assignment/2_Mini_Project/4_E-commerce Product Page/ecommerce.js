const UNIT_PRICE = 199.00;
let quantity = 1;
let discountRate = 0;
let selectedRating = 0;

const qtyInput = document.getElementById('qty-input');
const finalTotal = document.getElementById('final-total');
const promoFeedback = document.getElementById('promo-feedback');

function computeTotal() {
  const gross = UNIT_PRICE * quantity;
  const net = gross - (gross * discountRate);
  finalTotal.innerText = net.toFixed(2);
}

document.getElementById('qty-plus').onclick = () => {
  if (quantity < 10) { quantity++; qtyInput.value = quantity; computeTotal(); }
};
document.getElementById('qty-minus').onclick = () => {
  if (quantity > 1) { quantity--; qtyInput.value = quantity; computeTotal(); }
};

document.getElementById('apply-promo-btn').onclick = () => {
  const code = document.getElementById('promo-code').value.trim().toUpperCase();
  promoFeedback.classList.remove('hidden');
  if (code === 'SAVE10') {
    discountRate = 0.10;
    promoFeedback.className = 'text-xs font-medium text-green-600';
    promoFeedback.innerText = '10% discount applied.';
  } else {
    discountRate = 0;
    promoFeedback.className = 'text-xs font-medium text-red-600';
    promoFeedback.innerText = 'Invalid coupon code.';
  }
  computeTotal();
};

const starSpans = document.querySelectorAll('#star-selector span');
starSpans.forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.star);
    starSpans.forEach(s => {
      s.classList.toggle('text-amber-400', parseInt(s.dataset.star) <= selectedRating);
      s.classList.toggle('text-gray-300', parseInt(s.dataset.star) > selectedRating);
    });
  });
});

document.getElementById('review-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const feedback = document.getElementById('review-text').value.trim();
  if (selectedRating === 0) { alert('Please select a rating.'); return; }

  const feed = document.getElementById('reviews-feed');
  const card = document.createElement('div');
  card.className = 'p-4 bg-white rounded-xl border border-gray-200';
  card.innerHTML = `
    <div class="text-amber-400 text-sm">${'★'.repeat(selectedRating)}${'☆'.repeat(5 - selectedRating)}</div>
    <p class="text-xs text-gray-600 mt-1">${feedback}</p>
  `;
  feed.prepend(card);

  document.getElementById('review-text').value = '';
  selectedRating = 0;
  starSpans.forEach(s => { s.classList.remove('text-amber-400'); s.classList.add('text-gray-300'); });
});