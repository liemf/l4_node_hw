const express = require("express");
const {PlayerModel, validPlayer} = require("../models/playerModel")
// מייצר משתנה ראוטר
const router = express.Router();

// הגדרת הכתובת ביחס להגדרת הראוט של הראוטר
router.get("/",async(req,res) => {
  // נבצע את השאילתא על המודל
  try{
    // SELECT * FROM players
    const data = await PlayerModel.find({})
    res.json(data)
  }
  catch(err){
    console.log(err)
    // סטטוס 502 - מייצג שגיאה מהשרת שלנו
    res.status(502).json({msg:"There problem, come back later",err})
  }
})

// הגדרת הכתובת ביחס להגדרת הראוט של הראוטר
router.get("/single/:id",async(req,res) => {
  // נבצע את השאילתא על המודל
  try{
    const id = req.params.id;
    // SELECT * FROM players WHERE _id = id
    // findOne -> יחזיר את המידע כאובייקט יחיד
    // {_id:id} -> הפילטור לחיפוש לפי האיי די
    const data = await PlayerModel.findOne({_id:id})
    res.json(data)
  }
  catch(err){
    console.log(err)
    // סטטוס 502 - מייצג שגיאה מהשרת שלנו
    res.status(502).json({msg:"There problem, come back later",err})
  }
})
// ?team=
router.get("/team",async(req,res) => {
  try{
    const teamQ = req.query.team;
    const data = await PlayerModel.find({team:teamQ});
    res.json(data);
  }
   catch(err){
    console.log(err)
    // סטטוס 502 - מייצג שגיאה מהשרת שלנו
    res.status(502).json({msg:"There problem, come back later",err})
  }
})

//search/?s=
router.get("/search",async(req,res) => {
  try{
    const queryS = req.query.s;
    // regExp -> ביטוי ריגולרי לחיפושי
    // i -> מבטל את בעיית הקייס סינסטיב אותיות גדולות קטנות
    const searchExp = new RegExp(queryS,"i")
    const data = await PlayerModel.find({name:searchExp});
    res.json(data)
  }
   catch(err){
    console.log(err)
    // סטטוס 502 - מייצג שגיאה מהשרת שלנו
    res.status(502).json({msg:"There problem, come back later",err})
  }
})

// ראוטר של הוספת רשומה חדשה
router.post("/",async(req,res) => {
  // בדיקת וולדזציה לבאדי
  const validBody = validPlayer(req.body)
  // אם יש טעות האובייקט יקבל מאפיין אירור
  if(validBody.error){
    return res.status(400).json(validBody.error.details)
  }
  // req.query , req.params, req.body
  try{
    // הכנה בזכרון ליצירת רשומה חדשה
    const newItem = new PlayerModel(req.body);
    // שמירת הרשומה
    await newItem.save();
    // נחזיר את האובייקט של הרשומה , שבנוסף
    // יחזיר את האיי די החדש של הרשומה ועוד מאפיין וי
    res.json(newItem)
  }
  catch(err){
    console.log(err)
    // סטטוס 502 - מייצג שגיאה מהשרת שלנו
    res.status(502).json({msg:"There problem, come back later",err})
  }
  // res.json({msg:"post",body:req.body})
})
// עריכה של רשומה
router.put("/:id",async(req,res) => {
  // בדיקת וולדזציה לבאדי
  const validBody = validPlayer(req.body)
  // אם יש טעות האובייקט יקבל מאפיין אירור
  if(validBody.error){
    return res.status(400).json(validBody.error.details)
  }
  try{
    const id = req.params.id
    const data = await PlayerModel.updateOne({_id:id},req.body);
    // modfiedCount:1 - אם הצליח לערוך נקבל
    res.json(data)
  }
  catch(err){
    console.log(err)
    // סטטוס 502 - מייצג שגיאה מהשרת שלנו
    res.status(502).json({msg:"There problem, come back later",err})
  }
})

// מחיקת רשומה לפי איי די
router.delete("/:id",async(req,res) => {
  try{
    const id = req.params.id
    const data = await PlayerModel.deleteOne({_id:id});
    // deletedCount:1 - אם הצליח למחוק נקבל
    res.json(data)
  }
  catch(err){
    console.log(err)
    // סטטוס 502 - מייצג שגיאה מהשרת שלנו
    res.status(502).json({msg:"There problem, come back later",err})
  }
})
// צרו ראוט שמקבל קווארי בשם
// ?team=
// ותחזירו לפי הקווארי את השחקנים שקשורים לאותה קבוצה
// http://localhost:3001/players/team?team=Bulls

// export default
module.exports = router;