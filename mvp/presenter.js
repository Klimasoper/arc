/*
 * PRESENTER — посредник между Model и View.
 * Получает события от View (через bind), работает с Model.
 * ЯВНО обновляет View вызовом refresh().
 * Содержит логику валидации и представления.
 */

class MoviePresenter {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    var self = this;

    this.view.bindAdd(function (title, genre) {
      if (!title.trim()) {
        self.view.showError('Введите название фильма!');
        return;
      }
      var movie = self.model.addMovie(title.trim(), genre.trim());
      self.view.showMessage('«' + movie.title + '» добавлен');
      self.view.clearInputs();
      self.refresh(); 
    });

    this.view.bindRate(function (id, rating) {
      self.model.rateMovie(id, rating);
      self.refresh();
    });

    this.view.bindToggle(function (id) {
      self.model.toggleWatched(id);
      self.refresh();
    });

    this.view.bindDelete(function (id) {
      self.model.deleteMovie(id);
      self.view.showMessage('Фильм удалён');
      self.refresh();
    });

    this.refresh();
  }

  refresh() {
    this.view.showMovies(this.model.getMovies());
  }
}