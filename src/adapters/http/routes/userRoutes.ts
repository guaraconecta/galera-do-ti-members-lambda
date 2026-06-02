import { FastifyInstance } from "fastify";

import { CreateUserController } from "../controllers/Users/CreateUserController";
import { GetUsersController } from "../controllers/Users/GetUserController";
import { GetUserByIdController } from "../controllers/Users/GetUserByIdController";
import { UpdateUserController } from "../controllers/Users/UpdateUserController";
import { DeleteUserController } from "../controllers/Users/DeleteUserController";

export async function userRoutes(app: FastifyInstance) {
  app.post("/profile/member", CreateUserController);
  app.get("/profile/member", GetUsersController);
  app.get("/profile/member/:id", GetUserByIdController);
  app.patch("/profile/member/:id", UpdateUserController);
  app.delete("/profile/member/:id", DeleteUserController);
}
