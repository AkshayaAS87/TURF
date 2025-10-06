const express = require("express");
const svgCaptcha = require("svg-captcha");

const router = express.Router();

router.get("/", (req, res) => {
  const captcha = svgCaptcha.create({
    size: 5,
    noise: 3,
    color: false,
    background: "#ffffff",
  });
  req.session.captcha = captcha.text;
  res.type("svg");
  res.status(200).send(captcha.data);
});

router.post("/verify", (req, res) => {
  const { captchaInput } = req.body;
  if (
    req.session.captcha &&
    captchaInput &&
    captchaInput.toLowerCase() === req.session.captcha.toLowerCase()
  ) {
    return res.json({ success: true });
  }
  return res.json({ success: false });
});

module.exports = router;
