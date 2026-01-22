const express = require("express");
const mongoose = require("mongoose");
const CustomerData = require("./models/customerSchema");
var moment = require("moment");
const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/user/add.html", (req, res) => {
  res.render("user/add");
});

app.get("/user/view.html", (req, res) => {
  res.render("user/view");
});

app.get("/user/edit.html", (req, res) => {
  res.render("user/edit");
});

mongoose
  .connect(
    "mongodb+srv://Mahmoud:123@cluster0.ncnppey.mongodb.net/?appName=Cluster0",
  )
  .then(() => {
    app.listen(port, () => {
      console.log(`Listining to port ${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

//retriving data from database
app.get("/", (req, res) => {
  CustomerData.find() //--> return arr of objects so you shoud use loop func to able to show the data
    .then((result) => {
      res.render("index", { arr: result, moment: moment });
      // console.log(result);
    })
    .catch((err) => {
      console.log(`error ocured when data retrived ${err}`);
    });
});

app.get("/user/add.html", (req, res) => {
  res.render("user/add");
});

app.get("/user/edit.html", (req, res) => {
  res.render("user/edit");
});

//for viewing each user data
app.get("/user/:id", (req, res) => {
  CustomerData.findById(req.params.id) //--> return only one object so you can access object props without any loop func
    .then((result) => {
      res.render("user/view", { arr: result,moment:moment });
      // console.log(result);
    })
    .catch((err) => {
      console.log(`error ocured when data retrived ${err}`);
    });
});

//sending data / save date to database
app.post("/user/add.html", (req, res) => {
  const customerReqistered = new CustomerData(req.body);
  console.log(req.body);
  customerReqistered
    .save()
    .then(() => res.redirect("/"))
    .catch((err) => console.log(`connection error ${err}`));
});
