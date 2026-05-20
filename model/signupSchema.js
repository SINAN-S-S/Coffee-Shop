import mongoose from "mongoose";

const signupSchemaa = new mongoose.Schema({
    FirstName: {
        type: String, required: true
    },
    LastName: {
        type: String, required: true
    },
    EmailAddress: {
        type: String, required: true
    },
    Password: {
        type: String, required: true
    },
    role:{
        type: String, required : true , default: 'user'
     },
    isblock:{
        type: String, default: false
    }

})

export const signupmodels=mongoose.model('CoffeeShopSignin',signupSchemaa)