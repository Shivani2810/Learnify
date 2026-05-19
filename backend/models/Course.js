const mongoose= require("mongoose");

 const courseSchema = new mongoose.Schema({

    courseName:{
        type:String,
        required:true,
        trim:true,
    },
    courseDescription:{
        type:String,
        required:true,
        trim:true,
    },
    instructor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    whatYouWillLearn:{
        type:String,
        trim:true,
        required:true,
    },
    courseContent:[
        {
            type:mongoose.Schema.Types.ObjectID,
            ref:"Section",
        }
    ],
    ratingAndReviews:[
        {
        type:mongoose.Schema.Types.ObjectId,
        ref:"RatingsAndReviews",
        }
    ],
    price:{
        type:Number,
    },
    thumbnail:{
        type:String,
    },
    tag:{
        type:mongoose.Schema.Types.ObjectID,
        ref:"Tags",
    },
    studentEnrolled:[
        {
            type:mongoose.Schema.Types.ObjectID,
            ref:"User",
            required:true,
        }
    ]


 });
 module.exports= mongoose.model("Course",courseSchema);