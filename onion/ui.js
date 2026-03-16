/*
 * СЛОЙ 3: INFRASTRUCTURE — UI Controller
 * Зависит от Application Service.
 * Работает с DOM.
 */

class MovieUI {
  constructor(service) {
    this.service = service;
    this.listEl = document.getElementById('movieList');
    this.statsEl = document.getElementById('stats');
    this.msgEl = document.getElementById('message');
    this.titleInput = document.getElementById('titleInput');
    this.genreInput = document.getElementById('genreInput');

    var self = this;

    var addAction = function () {
      try {
        var movie = self.service.addMovie(self.titleInput.value, self.genreInput.value);
        self._toast('«' + movie.title + '» добавлен', false);
        self.titleInput.value = '';
        self.genreInput.value = '';
        self.titleInput.focus();
      } catch (e) {
        self._toast(e.message, true);
      }
      self.renderList();
    };

    document.getElementById('addBtn').addEventListener('click', addAction);
    this.titleInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') addAction();
    });

    this.renderList();
  }

  renderList() {
    var movies = this.service.getAllMovies();
    var total = movies.length;
    var watched = movies.filter(function (m) { return m.watched; }).length;

    this.statsEl.innerHTML =
      '<div class="stat-box">Всего: <b>' + total + '</b></div>' +
      '<div class="stat-box">Просмотрено: <b>' + watched + '</b></div>' +
      '<div class="stat-box">Осталось: <b>' + (total - watched) + '</b></div>';

    if (movies.length === 0) {
      this.listEl.innerHTML = '<div class="empty-msg">Добавьте первый фильм 🍿</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < movies.length; i++) {
      var m = movies[i];
      var stars = '';
      for (var s = 1; s <= 5; s++) {
        stars += '<span data-id="' + m.id + '" data-star="' + s + '">' + (s <= m.rating ? '★' : '☆') + '</span>';
      }
      html +=
        '<div class="movie-card ' + (m.watched ? 'watched' : '') + '">' +
        '<div class="movie-info"><div class="movie-title">' + m.title + '</div><div class="movie-genre">' + m.genre + '</div></div>' +
        '<div class="movie-stars">' + stars + '</div>' +
        '<button class="btn-icon watch-btn" data-toggle="' + m.id + '">' + (m.watched ? '↩' : '✓') + '</button>' +
        '<button class="btn-icon" data-del="' + m.id + '">✕</button></div>';
    }
    this.listEl.innerHTML = html;

    var self = this;
    this.listEl.querySelectorAll('[data-star]').forEach(function (el) {
      el.addEventListener('click', function () {
        try { self.service.rateMovie(this.dataset.id, Number(this.dataset.star)); }
        catch (e) { self._toast(e.message, true); }
        self.renderList();
      });
    });
    this.listEl.querySelectorAll('[data-toggle]').forEach(function (el) {
      el.addEventListener('click', function () {
        self.service.toggleWatched(this.dataset.toggle);
        self.renderList();
      });
    });
    this.listEl.querySelectorAll('[data-del]').forEach(function (el) {
      el.addEventListener('click', function () {
        self.service.deleteMovie(this.dataset.del);
        self._toast('Удалено', false);
        self.renderList();
      });
    });
  }

  _toast(msg, isError) {
    var cls = isError ? 'toast toast-err' : 'toast toast-ok';
    this.msgEl.innerHTML = '<div class="' + cls + '">' + msg + '</div>';
    setTimeout(function () { document.getElementById('message').innerHTML = ''; }, 2000);
  }
}