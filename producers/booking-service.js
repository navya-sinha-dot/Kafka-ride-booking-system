const kafka = require("../config/kafka");

const producer = kafka.producer();

async function connectProducer() {
  await producer.connect();
  console.log("✅ Producer Connected");
}

async function publishRide(ride) {
  await producer.send({
    topic: "ride-requests",
    messages: [
      {
        key: ride.rideId,
        value: JSON.stringify(ride),
      },
    ],
  });

  console.log("📤 Ride Published:", ride);
}

module.exports = {
  connectProducer,
  publishRide,
};
