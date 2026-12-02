(function () {
  var KEY = 'bittensor-quiz-v1';
  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      var s = raw ? JSON.parse(raw) : null;
      return s && typeof s === 'object' ? s : { cards: [], modules: {} };
    } catch (e) { return { cards: [], modules: {} }; }
  }
  function save(s) {
    try { window.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* storage unavailable */ }
  }
  window.BQStore = {
    get: load,
    set: save,
    getModule: function (id) {
      var s = load();
      return (s.modules && s.modules[id]) || null;
    },
    setModule: function (id, state) {
      var s = load();
      s.modules = s.modules || {};
      s.modules[id] = state;
      save(s);
    },
    getCards: function () { return load().cards || []; },
    setCards: function (arr) {
      var s = load();
      s.cards = arr;
      save(s);
    }
  };
})();
