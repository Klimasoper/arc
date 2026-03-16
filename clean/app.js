/*
 * КРУГ 4: COMPOSITION ROOT — сборка зависимостей.
 * Все зависимости направлены ВНУТРЬ:
 *   Framework → Adapter → Use Case → Entity
 */

var gateway = new InMemoryGateway();
var presenter = new HtmlPresenter();

var addUC = new AddMovieUseCase(gateway, presenter);
var rateUC = new RateMovieUseCase(gateway, presenter);
var toggleUC = new ToggleWatchedUseCase(gateway, presenter);
var deleteUC = new DeleteMovieUseCase(gateway, presenter);
var getAllUC = new GetAllMoviesUseCase(gateway, presenter);

var ctrl = new MovieController(addUC, rateUC, toggleUC, deleteUC, getAllUC, presenter);