/*
 * КРУГ 1: ENTITY — бизнес-правила.
 * Не зависит ни от чего. Самый внутренний круг.
 */

class Movie {
  constructor(id, title, genre) {
    if (!title || !title.trim()) throw new Error('Название обязательно');
    this.id = id;
    this.title = title.trim();
    this.genre = genre || 'фильм';
    this.rating = 0;
    this.watched = false;
  }

  rate(stars) {
    if (stars < 0 || stars > 5) throw new Error('Оценка 0–5');
    this.rating = stars;
  }

  toggleWatched() {
    this.watched = !this.watched;
  }
}