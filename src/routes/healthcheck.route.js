import { Router } from "express";
import { healthcheck } from "../controllers/healthcheck.controller.js";

const healthcheckroute=Router()

healthcheckroute.route("/").get(healthcheck)

export default healthcheckroute