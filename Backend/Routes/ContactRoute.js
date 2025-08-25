const express = require("express");
const app = express();
const router = express.Router();
const ContactController = require("../Controllers/ContactController");
router.post("/NewsLetter", ContactController.NewsLetter);
module.exports = router;
