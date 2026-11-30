import Cargos from "../cargos/cargo.modules.js";
import type { Icargo, IcreateCargo, IupdateCargo } from "./cargo.types.js";

class CargoService {
    public async createCargo(data: IcreateCargo){
        const cargo = Cargos.create({
            nome: data.nome,
            ativo: data.ativo
        });

        return await cargo;
    }

    public async findCargo(){
        return await Cargos.find();
    }

    public async findCargoAtivo(){
        return await Cargos.find({
            ativo: true
        });
    }

    public async findCargoById(id: string){
        return await Cargos.findById(id);
    }
}

export default new CargoService();