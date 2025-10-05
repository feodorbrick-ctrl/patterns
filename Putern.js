class PaymentProcessor {
    constructor(strategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    processPayment(amount) {
        return this.strategy.process(amount)
    }
}

class PaymentStrategy {
    process(amount) {
        throw new Error('Метод process должен быть реализован')
    }
}

class CreditCardStrategy extends PaymentStrategy {
    process(amount) {
        return `Оплата ${amount} руб. кредитной картой`
    }
}

class PayPalStrategy extends PaymentStrategy {
    process(amount) {
        return `Оплата ${amount} руб. через PayPal`
    }
}

class CryptoStrategy extends PaymentStrategy {
    process(amount) {
        return `Оплата ${amount} руб. криптовалютой`
    }
}

class visaCardStrategy extends PaymentStrategy {
    process(amount) {
        return `Оплата ${amount} руб. кредитной картой visa`
    }
}

class goldStrategy extends PaymentStrategy{
    process(amount) {
        return `Оплата ${amount} руб. золотым слидком`
    }
}

const processor = new PaymentProcessor(new CreditCardStrategy())
processor.setStrategy(new CryptoStrategy())
console.log(processor.processPayment(1000))