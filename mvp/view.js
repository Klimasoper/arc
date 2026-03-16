/*
 * VIEW — реализует «интерфейс IMovieView».
 * НЕ знает о Model. Получает готовые данные от Presenter.
 * Делегирует ВСЕ действия Presenter'у через bind-методы.
 *
 * Интерфейс IMovieView:
 *   showMovies(movies)
 *   showMessage(msg)
 *   showError(msg)
 *   clearInputs()
 *   bindAdd(handler)
 *   bindRate(handler)
 *   bindToggle(handler)
 *   bindDelete(handler)
 */

class MovieView {
  constructor() {
    this.listEl = document.getElementById('movieList');
    this.statsEl = document.getElementById('stats');
    this.msgEl = document.getElementById('message');
    this.titleInput = document.getElementById('titleInput');
    this.genreInput = document.getElementById('genreInput');
    this.addBtn = document.getElementById('addBtn');

    this._onAdd = null;
    this._onRate = null;
    this._onToggle = null;
    this._onDelete = null;

    var self = this;
    this.addBtn.addEventListener('click', function () {
      if (self._onAdd) self._onAdd(self.titleInput.value, self.genreInput.value);
    });
    this.titleInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && self._onAdd) self._onAdd(self.titleInput.value, self.genreInput.value);
    });
  }

  // === Методы интерфейса — Presenter вызывает их ===

  showMovies(movies) {
    var total = movies.length;
    var watched = movies.filter(function (m) { return m.watched; }).length;

    this.statsEl.innerHTML =
      '<div class="stat-box">Всего: <b>' + total + '</b></div>' +
      '<div class="stat-box">Просмотрено: <b>' + watched + '</b></div>' +
      '<div class="stat-box">Осталось: <b>' + (total - watched) + '</b></div>';

    if (movies.length === 0) {
      this.listEl.innerHTML = '<div class="empty-msg">Список пуст 🍿</div>';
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
    this._bindCards();
  }

  showMessage(msg) {
    this.msgEl.innerHTML = '<div class="toast toast-ok">' + msg + '</div>';
    setTimeout(function () { document.getElementById('message').innerHTML = ''; }, 2000);
  }

  showError(msg) {
    this.msgEl.innerHTML = '<div class="toast toast-err">' + msg + '</div>';
    setTimeout(function () { document.getElementById('message').innerHTML = ''; }, 2000);
  }

  clearInputs() {
    this.titleInput.value = '';
    this.genreInput.value = '';
    this.titleInput.focus();
  }

  // === Привязка обработчиков ===

  bindAdd(handler) { this._onAdd = handler; }
  bindRate(handler) { this._onRate = handler; }
  bindToggle(handler) { this._onToggle = handler; }
  bindDelete(handler) { this._onDelete = handler; }

  _bindCards() {
    var self = this;
    this.listEl.querySelectorAll('[data-star]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (self._onRate) self._onRate(Number(this.dataset.id), Number(this.dataset.star));
      });
    });
    this.listEl.querySelectorAll('[data-toggle]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (self._onToggle) self._onToggle(Number(this.dataset.toggle));
      });
    });
    this.listEl.querySelectorAll('[data-del]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (self._onDelete) self._onDelete(Number(this.dataset.del));
      });
    });
  }
}