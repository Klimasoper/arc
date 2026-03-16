/*
 * ТОЧКА ВХОДА
 * View НЕ получает Model — только Presenter знает об обоих.
 */

var model = new MovieModel();
var view = new MovieView();          // View не знает о Model!
var presenter = new MoviePresenter(model, view);