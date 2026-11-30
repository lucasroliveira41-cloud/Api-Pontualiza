import CargoController from "./cargo.controller.js";
import { Router } from "express";

const CargoRouter = Router();

CargoRouter.post("/", CargoController.registraCargo);
CargoRouter.get("/", CargoController.findCargo);
CargoRouter.get("/ativo", CargoController.findCargoAtivo)
CargoRouter.get("/:id", CargoController.findCargoById);

export default CargoRouter;