import { addProductModel } from "../model/AddProductSchema.js";
import { addCategoryModel } from "../model/EditCategory.js";
import { signupmodels } from "../model/signupSchema.js";
import bcrpt from "bcrypt";
import { LocalStorage } from "node-localstorage"
var localStorage = new LocalStorage("./scratch");

//get login

export const getLogin = async (req, res) => {
    try{
    const userId = localStorage.getItem("User");

    if (userId) {
        return res.redirect('/userprofile');

    }

    return res.render("login");
} catch (error) {
    console.log(error);
}
};

//post login

export const postLogin = async (req, res) => {
  try {
    const { loginEmail, loginPassword } = req.body;
    console.log(req.body);

    const user = await signupmodels.findOne({ EmailAddress: loginEmail });

    if (!user) {
      return res.send("USER NOT EXIST");
    }

    const ismatch = await bcrpt.compare(loginPassword, user.Password);

    if (!ismatch) {
      return res.send("INCORRECT PASSWORD");
    }

    if (user.isblock === true) {
      return res.send("You Are Restricted");
    }

    localStorage.setItem("User", user._id.toString());

    if (user.role === "admin") {
      return res.redirect("/adminHome");
    } else {
      return res.redirect("/");
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Login Error");
  }
};

//get signup

export const getSignup = (req, res) => {
    res.render('signup')
};


//post signup

export const postSignup = async (req, res) => {
  try {
    const { FirstName, LastName, EmailAddress, Password, cPassword } = req.body;
    console.log(req.body);

    const imagefile = req.file ? req.file.filename : "";

    if (!FirstName || !LastName || !EmailAddress || !Password || !cPassword) {
      return res.send("All Fields Are Required");
    }

    const duplicateUser = await signupmodels.findOne({ EmailAddress });
    if (duplicateUser) {
      return res.send("User Already Exists");
    }

    if (Password !== cPassword) {
      return res.send("Password Does Not Match");
    }

    const hash = await bcrpt.hash(Password, 10);

    const user = await signupmodels.create({
      FirstName,
      LastName,
      EmailAddress,
      Password: hash,
      image: imagefile
    });

    localStorage.setItem("User", user._id.toString());

    if (user.role === "admin") {
      return res.redirect("/adminHome");
    } else {
      return res.redirect("/");
    }
  } catch (error) {
    console.log(error);
    res.send("Signup Error");
  }
};



// user see

export const getHome = (req, res) => {
    res.render('Home')
};

export const getCart = (req, res) => {
    res.render('cart')
};

export const getCustomize = (req, res) => {
    res.render('customize')
};

export const getDetails = (req, res) => {
    res.render('details')
};

export const getOrder = (req, res) => {
    res.render('order')
};


export const getUserProfile = async (req, res) => {
  try {
    const savedUser = localStorage.getItem("User");

    if (!savedUser) {
      return res.redirect("/login");
    }

    const user = await signupmodels.findById(savedUser);

    if (!user) {
      localStorage.removeItem("User");
      return res.redirect("/login");
    }

    res.render("userprofile", { user });
  } catch (error) {
    console.log("getUserProfile Error:", error);
    res.status(500).send("Server Error");
  }
};
export const logout = (req, res) => {
    localStorage.removeItem("User");
    res.redirect("/");
};


// user see



// admin see

export const getAdminHome = (req, res) => {
    res.render('adminHome')
};

export const getAdminAddProduct = async (req, res) => {
  try {
    const categoryData = await addCategoryModel.find();

    res.render("admin-add-product", {
      imagefile: "",
      categoryData,
      editProduct: null
    });
  } catch (error) {
    console.log("getAdminAddProduct Error:", error);
    res.status(500).send("Server Error");
  }
};


export const PostaddProduct = async (req, res) => {
  try {
    const { productId, Productname, category, price, stock, status, description } = req.body;
    const imagefile = req.file ? req.file.filename : "";

    await addProductModel.create({
      productId,
      Productname,
      category,
      price,
      stock,
      status,
      image: imagefile,
      description
    });

    res.redirect("/admin-products");
  } catch (error) {
    console.log("PostaddProduct Error:", error);
    res.status(500).send("Server Error");
  }
};

export const getAdminProducts = async (req, res) => {
    try {
        const ProductDetails = await addProductModel.find({ delete: false });
        return res.render("admin-products", { ProductDetails });
    } catch (error) {
        console.log("Error Fetching Products", error);
        return res.status(500).send("Error Products");
    }
};  


export const getAdminOrders = (req, res) => {
    res.render('admin-orders')
};

//user

export const getAdminUsers = async (req, res) => {
  try {
    const users = await signupmodels.find({ role: 'user' });
    res.render('admin-users', { users, type: "users" });
  } catch (error) {
    console.log("getAdminUsers Error:", error);
    res.status(500).send("Server Error");
  }
};

export const getDelete = async (req, res) => {
    const DeleteProduct = await addProductModel.find({delete:true})
    res.render('admin-restore', {DeleteProduct:DeleteProduct})
};

export const deletedProduct = async (req, res) => {
    try{
        const { productId } = req.query;
        console.log(productId);
         if (!productId) return res.send("productId is required");

         await addProductModel.updateOne(
            { _id: productId},
            { $set: {delete: true,
deletedAt: new Date(),
          deleteReason: "Deleted by admin"

            }}
         );
         return res.redirect('/admin-restore');
    } catch (error){
        console.log("delete error:", error);
    return res.send("Server Error");
    }
};

export const getAdminEditProduct = async (req, res) => {
  try {
    const { productId } = req.query;

    const editProduct = await addProductModel.findOne({ _id: productId });
    const categoryData = await addCategoryModel.find();

    res.render("admineditproduct", {
      editProduct,
      categoryData
    });
  } catch (error) {
    console.log("Error Editing", error);
  }
};

export const editedUpdate = async (req, res) => {
  try {
  

    const { Productname, category, price, stock, status, description } = req.body;
    const { productId } = req.query;

    const UpdateInsert = await addProductModel.findOne({ _id: productId });

    if (!UpdateInsert) {
      return res.send("Product not found");
    }

    let presentImage = UpdateInsert.image;

    if (req.file) {
      presentImage = req.file.filename;
    }

    await addProductModel.updateOne(
      { _id: productId },
      {
        $set: {
          Productname,
          category,
          price,
          stock,
          status,
          description,
          image: presentImage
        }
      }
    );

    res.redirect("/admin-products");
  } catch (error) {
    console.log("Error Editing", error);
    res.send("Server Error");
  }
};


export const getAdminRestore = async (req, res) => {
  try {

    const restoreProduct = await addProductModel.find({ delete: true });

    res.render("admin-restore", { restoreProduct });

  } catch (error) {
    console.log("restorePage Error:", error);
    res.send("Server Error");
  }
};


export const postAdminRestore = async (req, res) =>{
    try{
        const { productId } =req.query;
        if (!productId) {
            return res.send('ProductId Is Required');
        }
        await addProductModel.findByIdAndUpdate( productId,  {delete: false,deletedAt: null, deleteReason: "",status: "Active" } );
        
        return res.redirect('/admin-restore');
    } catch (error) {
        console.log('Restore Product Error:',error);
        return res.send('Server Error');
    }
};


//add Category

export const insertCategory = async (req, res) => {
  try {
    const { name, discription } = req.body;
    const { productId } = req.query;

    if (!name || !discription) {
      return res.send("Category name and description are required");
    }

    await addCategoryModel.create({
      name,
      discription
    });

    res.redirect("/editProduct?productId=" + productId);
  } catch (error) {
    console.log("insertCategory Error:", error);
    res.status(500).send("Server Error");
  }
};
export const deleteCategory = async (req, res) => {
  try {
    const { categoryid, productId } = req.query;

    if (!categoryid) {
      return res.send("Category ID is required");
    }

    await addCategoryModel.deleteOne({ _id: categoryid });

    res.redirect("/editProduct?productId=" + productId);
  } catch (error) {
    console.log("deleteCategory Error:", error);
    res.status(500).send("Server Error");
  }
};


// block user

export const blockuser = async (req, res) =>{
    const blockid = req.query.id
    console.log(blockid)

    await signupmodels.updateOne(
        {_id:blockid},
        {$set:{isblock:true}}
    )

    res.redirect('/admin-users')

}

export const unblockuser = async (req, res) =>{
    const unblockid =req.query.id
    console.log(unblockid)

    await signupmodels.updateOne(
        {_id:unblockid},
        {$set: {isblock:false}}
    )
    res.redirect('/admin-users')
 
}





//admin