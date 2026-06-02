import { FastifyInstance } from "fastify";
import { recruiterRoutes } from "./recruiterRoutes";
import { userRoutes } from "./userRoutes";

export async function routes(app: FastifyInstance) {
  app.register(userRoutes);
  app.register(recruiterRoutes);
}
