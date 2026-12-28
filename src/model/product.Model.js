import mongoose from "mongoose";

const productsSchema = new mongoose.Schema(
    {
        name:{
            type:String ,
            required:true,
            minlength:3
        },
        description:{
            type:String ,
        },
        price:{
            type: Number,
            min:1,
            default:1,

        },
        price:{
            type: Number,
            min:0,
            default:0,

        },
        cat:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"category",
            required:true
        }

    },
    {
     timestamps: true,
    },
);

const Category = mongoose.model("products" , productsSchema);
export default Category ;