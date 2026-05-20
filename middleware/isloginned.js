import { LocalStorage } from "node-localstorage"
var localStorage = new LocalStorage("./scratch");

export function isLoginned(req,res,next){
    const userTocken=localStorage.getItem('User');
    console.log(userTocken,'middlewaree')
    if(userTocken){
        next()
    }
    else{
        res.redirect('/login')
    }
}