// Нарушение LSP: подкласс изменяет поведение родителя
class Bird {
  fly() {
    console.log('Летит');
  }
}

class Penguin extends Bird {
  fly() {
    throw new Error('Пингвины не летают');
  }
}

// Исправление: не наследуем, если поведение несовместимо
class Bird {
}

class FlyingBird extends Bird {
  fly() {
    console.log('Летит');
  }
}

class Penguin extends Bird {
  swim() {
    console.log('Плавает');
  }
}