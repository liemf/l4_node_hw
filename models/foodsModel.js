const mongoose =  require("mongoose");
const Joi = require("joi");

// נייצר סכמה כיצד בנוי הקולקשן מבחינת מאפיינים
const schema = new mongoose.Schema({
  name:String,
  cal:Number,
  price:Number,
  img_url:String
})

// נייצר ונייצא מודל שבנוי משם הקולקשן והסכמה
// על המודל נוכל לבצע שאלתות של מונגו
exports.FoodsModel = mongoose.model("foods",schema);

// וולדזציה לבאדי שכל המאפיינים ששלחנו
// בפוסטמן ומצד לקוח תקינים
exports.validPlayer = (_reqBody) => {
  const joiSchema = Joi.object({
    // min - כמו מנימלית של תווים בסטרינג, במספר המנימום של המספר
    name:Joi.string().min(2).max(100).required(),
    cal:Joi.number().min(1).max(2050).required(),
    price:Joi.number().min(1).max(2050).required(),
    img_url:Joi.string().min(2).max(1000).required(),
  })
  return joiSchema.validate(_reqBody);
}