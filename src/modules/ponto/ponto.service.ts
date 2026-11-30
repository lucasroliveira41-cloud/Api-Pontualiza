import type { Iponto,IcreatePontoDTO,IupdatePontoDTO } from "./ponto.types.js";
import Ponto from "./ponto.modules.js"

import Funcionario from "../funcionários/func.modules.js";
import mongoose from "mongoose";

class PontoService{
    public async novoRegistro(data:IcreatePontoDTO){
        if(
            data.origem.tipoRegistro === "remoto" &&
            !data.origem.local?.trim()
        ){
            throw new Error("O local é obrigatório para registros remotos")
        }

        const local = data.origem.local?.trim();

        if (!mongoose.isValidObjectId(data.funcionarioId)) {
            throw new Error("ID do funcionário inválido.");
        }

        const funcionario = await Funcionario.findById(data.funcionarioId);

        if (!funcionario) {
            throw new Error("Funcionário não encontrado.");
        }

        if (!data.origem) {
            throw new Error("A origem do registro é obrigatória.");
        }
        
        const registro = await Ponto.create({
            funcionarioId: data.funcionarioId,
            tipo: data.tipo,
            dataHora: new Date(),
            observacao: data.observacao ?? "",
            origem: {
                tipoRegistro: data.origem.tipoRegistro,
                ...(data.origem.tipoRegistro === "remoto" && local && {
                    local: local
                })
        }});

        return registro;
    }

    public async consultaPonto(){
        return await Ponto.find();
    }

    public async updatePonto(id:string, data:IupdatePontoDTO){
        return await Ponto.findByIdAndUpdate(id,data,{
            returnDocument: 'after',
            runValidators: true
        });
    }

    public async deletePonto(id:string){
        return await Ponto.findByIdAndDelete(id);
    }

    public async consultaPontoByFuncId(id:string){        
        return await Ponto.find({funcionarioId: id});
    }
}

export default new PontoService();