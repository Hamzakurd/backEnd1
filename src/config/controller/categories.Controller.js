import Category from "../../model/categories.Model.js";
import Categories from "../../model/categories.Model.js"
export const getAllCategories = async(req,res)=>{
    try{
        const categories = await Categories.find()
        console.log(categories)
        return res.status(200).json({message: "Categories gets successfully", categories})


    }
     catch(error){
        console.log(error);
        return res.status(500).json({message: "internal server error"})

    }

};
export const createCategory = async(req,res)=>{
    try{
        
        const{name ,description} = req.body;
        name.trim();

        if (!name.trim()){
            return res
            .status(400)
            .json({message: "you should enter a name"});

        }
        if(name.length <3){
            return res.status(400).json({message:"category name must be more than 3 character"});

        }
        if(name.length >=20){
            return res.status(400).json({message:"category name must be less than 20 charcters"});
        }
        const isExist = await Category.findOne({name})
        if(isExist){
            return res.status(409).json({message:"this category name is already exist"});

        }
        const category = await Category.create({name, description});
        if(!category){
            return res.status(400).json({message:"something went wrong! please try again later"});

        }
        console.log(category);
        return res.status(201).json({message:"category created successfuly", category});


    }catch(error){
         console.log(error);
         return res.status(500).json({message:"internal server error"})

    }

};
export const getCategoryByName = async(req,res)=>{
    try{
        const {name} = req.body;
        if(!name){
            return res.status(400).json({message: "please enter your name"});
        }
        const category = await Category.findOne({name})
        if(!category){
            return res.status(404).json({message:"item with this name is not found"});

        }
        return res.status(200).json({message:"found", category});

    }catch(error){
        console.log(error)
        return res.status(500).json({message:"internal server error"});

    }
};
export const getCategoryById = async (req,res)=>{
    try{
        const {id} =req.params
        if(!id){
            return res.status(400).json({message: "item not found"})

        }
        const category = await Category.findById(id)
        if(!category){
            return res.status(404).json({message:"item not found"})

        }
        return res.status(200).json({message:"found", category})
    }catch(error){
        console.log(error)
        return res.status(500).json({message:"internal server error"})
    }
};
export const updateCategory = async(req,res)=>{
    try{
        const {name, description} = req.body;
        const{id}= req.params
        if (!id){
            return res.status(400).json({message:"item not selected"});
        }
        const isExist = await Category.findOne({name, _id: {$ne:id}})
        if(isExist){
            return res.status(409).json({message:"this category name is already exist"});

        }
        const category = await Category.findByIdAndUpdate(
            id,
            {name, description},
            {
                new: true,
                runValidators: true,
                timstamps: true,
            }
        )
        if(!category){
            return res.status(404).json({message:"something went wrong when updated"});

        }
        return res.status(200).json({message:"updated successfully", category});
        

    }catch(error){
        console.log(error)
        return res.status(500).json({message:"internal server error"});

    }
};
export const deleteCategory = async(req,res)=>{
    try{
        const {id} =req.params
        if(!id){
            return res.status(400).json({message: "no item selected"})

        }
        const category = await Category.findByIdAndDelete(id)
        if(!category){
            return res.status(404).json({message:"item not found"})

        }
        return res.status(200).json({message:"deleted"})
    }catch(error){
        console.log(error)
        return res.status(500).json({message:"internal server error"})
    }

}