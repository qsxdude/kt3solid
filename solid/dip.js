// Нарушение DIP: модуль верхнего уровня зависит от конкретной реализации
class MySQLDatabase {
  connect() {
    console.log('Подключение к MySQL');
  }
}

class UserService {
  constructor() {
    this.db = new MySQLDatabase(); 
  }
  getUsers() {
    this.db.connect();
  }
}
// Исправление: зависеть от абстракции
class Database {
  connect() {
    throw new Error('Not implemented');
  }
}

class MySQLDatabase extends Database {
  connect() {
    console.log('Подключение к MySQL');
  }
}

class PostgreSQLDatabase extends Database {
  connect() {
    console.log('Подключение к PostgreSQL');
  }
}

class UserService {
  constructor(db) {
    this.db = db; 
  }
  getUsers() {
    this.db.connect();
  }
}
const service = new UserService(new MySQLDatabase());
const service2 = new UserService(new PostgreSQLDatabase());