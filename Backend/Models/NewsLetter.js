const mongoose = require("mongoose");
const NewsLetterModel = new mongoose.Schema({
  email: {
    type:String,
    required: true,
  },
});
module.exports = mongoose.model("NewsLetter", NewsLetterModel);
