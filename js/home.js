(function () {
  var cards = document.querySelectorAll('.flip[data-card]');
  if (!cards.length || !window.BQStore) return;
  var numEl = document.getElementById('cards-num');
  var fillEl = document.getElementById('cards-fill');
  var reviewed = window.BQStore.getCards();

  function paint() {
    cards.forEach(function (c) {
      var id = Number(c.getAttribute('data-card'));
      c.classList.toggle('is-reviewed', reviewed.indexOf(id) !== -1);
    });
    if (numEl) numEl.textContent = String(reviewed.length);
    if (fillEl) fillEl.style.width = (reviewed.length / 8 * 100) + '%';
  }

  function flip(card, forceOpen) {
    var id = Number(card.getAttribute('data-card'));
    var open = typeof forceOpen === 'boolean' ? forceOpen : !card.classList.contains('is-flipped');
    card.classList.toggle('is-flipped', open);
    if (open && reviewed.indexOf(id) === -1) {
      reviewed.push(id);
      window.BQStore.setCards(reviewed);
    }
    paint();
  }

  cards.forEach(function (card) {
    var front = card.querySelector('.front');
    var back = card.querySelector('.back');
    if (front) front.addEventListener('click', function () { flip(card, true); });
    if (back) {
      back.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        flip(card, false);
      });
      back.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a')) {
          e.preventDefault();
          flip(card, false);
        }
      });
    }
    if (front) {
      front.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          flip(card, true);
        }
      });
    }
  });

  var flipAll = document.getElementById('flip-all');
  if (flipAll) flipAll.addEventListener('click', function () {
    cards.forEach(function (c) { flip(c, true); });
  });

  var reset = document.getElementById('reset-cards');
  if (reset) reset.addEventListener('click', function () {
    reviewed = [];
    window.BQStore.setCards(reviewed);
    cards.forEach(function (c) { c.classList.remove('is-flipped'); });
    paint();
  });

  paint();
})();
