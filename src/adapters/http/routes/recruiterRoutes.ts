import { FastifyInstance } from "fastify";

import { CreateRecruiterController } from "../controllers/Recruiter/CreateRecruiterController";
import { GetRecruitersController } from "../controllers/Recruiter/GetRecruiterController";
import { GetRecruiterByIdController } from "../controllers/Recruiter/GetRecruiterByIdController";
import { UpdateRecruiterController } from "../controllers/Recruiter/UpdateRecruiterController";
import { DeleteRecruiterController } from "../controllers/Recruiter/DeleteRecruiterController";

export async function recruiterRoutes(app: FastifyInstance) {
  app.post("/profile/recruiter", CreateRecruiterController);
  app.get("/profile/recruiter", GetRecruitersController);
  app.get("/profile/recruiter/:id", GetRecruiterByIdController);
  app.patch("/profile/recruiter/:id", UpdateRecruiterController);
  app.delete("/profile/recruiter/:id", DeleteRecruiterController);
}
