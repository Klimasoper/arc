/*
 * СЛОЙ 2: APPLICATION SERVICE
 * Зависит от Domain Entity и ИНТЕРФЕЙСА репозитория (не от реализации).
 * Содержит бизнес-логику приложения.
 */

class MovieService {
  constructor(repository) {
    this.repo = repository; 
  }

  addMovie(title, genre) {
    var movie = new Movie(this.repo.nextId(), title, genre);
    this.repo.save(movie);
    return movie;
  }

  rateMovie(id, stars) {
    var movie = this.repo.findById(id);
    if (!movie) throw new Error('Фильм не найден');
    movie.rate(stars);
    this.repo.save(movie);
  }

  toggleWatched(id) {
    var movie = this.repo.findById(id);
    if (!movie) throw new Error('Фильм не найден');
    movie.toggleWatched();
    this.repo.save(movie);
  }

  deleteMovie(id) {
    if (!this.repo.delete(id)) throw new Error('Фильм не найден');
  }

  getAllMovies() {
    return this.repo.findAll();
  }
}