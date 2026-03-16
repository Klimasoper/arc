/*
 * MODEL — хранит данные и бизнес-логику.
 * Реализует паттерн Observer: уведомляет подписчиков при изменении.
 * Не знает о View и Controller.
 */

class MovieModel {
  constructor() {
    this.movies = [];
    this.listeners = [];
    this.nextId = 1;
  }

  // === Observer: подписка и уведомление ===

  subscribe(fn) {
    this.listeners.push(fn);
  }

  _notify() {
    this.listeners.forEach(function (fn) {
      fn();
    });
  }

  // === Данные ===

  getMovies() {
    return this.movies.slice();
  }

  getStats() {
    var total = this.movies.length;
    var watched = 0;
    for (var i = 0; i < this.movies.length; i++) {
      if (this.movies[i].watched) watched++;
    }
    return { total: total, watched: watched, remaining: total - watched };
  }

  // === Действия (изменяют данные → вызывают notify) ===

  addMovie(title, genre) {
    var movie = {
      id: this.nextId++,
      title: title,
      genre: genre || 'фильм',
      rating: 0,
      watched: false,
    };
    this.movies.push(movie);
    this._notify();
    return movie;
  }

  rateMovie(id, rating) {
    var movie = this._findById(id);
    if (movie) {
      movie.rating = Math.max(0, Math.min(5, rating));
      this._notify();
    }
  }

  toggleWatched(id) {
    var movie = this._findById(id);
    if (movie) {
      movie.watched = !movie.watched;
      this._notify();
    }
  }

  deleteMovie(id) {
    this.movies = this.movies.filter(function (m) {
      return m.id !== id;
    });
    this._notify();
  }

  _findById(id) {
    for (var i = 0; i < this.movies.length; i++) {
      if (this.movies[i].id === id) return this.movies[i];
    }
    return null;
  }
}