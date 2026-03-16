/*
 * VIEW — отвечает за отображение.
 * Подписывается на Model (Observer) и перерисовывается при изменениях.
 * Делегирует действия пользователя Controller'у через callback'и.
 */

class MovieView {
  constructor(model) {
    this.model = model;

    this.listEl = document.getElementById('movieList');
    this.statsEl = document.getElementById('stats');
    this.titleInput = document.getElementById('titleInput');
    this.genreInput = document.getElementById('genreInput');
    this.addBtn = document.getElementById('addBtn');

    // Callback'и — назначит Controller (паттерн Стратегия)
    this.onAdd = null;
    this.onRate = null;
    this.onToggle = null;
    this.onDelete = null;

   
    var self = this;
    this.model.subscribe(function () {
      self.render();
    });

    this.addBtn.addEventListener('click', function () {
      if (self.onAdd) self.onAdd(self.titleInput.value, self.genreInput.value);
    });

    this.titleInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && self.onAdd) {
        self.onAdd(self.titleInput.value, self.genreInput.value);
      }
    });
  }

  render() {
    var movies = this.model.getMovies();
    var stats = this.model.getStats();

    // Статистика
    this.statsEl.innerHTML =
      '<div class="stat-box">Всего: <b>' + stats.total + '</b></div>' +
      '<div class="stat-box">Просмотрено: <b>' + stats.watched + '</b></div>' +
      '<div class="stat-box">Осталось: <b>' + stats.remaining + '</b></div>';

    // Список
    if (movies.length === 0) {
      this.listEl.innerHTML = '<div class="empty-msg">Список пуст. Добавьте первый фильм 🍿</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < movies.length; i++) {
      html += this._renderCard(movies[i]);
    }
    this.listEl.innerHTML = html;

    // Навешиваем события (делегируем Controller'у)
    this._bindCardEvents();
  }

  _renderCard(m) {
    var starsHtml = '';
    for (var s = 1; s <= 5; s++) {
      starsHtml +=
        '<span data-id="' + m.id + '" data-star="' + s + '">' +
        (s <= m.rating ? '★' : '☆') +
        '</span>';
    }

    return (
      '<div class="movie-card ' + (m.watched ? 'watched' : '') + '">' +
      '  <div class="movie-info">' +
      '    <div class="movie-title">' + m.title + '</div>' +
      '    <div class="movie-genre">' + m.genre + '</div>' +
      '  </div>' +
      '  <div class="movie-stars">' + starsHtml + '</div>' +
      '  <button class="btn-icon watch-btn" data-toggle="' + m.id + '">' +
      (m.watched ? '↩' : '✓') +
      '  </button>' +
      '  <button class="btn-icon" data-del="' + m.id + '">✕</button>' +
      '</div>'
    );
  }

  _bindCardEvents() {
    var self = this;

    var starEls = this.listEl.querySelectorAll('[data-star]');
    for (var i = 0; i < starEls.length; i++) {
      starEls[i].addEventListener('click', function () {
        if (self.onRate) self.onRate(Number(this.dataset.id), Number(this.dataset.star));
      });
    }

    var toggleEls = this.listEl.querySelectorAll('[data-toggle]');
    for (var i = 0; i < toggleEls.length; i++) {
      toggleEls[i].addEventListener('click', function () {
        if (self.onToggle) self.onToggle(Number(this.dataset.toggle));
      });
    }

    var delEls = this.listEl.querySelectorAll('[data-del]');
    for (var i = 0; i < delEls.length; i++) {
      delEls[i].addEventListener('click', function () {
        if (self.onDelete) self.onDelete(Number(this.dataset.del));
      });
    }
  }

  clearInputs() {
    this.titleInput.value = '';
    this.genreInput.value = '';
    this.titleInput.focus();
  }
}