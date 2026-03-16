/*
 * VIEW — подписывается на Observable-свойства ViewModel через bind().
 * НЕ знает о Model.
 * ViewModel НЕ знает о View.
 * Связь только через DATABINDING (Observable.bind).
 */

class MovieView {
  constructor(vm) {
    this.vm = vm;

    this.listEl = document.getElementById('movieList');
    this.statsEl = document.getElementById('stats');
    this.msgEl = document.getElementById('message');
    this.filterBar = document.getElementById('filterBar');
    this.titleInput = document.getElementById('titleInput');
    this.genreInput = document.getElementById('genreInput');

    var self = this;

    // ═══ DATABINDING: подписка на Observable-свойства ═══

    vm.filteredMovies.bind(function (movies) { self.renderList(movies); });

    vm.totalCount.bind(function () { self.renderStats(); });
    vm.watchedCount.bind(function () { self.renderStats(); });

    vm.filter.bind(function (f) { self.renderFilters(f); });

    vm.errorMsg.bind(function (msg) {
      if (msg) {
        self.msgEl.innerHTML = '<div class="toast toast-err">' + msg + '</div>';
        setTimeout(function () { self.msgEl.innerHTML = ''; }, 2000);
      }
    });

    vm.successMsg.bind(function (msg) {
      if (msg) {
        self.msgEl.innerHTML = '<div class="toast toast-ok">' + msg + '</div>';
        setTimeout(function () { self.msgEl.innerHTML = ''; }, 2000);
      }
    });

    // Двустороннее связывание: Input → ViewModel
    vm.inputTitle.bind(function (v) {
      if (self.titleInput.value !== v) self.titleInput.value = v;
    });
    vm.inputGenre.bind(function (v) {
      if (self.genreInput.value !== v) self.genreInput.value = v;
    });

    this.titleInput.addEventListener('input', function () { vm.inputTitle.value = self.titleInput.value; });
    this.genreInput.addEventListener('input', function () { vm.inputGenre.value = self.genreInput.value; });
    document.getElementById('addBtn').addEventListener('click', function () { vm.addCmd.execute(); });
    this.titleInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') vm.addCmd.execute(); });
  }

  renderStats() {
    var t = this.vm.totalCount.value;
    var w = this.vm.watchedCount.value;
    this.statsEl.innerHTML =
      '<div class="stat-box">Всего: <b>' + t + '</b></div>' +
      '<div class="stat-box">Просмотрено: <b>' + w + '</b></div>' +
      '<div class="stat-box">Осталось: <b>' + (t - w) + '</b></div>';
  }

  renderFilters(active) {
    var self = this;
    var items = [['all', 'Все'], ['watched', 'Просмотренные'], ['unwatched', 'Непросмотренные']];
    var html = '';
    for (var i = 0; i < items.length; i++) {
      html += '<button class="filter-btn ' + (active === items[i][0] ? 'active' : '') +
        '" data-filter="' + items[i][0] + '">' + items[i][1] + '</button>';
    }
    this.filterBar.innerHTML = html;
    this.filterBar.querySelectorAll('[data-filter]').forEach(function (el) {
      el.addEventListener('click', function () { self.vm.filterCmd.execute(this.dataset.filter); });
    });
  }

  renderList(movies) {
    var self = this;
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

    this.listEl.querySelectorAll('[data-star]').forEach(function (el) {
      el.addEventListener('click', function () { self.vm.rateCmd.execute(Number(this.dataset.id), Number(this.dataset.star)); });
    });
    this.listEl.querySelectorAll('[data-toggle]').forEach(function (el) {
      el.addEventListener('click', function () { self.vm.toggleCmd.execute(Number(this.dataset.toggle)); });
    });
    this.listEl.querySelectorAll('[data-del]').forEach(function (el) {
      el.addEventListener('click', function () { self.vm.deleteCmd.execute(Number(this.dataset.del)); });
    });
  }
}