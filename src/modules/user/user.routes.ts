import { Router } from "express";
import { userControllers } from "./user.controller";
import auth from "../../middleware/auth";

const router = Router();
// users post api
// router.post("/",auth("admin"), userControllers.createUser);
// users get api
router.get("/", auth("admin"), userControllers.getUsers);
// // single user get api
// router.get("/:id", userControllers.getSingleUser);
// put user api
router.put("/:userId", auth("admin"), userControllers.updateUser);
// delete user api
router.delete("/:userId", auth("admin"), userControllers.deleteUser);
export const userRoute = router;
