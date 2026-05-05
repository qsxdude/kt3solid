// нарушение OCP: при добавлении нового типа скидки нужно изменять существующий код
class Discount {
  calculate(price, type) {
    if (type === 'summer') return price * 0.9;
    if (type === 'winter') return price * 0.8;
    // при добавлении нового типа придётся добавлять ещё один if
  }
}

// исправление: используем полиморфизм (открыто для расширения, закрыто для изменения)
class Discount {
  calculate(price) {
    return price;
  }
}

class SummerDiscount extends Discount {
  calculate(price) {
    return price * 0.9;
  }
}

class WinterDiscount extends Discount {
  calculate(price) {
    return price * 0.8;
  }
}

//  можно добавлять новые скидки без изменения существующего кода
class BlackFridayDiscount extends Discount {
  calculate(price) {
    return price * 0.5;
  }
}