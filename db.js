const  mongoose = require("mongoose");
console.log("connected to mongo")
mongoose.connect("mongodb+srv://udaykrdixit18_db_user:uday123456@cluster0.ppcmnnk.mongodb.net/coursera-app");
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;


const userSchema = new Schema({
    email: {type: String, unique: true },
    password: String,
    firstName: String,
    lastName: String,
});

const adminSchema = new Schema({
    email: {type: String, unique: true },
    password: String,
    firstName: String,
    lastName: String,

})

const courseSchema = new Schema({
    title: String,
    description: String,
    price: Number,
    imageUrl: String,
    creatorId: ObjectId

})

const purchaseSchema = new Schema({
    userId: ObjectId,
    courseId: ObjectId

})


const userModle = mongoose.model("user",userSchema);
const adminModle = mongoose.model("admin",adminSchema);
const courseModle = mongoose.model("course",courseSchema);
const purchaseModle = mongoose.model("purchase",purchaseSchema);


module.exports = ({
    userModle,
    adminModle,
    courseModle,
    purchaseModle

})
