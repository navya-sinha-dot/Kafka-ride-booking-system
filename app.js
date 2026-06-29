const express = require("express");
const { v4: uuid } = require("uuid");
const { connectProducer, publishRide } = require("./producers/booking-service");

const app = express();

app.use(express.json());

connectProducer();

app.post("/bookride", async (req, res) => {
  const { user, pickup, destination } = req.body;

  const ride = {
    rideId: uuid(),
    user,
    pickup,
    destination,
    status: "REQUESTED",
  };

  await publishRide(ride);

  res.json({
    message: "Ride Requested Successfully",
    ride,
  });
});

app.listen(3000, () => {
  console.log("🚖 Ride Booking Service running on port 3000");
});
