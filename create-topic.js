const kafka = require("./config/kafka");

async function createtopic() {
  const admin = kafka.admin();

  await admin.connect();

  await admin.createTopics({
    topics: [
      {
        topic: "ride-requests",
        numPartitions: 1,
        replicationFactor: 1,
      },
      {
        topic: "driver-assigned",
        numPartitions: 1,
        replicationFactor: 1,
      },
      {
        topic: "payment-success",
        numPartitions: 1,
        replicationFactor: 1,
      },
    ],
  });

  console.log("topic created");
  await admin.disconnect();
}

createtopic().catch(console.error);
