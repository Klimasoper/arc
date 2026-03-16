/*
 * КРУГ 2: USE CASES — сценарии использования.
 * Каждый сценарий — ОТДЕЛЬНЫЙ КЛАСС (ключевое отличие от Onion!).
 * Принимает два порта: gateway (данные) + presenter (отображение).
 * Не знает ни о DOM, ни о конкретной БД.
 */

class AddMovieUseCase {
  constructor(gateway, presenter) {
    this.gw = gateway;
    this.pr = presenter;
  }

  execute(title, genre) {
    try {
      var movie = new Movie(this.gw.nextId(), title, genre);
      this.gw.save(movie);
      this.pr.showAdded(movie.title);
      this._refreshList();
    } catch (e) {
      this.pr.showError(e.message);
    }
  }

  _refreshList() {
    var all = this.gw.findAll();
    this.pr.showList(all.map(function (m) {
      return { id: m.id, title: m.title, genre: m.genre, rating: m.rating, watched: m.watched };
    }));
  }
}

class RateMovieUseCase {
  constructor(gateway, presenter) {
    this.gw = gateway;
    this.pr = presenter;
  }

  execute(id, stars) {
    var m = this.gw.findById(id);
    if (!m) { this.pr.showError('Не найден'); return; }
    try {
      m.rate(stars);
      this.gw.save(m);
      this._refreshList();
    } catch (e) {
      this.pr.showError(e.message);
    }
  }

  _refreshList() {
    var all = this.gw.findAll();
    this.pr.showList(all.map(function (m) {
      return { id: m.id, title: m.title, genre: m.genre, rating: m.rating, watched: m.watched };
    }));
  }
}

class ToggleWatchedUseCase {
  constructor(gateway, presenter) {
    this.gw = gateway;
    this.pr = presenter;
  }

  execute(id) {
    var m = this.gw.findById(id);
    if (!m) { this.pr.showError('Не найден'); return; }
    m.toggleWatched();
    this.gw.save(m);
    this._refreshList();
  }

  _refreshList() {
    var all = this.gw.findAll();
    this.pr.showList(all.map(function (m) {
      return { id: m.id, title: m.title, genre: m.genre, rating: m.rating, watched: m.watched };
    }));
  }
}

class DeleteMovieUseCase {
  constructor(gateway, presenter) {
    this.gw = gateway;
    this.pr = presenter;
  }

  execute(id) {
    this.gw.delete(id);
    this.pr.showMessage('Удалено');
    this._refreshList();
  }

  _refreshList() {
    var all = this.gw.findAll();
    this.pr.showList(all.map(function (m) {
      return { id: m.id, title: m.title, genre: m.genre, rating: m.rating, watched: m.watched };
    }));
  }
}

class GetAllMoviesUseCase {
  constructor(gateway, presenter) {
    this.gw = gateway;
    this.pr = presenter;
  }

  execute() {
    var all = this.gw.findAll();
    this.pr.showList(all.map(function (m) {
      return { id: m.id, title: m.title, genre: m.genre, rating: m.rating, watched: m.watched };
    }));
  }
}