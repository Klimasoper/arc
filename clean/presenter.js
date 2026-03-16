/*
 * КРУГ 3: ADAPTER — Presenter (реализует выходной порт IMoviePresenter)
 * Use Case говорит ЧТО показать → Presenter решает КАК.
 *
 * Интерфейс IMoviePresenter:
 *   showList(movieDTOs)
 *   showAdded(title)
 *   showMessage(msg)
 *   showError(msg)
 */

class HtmlPresenter {
  constructor() {
    this.listEl = document.getElementById('movieList');
    this.statsEl = document.getElementById('stats');
    this.msgEl = document.getElementById('message');

    // Обработчики карточек — назначит Controller
    this.onRate = null;
    this.onToggle = null;
    this.onDelete = null;
  }

  showList(movies) {
    var total = movies.length;
    var watched = movies.filter(function (m) { return m.watched; }).length;

    this.statsEl.innerHTML =
      '<div class="stat-box">Всего: <b>' + total + '</b></div>' +
      '<div class="stat-box">Просмотрено: <b>' + watched + '</b></div>' +
      '<div class="stat-box">Осталось: <b>' + (total - watched) + '</b></div>';

    if (movies.length === 0) {
      this.listEl.innerHTML = '<div class="empty-msg">Пусто 🍿</div>';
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
        if (self.onRate) self.onRate(this.dataset.id, Number(this.dataset.star));
      });
    });
    this.listEl.querySelectorAll('[data-toggle]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (self.onToggle) self.onToggle(this.dataset.toggle);
      });
    });
    this.listEl.querySelectorAll('[data-del]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (self.onDelete) self.onDelete(this.dataset.del);
      });
    });
  }

  showAdded(title) { this._toast('«' + title + '» добавлен', false); }
  showMessage(msg) { this._toast(msg, false); }
  showError(msg) { this._toast(msg, true); }

  _toast(msg, isErr) {
    var cls = isErr ? 'toast toast-err' : 'toast toast-ok';
    this.msgEl.innerHTML = '<div class="' + cls + '">' + msg + '</div>';
    setTimeout(function () { document.getElementById('message').innerHTML = ''; }, 2000);
  }
}