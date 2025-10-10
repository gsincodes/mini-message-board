const { Router } = require('express');
const db = require("../db/queries");

const indexRouter = Router();

indexRouter.get("/", async (req, res) => {
  const messages = await db.getAllMessages();
  const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
  console.log(messages);
  res.render("template", {messages: messages, fullUrl: fullUrl});
})

indexRouter.get("/new", (req, res) => {
  res.render("form");
})

indexRouter.post("/new", async (req, res) => {
  //messages.push({text: req.body.messageText, user: req.body.authorText, added: new Date() });
  const { user, message } = req.body;
  console.log(user);
  console.log(message);
  await db.insertMessage(message, user);
  res.redirect("/");
})
module.exports = indexRouter;