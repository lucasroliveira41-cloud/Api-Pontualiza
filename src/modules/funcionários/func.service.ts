import { deflate } from "node:zlib";
import Funcionario from "./func.modules.js"
import type { Ifunc, IcreateFuncDTO, IupdateFuncDTO } from "./func.types.js";
import Cargos from "../cargos/cargo.modules.js";

class FuncService {
    public async findFunc(){
        return await Funcionario.find().populate("cargo", "nome ativo");
    }

    public async crateFunc(data:IcreateFuncDTO){
        const cargo = await Cargos.findOne({
            _id: data.cargo,
            ativo: true
        });

        if(!cargo){
            throw new Error("cargo inexistente ou inativo");
        }

        const novoFunc = Funcionario.create({
            nome: data.nome,
            email: data.email,
            matricula: data.matricula,
            cargo: cargo._id,
            ativo: data.ativo
        });
    
        return await novoFunc;
    }

    public async findFuncById (id:string){
        return await Funcionario.findById(id).populate("cargo", "nome ativo");
    }

    public async updateFuncService (id:string, data:IupdateFuncDTO){
        if(data.cargo !== undefined){
            const cargo = await Cargos.findOne({ 
            _id: data.cargo,
            ativo: true
        });

        if (!cargo) {
            throw new Error("Cargo inexistente ou inativo.");
        }
        }
        
        return await Funcionario.findByIdAndUpdate(id,data,{
            returnDocument: 'after',
            runValidators: true
        });
    }

    public async deleteFunc(id:string){
        return Funcionario.findByIdAndDelete(id);
    }
}

export default new FuncService();