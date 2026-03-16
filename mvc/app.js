/*
 * ТОЧКА ВХОДА — создаём Model, View, Controller.
 * View подписывается на Model (Observer).
 * Controller связывает View и Model.
 */

var model = new MovieModel();
var view = new MovieView(model);
var controller = new MovieController(model, view);

// Первоначальный рендер
view.render();