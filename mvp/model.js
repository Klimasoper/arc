/*
 * MODEL — только данные. Без Observer!
 * В MVP модель НЕ уведомляет View.
 * Presenter сам решает когда обновить View.
 */

class MovieModel {
  constructor() {
    this.movies = [];
    this.nextId = 1;
  }

  getMovies() {
    return this.movies.slice();
  }

  addMovie(title, genre) {
    var movie = {
      id: this.nextId++,
      title: title,
      genre: genre || 'фильм',
      rating: 0,
      watched: false,
    };
    this.movies.push(movie);
    return movie;
  }

  rateMovie(id, rating) {
    var m = this._find(id);
    if (m) m.rating = Math.max(0, Math.min(5, rating));
  }

  toggleWatched(id) {
    var m = this._find(id);
    if (m) m.watched = !m.watched;
  }

  deleteMovie(id) {
    this.movies = this.movies.filter(function (m) { return m.id !== id; });
  }

  _find(id) {
    for (var i = 0; i < this.movies.length; i++) {
      if (this.movies[i].id === id) return this.movies[i];
    }
    return null;
  }
}