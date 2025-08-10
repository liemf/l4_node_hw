const mongoose =  require("mongoose");
const Joi = require("joi");

// נייצר סכמה כיצד בנוי הקולקשן מבחינת מאפיינים
const schema = new mongoose.Schema({
  name:String,
  team:String,
  birth_year:Number
})

// נייצר ונייצא מודל שבנוי משם הקולקשן והסכמה
// על המודל נוכל לבצע שאלתות של מונגו
exports.PlayerModel = mongoose.model("players",schema);

// וולדזציה לבאדי שכל המאפיינים ששלחנו
// בפוסטמן ומצד לקוח תקינים
exports.validPlayer = (_reqBody) => {
  const joiSchema = Joi.object({
    // min - כמו מנימלית של תווים בסטרינג, במספר המנימום של המספר
    name:Joi.string().min(2).max(100).required(),
    team:Joi.string().min(2).max(100).required(),
    birth_year:Joi.number().min(1900).max(2050).required(),
  })
  return joiSchema.validate(_reqBody);
}