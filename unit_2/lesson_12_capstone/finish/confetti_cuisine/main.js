"use strict";
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
const app = express();
import homeController from './controllers/homeController.js';
import errorController from './controllers/errorController.js';
import layouts from 'express-ejs-layouts';
//const express = require("express"),
  //app = express(),
  //homeController = require("./controllers/homeController"),
  //errorController = require("./controllers/errorController"),
  //layouts = require("express-ejs-layouts");

app.set("view engine", "ejs");
//app.set("port", process.env.PORT || 3000);
const PORT = process.env.PORT || 4000;
app.use(
  express.urlencoded({
    extended: false
  })
);
app.use(express.json());
app.use(layouts);
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/courses", homeController.showCourses);
app.get("/contact", homeController.showSignUp);
app.post("/contact", homeController.postedSignUpForm);

app.use(errorController.pageNotFoundError);
app.use(errorController.internalServerError);

//app.listen(app.get("port"), () => {
//  console.log(`Server running at http://localhost:${app.get("port")}`);
//});
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
