import { Router, type IRouter } from "express";
import healthRouter from "./health";
import servicesRouter from "./services";
import projectsRouter from "./projects";
import enquiriesRouter from "./enquiries";

const router: IRouter = Router();

router.use(healthRouter);
router.use(servicesRouter);
router.use(projectsRouter);
router.use(enquiriesRouter);

export default router;
