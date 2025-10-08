// // exports.handler = async (event) => {
// //     // TODO implement
// //     const response = {
// //         statusCode: 200,
// //         body: JSON.stringify('Hello from Lambda!'),
// //     };
// //     return response;
// // };


// const { MongoClient } = require("mongodb");

// const uri = "mongodb+srv://t5-db:J7RcZS5OJXcbffXA@cluster0.zrvxcph.mongodb.net/";
// let cachedClient = null;
// let cachedDb = null;

// async function connectToDatabase() {
//   if (cachedDb) return { client: cachedClient, db: cachedDb };
//   const client = new MongoClient(uri);
//   await client.connect();
//   const db = client.db("booking");
//   cachedClient = client;
//   cachedDb = db;
//   return { client, db };
// }

// exports.handler = async (event) => {
//   try {
//     const { db } = await connectToDatabase();

//     const queryParams = event.queryStringParameters || {};
//     const location = queryParams.location;
//     const startDate = queryParams.startDate ? new Date(queryParams.startDate) : null;
//     const endDate = queryParams.endDate ? new Date(queryParams.endDate) : null;

//     if (!startDate || !endDate || !location) {
//       return {
//         statusCode: 400,
//         body: JSON.stringify({ message: "Missing required filters: location, startDate, endDate" }),
//       };
//     }

//     const currentPeriodQuery = {
//       "pickUpDate": { $lte: endDate },
//       "dropOffDate": { $gte: startDate },
//       "pickUpLocation.locationName": location
//     };

//     const previousStart = new Date(startDate);
//     const previousEnd = new Date(endDate);
//     previousStart.setDate(previousStart.getDate() - (endDate - startDate) / (1000 * 60 * 60 * 24));
//     previousEnd.setDate(previousEnd.getDate() - (endDate - startDate) / (1000 * 60 * 60 * 24));

//     const previousPeriodQuery = {
//       "pickUpDate": { $lte: previousEnd },
//       "dropOffDate": { $gte: previousStart },
//       "pickUpLocation.locationName": location
//     };

//     const bookingsCollection = db.collection("bookings");

//     const currentData = await bookingsCollection.find(currentPeriodQuery).toArray();
//     const previousData = await bookingsCollection.find(previousPeriodQuery).toArray();

//     const groupData = (data) => {
//       const map = {};
//       data.forEach((booking) => {
//         const carId = booking.car._id;
//         const key = carId;

//         if (!map[key]) {
//           map[key] = {
//             carModel: booking.car.model,
//             carID: carId,
//             daysRented: 0,
//             reservations: 0,
//             feedbacks: [],
//             revenue: 0,
//           };
//         }

//         const days =
//           (new Date(booking.dropOffDate) - new Date(booking.pickUpDate)) /
//           (1000 * 60 * 60 * 24);

//         map[key].daysRented += days;
//         map[key].reservations += 1;
//         map[key].feedbacks.push(booking.car.serviceRating || 0);
//         map[key].revenue += days * (booking.car.pricePerDay || 0);
//       });

//       return map;
//     };

//     const currentGrouped = groupData(currentData);
//     const previousGrouped = groupData(previousData);

//     const finalReport = Object.values(currentGrouped).map((curr) => {
//       const prev = previousGrouped[curr.carID] || {
//         reservations: 0,
//         feedbacks: [],
//         revenue: 0,
//       };

//       const avgFeedback =
//         curr.feedbacks.length > 0
//           ? (curr.feedbacks.reduce((a, b) => a + b, 0) / curr.feedbacks.length).toFixed(2)
//           : 0;

//       const minFeedback =
//         curr.feedbacks.length > 0 ? Math.min(...curr.feedbacks) : 0;

//       const prevAvgFeedback =
//         prev.feedbacks.length > 0
//           ? prev.feedbacks.reduce((a, b) => a + b, 0) / prev.feedbacks.length
//           : 0;

//       const feedbackDelta = prevAvgFeedback
//         ? (((avgFeedback - prevAvgFeedback) / prevAvgFeedback) * 100).toFixed(2)
//         : "N/A";

//       const revenueDelta = prev.revenue
//         ? (((curr.revenue - prev.revenue) / prev.revenue) * 100).toFixed(2)
//         : "N/A";

//       return {
//         periodStart: startDate.toISOString().split("T")[0],
//         periodEnd: endDate.toISOString().split("T")[0],
//         location,
//         carModel: curr.carModel,
//         carID: curr.carID,
//         daysRented: curr.daysRented,
//         reservations: curr.reservations,
//         averageFeedback: avgFeedback,
//         minimumFeedback: minFeedback,
//         deltaFeedbackPercent: feedbackDelta,
//         revenue: curr.revenue.toFixed(2),
//         deltaRevenuePercent: revenueDelta,
//       };
//     });

