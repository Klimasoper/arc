/*
 * ТОЧКА ВХОДА
 * ViewModel не получает View.
 * View не получает Model.
 * Связь — только через Observable (databinding).
 */

var model = new MovieModel();
var viewModel = new MovieViewModel(model);
var view = new MovieView(viewModel);