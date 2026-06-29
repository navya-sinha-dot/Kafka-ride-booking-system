const kafka = require("../config/kafka");

const consumer = kafka.consumer({
  groupId: "driver-group",
});

const producer = kafka.producer();

async function startDriverService() {
  await consumer.connect();
  await producer.connect();

  await consumer.subscribe({
    topic: "ride-requests",
    fromBeginning: true,
  });

  console.log("🚖 Driver Service Started");

  await consumer.run({
    eachMessage: async ({ message }) => {
      const ride = JSON.parse(message.value.toString());

      console.log("\nNew Ride Received");
      console.log(ride);

      const driver = {
        ...ride,
        driver: "Rahul",
        vehicle: "MH12AB1234",
        status: "DRIVER_ASSIGNED",
      };

      console.log("Driver Assigned");

      await producer.send({
        topic: "driver-assigned",
        messages: [
          {
            key: driver.rideId,
            value: JSON.stringify(driver),
          },
        ],
      });

      console.log("Published to driver-assigned");
    },
  });
}

startDriverService();
