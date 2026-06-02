import awsLambdaFastify from "@fastify/aws-lambda";
import { app } from "./index";

const proxy = awsLambdaFastify(app);

export const handler = async (event: any, context: any) => {
  console.log(JSON.stringify(event, null, 2));
  await app.ready();
  console.log(app.printRoutes());
  return proxy(event, context);
};
