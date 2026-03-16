/*
 * MODEL — данные. Без Observer, без уведомлений.
 * Такая же простая модель как в MVP.
 */

class MovieModel {
  constructor() {
    this.movies = [];
    this.nextId = 1;
  }

  getMovies() { return this.movies.slice(); }

  addMovie(title, genre) {
    var m = { id: this.nextId++, title: title, genre: genre || 'фильм', rating: 0, watched: false };
    this.movies.push(m);
    return m;
  }

  rateMovie(id, r) {
    var m = this._find(id);
    if (m) m.rating = Math.max(0, Math.min(5, r));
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