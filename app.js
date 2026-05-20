const express= require ('express');
const dotenv= require ('dotenv');
const mongoose = require ('mongoose')
const multer = require('multer')

const { getHome, getCart, getCustomize, getDetails, getOrder,  getLogin, getSignup, postLogin, postSignup, getAdminHome, getAdminAddProduct, getAdminProducts, getAdminOrders, getAdminUsers, getAdminEditProduct, getAdminRestore, getUserProfile, PostaddProduct,  editedUpdate, deletedProduct, postAdminRestore, deleteCategory, insertCategory, blockuser, unblockuser, logout } = require('./controller/controller');



dotenv.config()

const app = express();

//mongoose
const dburl = process.env.DBURL
mongoose.connect(dburl)
.then(()=>{
    console.log("DATA BASE CONNECTED")
}).catch((error) => {
    console.log("DATA BASE CONNECTION ERROR",error)
})

//multer
const storage = multer.diskStorage({
    destination:function (req, file, cb){
        cb(null, 'public/image');
    },
    filename:function (req,file, cb){
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload =multer({storage});

//middle ware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/image',express.static('public/image'))
app.use(express.static("public"));

app.set('views','view')
app.set('view engine' ,'ejs')

//admin

app.get('/adminHome',getAdminHome);
app.get('/admin-add-product',getAdminAddProduct);
app.post('/PostAddProducts', upload.single("image"),PostaddProduct);
app.get('/admin-products',getAdminProducts);
app.get('/admin-orders', getAdminOrders);
app.get('/admin-users', getAdminUsers);

app.get('/logout',logout)

app.get('/blockuser' ,blockuser)

app.get('/unblockuser', unblockuser)


app.get('/editProduct', getAdminEditProduct);
app.post('/editedUpdate',upload.single("image"), editedUpdate);

// app.get('/admin-restore',getDelete)
app.get('/admin-restore', getAdminRestore);
app.get("/deleteProduct", deletedProduct);
app.get('/postAdminRestore', postAdminRestore);

app.post('/insertCategory', insertCategory);
app.get('/deleteCategory', deleteCategory);


//users

app.get('/', getHome)
app.get('/cart', getCart)
app.get('/customize', getCustomize)
app.get('/details', getDetails)
app.get('/order', getOrder)
app.get('/userprofile', getUserProfile)

app.get('/login', getLogin)
app.post('/Postlogin',postLogin)
app.get('/signup', getSignup)
app.post('/Postsignup',upload.single("image"),postSignup)



const PORT = process.env.PORT;

app.listen(PORT,console.log (`Server started on port ${PORT}`));