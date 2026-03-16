/*
 * КРУГ 3: ADAPTER — Gateway (реализует порт IMovieRepository)
 * Хранит данные. Можно заменить на реальную БД.
 */

class InMemoryGateway {
  constructor() {
    this.store = {};
    this.counter = 0;
  }

  nextId() { return 'm-' + (++this.counter); }
  save(movie) { this.store[movie.id] = movie; }

  findAll() {
    var result = [];
    for (var key in this.store) result.push(this.store[key]);
    return result;
  }

  findById(id) { return this.store[id] || null; }
  delete(id) { if (this.store[id]) { delete this.store[id]; return true; } return false; }
}