//     return {
//       statusCode: 200,
//       headers: {
//         "Access-Control-Allow-Origin": "*",
//         "Access-Control-Allow-Headers": "Content-Type",
//         "Access-Control-Allow-Methods": "OPTIONS,GET,POST"
//       },
//       body: JSON.stringify(finalReport),
//     };
//   } catch (err) {
//     console.error("Lambda error:", err);
//     return {
//       statusCode: 500,
//       body: JSON.stringify({ error: "Server error", message: err.message }),
//     };
//   }
// };

const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://t5-db:J7RcZS5OJXcbffXA@cluster0.zrvxcph.mongodb.net/";
let cachedClient = null;
let cachedDb = null;

async function connectToDatabase() {
  if (cachedDb) return { client: cachedClient, db: cachedDb };
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db("booking");
  cachedClient = client;
  cachedDb = db;
  return { client, db };
}

exports.handler = async (event) => {
  try {
    const { db } = await connectToDatabase();

    const queryParams = event.queryStringParameters || {};
    const location = queryParams.location;
    const startDate = queryParams.startDate ? new Date(queryParams.startDate) : null;
    const endDate = queryParams.endDate ? new Date(queryParams.endDate) : null;

    if (!location || !startDate || !endDate) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Missing location, startDate, or endDate" }),
      };
    }

    const bookingsCollection = db.collection("bookings");

    const currentQuery = {
      "pickUpLocation.locationName": location,
      "pickUpDate": { $lte: endDate },
      "dropOffDate": { $gte: startDate },
    };

    const periodLengthDays = (endDate - startDate) / (1000 * 3600 * 24);
    const prevStart = new Date(startDate);
    const prevEnd = new Date(endDate);
    prevStart.setDate(startDate.getDate() - periodLengthDays);
    prevEnd.setDate(endDate.getDate() - periodLengthDays);

    const prevQuery = {
      "pickUpLocation.locationName": location,
      "pickUpDate": { $lte: prevEnd },
      "dropOffDate": { $gte: prevStart },
    };

    const [currentData, previousData] = await Promise.all([
      bookingsCollection.find(currentQuery).toArray(),
      bookingsCollection.find(prevQuery).toArray(),
    ]);

    const groupData = (data) => {
      const result = {};
      data.forEach((booking) => {
        const carID = booking.car._id;
        if (!result[carID]) {
          result[carID] = {
            carID,
            carModel: booking.car.model,
            reservations: 0,
            daysRented: 0,
            feedbacks: [],
            revenue: 0,
          };
        }
        const days = (new Date(booking.dropOffDate) - new Date(booking.pickUpDate)) / (1000 * 3600 * 24);
        result[carID].reservations += 1;
        result[carID].daysRented += days;
        result[carID].revenue += days * (booking.car.pricePerDay || 0);
        result[carID].feedbacks.push(booking.car.serviceRating || 0);
      });
      return result;
    };

    const currentGrouped = groupData(currentData);
    const previousGrouped = groupData(previousData);

    const report = Object.values(currentGrouped).map((curr) => {
      const prev = previousGrouped[curr.carID] || {
        reservations: 0,
        feedbacks: [],
        revenue: 0,
      };

      const avgFeedback = curr.feedbacks.length
        ? (curr.feedbacks.reduce((a, b) => a + b, 0) / curr.feedbacks.length)
        : 0;

      const minFeedback = curr.feedbacks.length
        ? Math.min(...curr.feedbacks)
        : 0;

      const prevAvg = prev.feedbacks.length
        ? prev.feedbacks.reduce((a, b) => a + b, 0) / prev.feedbacks.length
        : 0;

      const deltaFeedback = prevAvg
        ? (((avgFeedback - prevAvg) / prevAvg) * 100).toFixed(2)
        : "N/A";

      const deltaRevenue = prev.revenue
        ? (((curr.revenue - prev.revenue) / prev.revenue) * 100).toFixed(2)
        : "N/A";

      return {
        periodStart: startDate.toISOString().split("T")[0],
        periodEnd: endDate.toISOString().split("T")[0],
        location,
        carModel: curr.carModel,
        carID: curr.carID,
        daysRented: Math.round(curr.daysRented),
        reservations: curr.reservations,
        averageFeedback: avgFeedback.toFixed(2),
        minimumFeedback: minFeedback.toFixed(2),
        deltaFeedbackPercent: deltaFeedback,
        revenue: curr.revenue.toFixed(2),
        deltaRevenuePercent: deltaRevenue,
      };
    });

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "OPTIONS,GET,POST"
      },
      body: JSON.stringify(report),
    };
  } catch (err) {
    console.error("Lambda error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Server error", message: err.message }),
    };
  }
};

