const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
const User = require("./models/customerSchema");
app.set("view engine", "ejs");
app.use(express.static("public"));
var moment = require("moment");
var methodOverride = require("method-override");
app.use(methodOverride("_method"));

// GET Requst  --> //retriving data from database
app.get("/", (req, res) => {
  // result ==> array of objects
  console.log("--------------------------------------------");
  User.find()//--> return arr of objects so you shoud use loop func to able to show the data
    .then((result) => {
      res.render("index", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
});

app.get("/user/add.html", (req, res) => {
  res.render("user/add");
});

app.get("/edit/:id", (req, res) => {
  User.findById(req.params.id)//--> return only one object so you can access object props without any loop func
  .then((result) => {
    res.render("user/edit", { arr: result, moment: moment });
  })
  .catch((err) => {
    console.log(err);
  });

});

app.get("/view/:id", (req, res) => {
  // result ==> object
  User.findById(req.params.id)
    .then((result) => {
      res.render("user/view", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
});

// POST Requst --> //sending data / save date to database
app.post("/user/add.html", (req, res) => {
  const user = new User(req.body);
  user
    .save()
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
});

// DELETE Request --> //Delete data from database
app.delete("/edit/:id", (req, res) => {
  User.deleteOne({_id: req.params.id})
    .then((result) => {
      res.redirect("/");
      console.log(result)
    })
    .catch((err) => {
      console.log(err);
    });
});

mongoose
  .connect(
    "mongodb+srv://Mahmoud:123@cluster0.ncnppey.mongodb.net/?appName=Cluster0"
  )
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  })
  .catch((err) => {
    console.log(err);
  });