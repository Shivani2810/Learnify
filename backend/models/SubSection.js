const mongoose= require("mongoose");
const subsectionSchema= new mongoose.Schema({

    title:{
        type:String,
    },

    timeDuration:{
        type:String,  
    },

    description:{
        type:String,
        required:true,
        trim:true,
    },

    videoUrl:{
        type:String,
        required:true
    }

});

module.exports=mongoose.model("SubSection",subsectionSchema);