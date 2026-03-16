/*
 * VIEWMODEL — абстракция View.
 * Содержит Observable-свойства и Command'ы.
 * НЕ знает о View (нет ссылки, нет интерфейса).
 * View сама привязывается к свойствам через bind().
 */

class MovieViewModel {
  constructor(model) {
    this.model = model;

    // === Реактивные свойства ===
    this.movies = new Observable([]);
    this.filteredMovies = new Observable([]);
    this.totalCount = new Observable(0);
    this.watchedCount = new Observable(0);
    this.filter = new Observable('all');
    this.errorMsg = new Observable('');
    this.successMsg = new Observable('');
    this.inputTitle = new Observable('');
    this.inputGenre = new Observable('');

    var self = this;

    // === Команды ===
    this.addCmd = new Command(function () { self._add(); });
    this.rateCmd = new Command(function (id, r) { self.model.rateMovie(id, r); self._refresh(); });
    this.toggleCmd = new Command(function (id) { self.model.toggleWatched(id); self._refresh(); });
    this.deleteCmd = new Command(function (id) {
      self.model.deleteMovie(id);
      self.successMsg.value = 'Удалено';
      self._refresh();
    });
    this.filterCmd = new Command(function (f) {
      self.filter.value = f;
      self._applyFilter();
    });
  }

  _add() {
    var title = this.inputTitle.value.trim();
    if (!title) {
      this.errorMsg.value = 'Введите название';
      return;
    }
    this.model.addMovie(title, this.inputGenre.value.trim());
    this.successMsg.value = '«' + title + '» добавлен';
    this.errorMsg.value = '';
    this.inputTitle.value = '';
    this.inputGenre.value = '';
    this._refresh();
  }

  _applyFilter() {
    var all = this.movies.value;
    var f = this.filter.value;
    if (f === 'watched') {
      this.filteredMovies.value = all.filter(function (m) { return m.watched; });
    } else if (f === 'unwatched') {
      this.filteredMovies.value = all.filter(function (m) { return !m.watched; });
    } else {
      this.filteredMovies.value = all;
    }
  }

  _refresh() {
    var all = this.model.getMovies();
    this.movies.value = all;
    this.totalCount.value = all.length;
    this.watchedCount.value = all.filter(function (m) { return m.watched; }).length;
    this._applyFilter();
  }
}