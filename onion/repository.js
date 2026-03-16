/*
 * СЛОЙ 3: INFRASTRUCTURE — реализация репозитория.
 * Реализует интерфейс IMovieRepository (определён в ядре).
 * Можно заменить на PostgresRepo, MongoRepo без изменения ядра.
 *
 * Интерфейс IMovieRepository:
 *   save(movie)
 *   findAll() → Movie[]
 *   findById(id) → Movie | null
 *   delete(id) → boolean
 *   nextId() → string
 */

class InMemoryMovieRepository {
  constructor() {
    this.store = {};
    this.counter = 0;
  }

  nextId() {
    this.counter++;
    return 'm-' + this.counter;
  }

  save(movie) {
    this.store[movie.id] = movie;
  }

  findAll() {
    var result = [];
    for (var key in this.store) {
      result.push(this.store[key]);
    }
    return result;
  }

  findById(id) {
    return this.store[id] || null;
  }

  delete(id) {
    if (this.store[id]) {
      delete this.store[id];
      return true;
    }
    return false;
  }
}