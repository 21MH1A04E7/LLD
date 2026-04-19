interface PaymentStrategy{
  pay(amount:number):void;
}
class PhonePay implements PaymentStrategy{
  pay(amount:number){
    console.log(`${amount} rupee paid by phone pay`)
  }
}

class GooglePay implements PaymentStrategy{
  pay(amount: number): void {
    console.log(`${amount} rupee paid by google pay`)
  }
}

class PaymentProcess{
  paymentMethod:PaymentStrategy;
  constructor(strategy:PaymentStrategy){
    this.paymentMethod=strategy;
  }
  setStrategy(strategy:PaymentStrategy){
    this.paymentMethod=strategy
  }
  processPayment(amount:number){
    this.paymentMethod.pay(amount)
  }
}


const google:PaymentStrategy=new GooglePay()
const phone:PaymentStrategy=new PhonePay();

const client:PaymentProcess=new PaymentProcess(google);
client.processPayment(10)
console.log('hii')
client.setStrategy(phone);
client.processPayment(20)