
class PhonePay {
    pay(amount) {
        console.log(`${amount} rupee paid by phone pay`);
    }
}
class GooglePay {
    pay(amount) {
        console.log(`${amount} rupee paid by google pay`);
    }
}
class PaymentProcess {
    paymentMethod;
    constructor(strategy) {
        this.paymentMethod = strategy;
    }
    setStrategy(strategy) {
        this.paymentMethod = strategy;
    }
    processPayment(amount) {
        this.paymentMethod.pay(amount);
    }
}
const google = new GooglePay();
const phone = new PhonePay();
const client = new PaymentProcess(google);
client.processPayment(10);
console.log('hii');
client.setStrategy(phone);
client.processPayment(20);
