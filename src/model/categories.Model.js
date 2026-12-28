import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        name:{
            type:String ,
            required:true,
            unique : true,
            minlength:3,
            maxlength:20
        },
        description:{
            type:String ,
        },

    },
    {
     timestamps: true,
    },
);

const Category = mongoose.model("category" , categorySchema);
export default Category ;