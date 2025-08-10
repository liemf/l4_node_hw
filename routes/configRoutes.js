const indexR = require("./index");
const usersR = require("./users");
const foodsR = require("./foods");
const playersR = require("./players");

// הגדרת כל הראוטים באפליקציה
exports.routesInit = (app) => {
  app.use("/",indexR);
  app.use("/users",usersR);
  app.use("/foods",foodsR);
  app.use("/players",playersR);

}


