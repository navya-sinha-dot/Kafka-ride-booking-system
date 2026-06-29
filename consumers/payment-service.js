const kafka = require("../config/kafka");

const consumer = kafka.consumer({
  groupId: "payment-group",
});

const producer = kafka.producer();

async function startPaymentService() {
  await consumer.connect();
  await producer.connect();

  await consumer.subscribe({
    topic: "driver-assigned",
    fromBeginning: true,
  });

  console.log("💳 Payment Service Started");

  await consumer.run({
    eachMessage: async ({ message }) => {
      const ride = JSON.parse(message.value.toString());

      console.log("\n Payment Processing...");
      console.log(ride);

      const payment = {
        ...ride,
        fare: 350,
        paymentStatus: "SUCCESS",
      };

      console.log("Payment Successful");

      await producer.send({
        topic: "payment-success",
        messages: [
          {
            key: payment.rideId,
            value: JSON.stringify(payment),
          },
        ],
      });

      console.log("📤 Published to payment-success");
    },
  });
}

startPaymentService();
