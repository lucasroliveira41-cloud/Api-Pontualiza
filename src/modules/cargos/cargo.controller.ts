import CargoService from "../cargos/cargo.service.js"
import type { Request, Response } from "express"

class CargoController {
    public async registraCargo(req: Request, res: Response){
        const {nome,ativo} = req.body ?? {};

        const newCargo = await CargoService.createCargo({nome,ativo})

        return res.status(201).json(newCargo);
    }

    public async findCargo(req: Request, res: Response){
        const cargos = await CargoService.findCargo();

        return res.status(200).json(cargos)
    }

    public async findCargoAtivo(req: Request, res: Response){
        const cargos = await CargoService.findCargoAtivo();

        return res.status(200).json(cargos)
    }

    public async findCargoById(req: Request, res: Response){
        const id = req.params.id ?? {};

        if(!id || typeof id !== "string"){
            return res.status(400).json({
                manssage: "id inválido"
            });
        };
        const cargo = await CargoService.findCargoById(id);

        return res.status(200).json(cargo);
    }
}

export default new CargoController();