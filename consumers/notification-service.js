const kafka = require("../config/kafka");

const consumer = kafka.consumer({
  groupId: "notification-group",
});

async function startNotificationService() {
  await consumer.connect();

  await consumer.subscribe({
    topic: "payment-success",
    fromBeginning: true,
  });

  console.log("📱 Notification Service Started");

  await consumer.run({
    eachMessage: async ({ message }) => {
      const ride = JSON.parse(message.value.toString());

      console.log("\n==================================");
      console.log("📱 Ride Confirmed!");
      console.log(`Ride ID      : ${ride.rideId}`);
      console.log(`Customer     : ${ride.user}`);
      console.log(`Driver       : ${ride.driver}`);
      console.log(`Vehicle      : ${ride.vehicle}`);
      console.log(`Fare         : ₹${ride.fare}`);
      console.log("SMS Sent ✅");
      console.log("Email Sent ✅");
      console.log("==================================\n");
    },
  });
}

startNotificationService();
