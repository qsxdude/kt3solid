// Нарушение ISP: один большой интерфейс (класс) заставляет наследников реализовывать ненужные методы
class Worker {
  work() {}
  eat() {}
  sleep() {}
}

class Human extends Worker {
  work() { console.log('Человек работает'); }
  eat() { console.log('Человек ест'); }
  sleep() { console.log('Человек спит'); }
}

class Robot extends Worker {
  work() { console.log('Робот работает'); }
  eat() { throw new Error('Робот не ест'); } 
  sleep() { throw new Error('Робот не спит'); } 
}

// Исправление: разделяем интерфейсы на более мелкие
class Workable {
  work() {}
}

class Eatable {
  eat() {}
}

class Sleepable {
  sleep() {}
}

class Human extends Workable {
  work() { console.log('Человек работает'); }
}
// Применяем примеси или множественное наследование
Object.assign(Human.prototype, Eatable.prototype, Sleepable.prototype);

class Robot extends Workable {
  work() { console.log('Робот работает'); }
}
