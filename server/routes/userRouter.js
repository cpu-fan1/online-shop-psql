const Router = require("express");
const router = new Router();
const {
  registration,
  login,
  checkAuth,
} = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/registration", registration);
router.post("/login", login);
router.get("/auth", authMiddleware, checkAuth);

module.exports = router;
