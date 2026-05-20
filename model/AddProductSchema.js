import mongoose from "mongoose";

const addProduct =new mongoose.Schema(
    {
      productId:{ type:String, required:true },

    Productname: { type: String, required: true},

    category: { type: String, required: true },

    price: { type: Number, required: true },

    stock: { type: Number, required: true },

    // Example: "Active" / "Inactive"
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },

    // Store filename from multer (ex: req.file.filename)
    image: { type: String, required:true },

    description: { type: String, default: "", trim: true },
    
    isshow:{type:Boolean,default:false},
    
    delete: { type: Boolean, default: false },

     deletedAt: { type: Date, default: null },
     
  deleteReason: { type: String, default: "" }

  },
  { timestamps: true },
)

export const addProductModel = mongoose.model('ProductAdd',addProduct) 


