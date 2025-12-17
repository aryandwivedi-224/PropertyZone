const express = require("express");
const cors = require("cors");
const parseXML = require("./models/xmlParser");
const propertyRoutes = require("./routes/propertyRoutes");

const app = express();
app.use(cors());
app.use(express.json());

let properties = [];

// app.get("/api/properties", (req, res) => {
//   console.log("/api/properties API HIT");
//   res.json(propertiesData);
// });

parseXML().then((data) => {
  properties = data;
  console.log("Properties loaded from XML");
});

app.use(
  "/api/properties",
  (req, res, next) => {
    req.properties = properties;
    next();
  },
  propertyRoutes
);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
