import { Router } from "express";
import * as userController from "../controllers/userController";
import { upload, uploadAvatar } from "../controllers/avatarController";
import { authenticateToken } from "../middlewares/auth";

const router = Router();

// User CRUD
router.post("/", userController.createUser);
router.get("/", userController.getUsers);
router.get("/:id", userController.getUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

// Auth
router.post("/login", userController.login);

// Avatar upload (protected)
router.post(
  "/avatar",
  authenticateToken,
  upload.single("avatar"),
  uploadAvatar
);

export default router;
