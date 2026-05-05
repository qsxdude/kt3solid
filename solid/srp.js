// Нарушение SRP: класс User отвечает и за хранение данных, и за работу с БД, и за форматирование
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  saveToDatabase() {
    console.log(`Сохранение ${this.name} в БД`);
  }

  sendEmail() {
    console.log(`Отправка email на ${this.email}`);
  }
}

// Исправление: разделяем ответственности на отдельные классы
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}

class UserRepository {
  save(user) {
    console.log(`Сохранение ${user.name} в БД`);
  }
}

class EmailService {
  sendEmail(user, message) {
    console.log(`Отправка "${message}" на ${user.email}`);
  }
}