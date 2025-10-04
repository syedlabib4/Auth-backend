const router = require("express").Router();
const ensureAuthenticated = require("../Middlewares/Auth");

router.get("/", ensureAuthenticated, (req, res) => {
  console.log("log in user details:", req.user);
  res.status(200).json([
    {
      name: "mobile",
      price: 20000,
    },
    {
      name: "tablet",
      price: 10000,
    },
  ]);
});

module.exports = router;
