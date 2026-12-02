(function () {
  var cards = document.querySelectorAll('.mod-card[data-module]');
  if (!cards.length || !window.BQStore || !window.QUIZ_DATA) return;
  cards.forEach(function (card) {
    var id = Number(card.getAttribute('data-module'));
    var total = QUIZ_DATA[id - 1] ? QUIZ_DATA[id - 1].questions.length : 10;
    var st = window.BQStore.getModule(id);
    var status = card.querySelector('[data-status]');
    var action = card.querySelector('[data-action]');
    if (!status || !action) return;
    if (st && st.done) {
      status.textContent = 'Completed, ' + st.score + '/' + total;
      action.textContent = 'View score card';
    } else if (st && st.picks && st.picks.length) {
      status.textContent = 'In progress, question ' + (st.cur + 1) + ' of ' + total;
      action.textContent = 'Resume';
    } else {
      status.textContent = 'Not taken';
      action.textContent = 'Start module';
    }
  });
})();
