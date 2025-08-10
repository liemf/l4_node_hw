const express = require("express");
// const axios = require("axios");
// מייצר משתנה ראוטר
const router = express.Router();
const { FoodsModel } = require("../models/foodsModel");

// הגדרת הכתובת ביחס להגדרת הראוט של הראוטר
router.get("/",async(req,res) => {
  try{
    // const url = "http://fs1.co.il/bus/foods.php";
    // const resp = await axios.get(url);
    const data = await FoodsModel.find({});
    res.json(data);
  }
  catch(err){
    // אם יש תקלה יציג את ההודעה הבאה ולא יפיל את השרת
    console.log(err);
    res.json({err:"there problem , come back later"})
  }
  // res.json({msg:"foods work"})
})

// :index -> מייצג משתנה דינמני ביו אר אל
// router.get("/single/:index",async(req,res) => {
//   try{
//     const index = req.params.index
//     const url = "http://fs1.co.il/bus/foods.php";
//     const resp = await axios.get(url);
//     res.json(resp.data[index]);
//   }
//   catch(err){
//     // אם יש תקלה יציג את ההודעה הבאה ולא יפיל את השרת
//     console.log(err);
//     res.json({err:"there problem , come back later"})
//   }
//   // res.json({msg:"foods work"})
// })

// /search?s=
// router.get("/search",async(req,res) => {
//   try{
//     const searchQ = req.query.s.toLowerCase()
//     const url = "http://fs1.co.il/bus/foods.php";
//     const resp = await axios.get(url);
//     // מחזיר רק מוצרים שמכילים בשם שלהם את הביטוי מהקווארי
//     const filter_ar = resp.data.filter(item => {
//       return item.name.toLowerCase().includes(searchQ)
//     })
//     res.json(filter_ar);
//   }
//   catch(err){
//     // אם יש תקלה יציג את ההודעה הבאה ולא יפיל את השרת
//     console.log(err);
//     res.json({err:"there problem , come back later"})
//   }
//   // res.json({msg:"foods work"})
// })

router.get("/single/:id",async(req,res) => {
  try{
    const id = req.params.id
    const food = await FoodsModel.findById(id);
    if (!food) {
      return res.status(404).json({ msg: "Food with this ID was not found" });
    }
    res.json(food);
  }
  catch(err){
    // אם יש תקלה יציג את ההודעה הבאה ולא יפיל את השרת
    console.log(err);
    res.json({err:"there's a problem , come back later"})
  }
})

router.get("/price",async(req,res) => {
  try{
    const priceQ = req.query.price;
    const data = await FoodsModel.find({price:priceQ});
    res.json(data);
  }
   catch(err){
    console.log(err)
    // סטטוס 502 - מייצג שגיאה מהשרת שלנו
    res.status(502).json({msg:"There problem, come back later",err})
  }
})

// export default
module.exports = router;