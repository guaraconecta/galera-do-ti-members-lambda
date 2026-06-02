import Fastify from "fastify";

import { routes } from "./adapters/http/routes";

export const app = Fastify({
  logger: true,
});

app.register(routes, {
  prefix: "/dev",
});
