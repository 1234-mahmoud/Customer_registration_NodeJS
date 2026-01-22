const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const customerSchema= new Schema({
    firstName:String,
    lastName:String,
    email:String,
    phoneNumber:String,
    age:Number,
    country:String,
    gender:String
})

const CustomerData = mongoose.model("Customer_data",customerSchema);
module.exports = CustomerData;