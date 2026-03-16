/*
 * СЛОЙ 1: DOMAIN ENTITY (ядро луковицы)
 * Не зависит НИ ОТ ЧЕГО. Чистая бизнес-логика.
 * Не знает о БД, UI, репозиториях.
 */

class Movie {
  constructor(id, title, genre) {
    if (!title || !title.trim()) {
      throw new Error('Название фильма обязательно');
    }
    this.id = id;
    this.title = title.trim();
    this.genre = genre || 'фильм';
    this.rating = 0;
    this.watched = false;
  }

  rate(stars) {
    if (stars < 0 || stars > 5) {
      throw new Error('Оценка должна быть от 0 до 5');
    }
    this.rating = stars;
  }

  toggleWatched() {
    this.watched = !this.watched;
  }
}