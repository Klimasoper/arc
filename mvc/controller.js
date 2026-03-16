/*
 * CONTROLLER — обрабатывает действия пользователя.
 * Получает события от View, валидирует, командует Model.
 * Не занимается отображением — это задача View.
 */

class MovieController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    var self = this;

    // Controller назначает обработчики View (паттерн Стратегия)
    this.view.onAdd = function (title, genre) {
      if (!title.trim()) {
        alert('Введите название фильма');
        return;
      }
      self.model.addMovie(title.trim(), genre.trim());
      self.view.clearInputs();
    };

    this.view.onRate = function (id, rating) {
      self.model.rateMovie(id, rating);
    };

    this.view.onToggle = function (id) {
      self.model.toggleWatched(id);
    };

    this.view.onDelete = function (id) {
      self.model.deleteMovie(id);
    };
  }
}