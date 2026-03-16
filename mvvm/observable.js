/*
 * РЕАКТИВНОЕ ЯДРО MVVM
 *
 * Observable — свойство с автоуведомлением.
 * При изменении value автоматически вызывает всех подписчиков.
 * Аналог INotifyPropertyChanged в WPF.
 *
 * Command — действие, которое View может вызвать.
 * Аналог ICommand в WPF.
 */

class Observable {
  constructor(value) {
    this._value = value;
    this._subscribers = [];
  }

  get value() {
    return this._value;
  }

  set value(newValue) {
    this._value = newValue;
    for (var i = 0; i < this._subscribers.length; i++) {
      this._subscribers[i](newValue);
    }
  }

  bind(fn) {
    this._subscribers.push(fn);
    fn(this._value); 
  }
}

class Command {
  constructor(action) {
    this._action = action;
  }

  execute() {
    this._action.apply(null, arguments);
  }
}