/*
 * КРУГ 3: ADAPTER — Controller
 * Принимает действия пользователя → вызывает нужный Use Case.
 * Тонкий слой, без логики.
 */

class MovieController {
  constructor(addUC, rateUC, toggleUC, deleteUC, getAllUC, presenter) {
    this.addUC = addUC;
    this.rateUC = rateUC;
    this.toggleUC = toggleUC;
    this.deleteUC = deleteUC;

    var titleInput = document.getElementById('titleInput');
    var genreInput = document.getElementById('genreInput');
    var self = this;

    var addAction = function () {
      self.addUC.execute(titleInput.value, genreInput.value);
      titleInput.value = '';
      genreInput.value = '';
      titleInput.focus();
    };

    document.getElementById('addBtn').addEventListener('click', addAction);
    titleInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') addAction();
    });

    // Presenter при кликах на карточки вызывает Controller
    presenter.onRate = function (id, stars) { self.rateUC.execute(id, stars); };
    presenter.onToggle = function (id) { self.toggleUC.execute(id); };
    presenter.onDelete = function (id) { self.deleteUC.execute(id); };

    // Первоначальная загрузка
    getAllUC.execute();
  }
}