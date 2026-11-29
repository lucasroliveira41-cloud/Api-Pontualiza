import { after } from "node:test";
import Administrador from "./admin.modules.js";
import type { Iadmin, ICreateAdminDTO, IUpdateAdminDTO} from "./admin.types.js"

class AdminService {
    public async findAdmin(){
        return await Administrador.find();
    }

    public async findAdminById(id:string){
        return await Administrador.findById(id);
    }

    public async createAdmin(data: ICreateAdminDTO){
        const newAdmin = Administrador.create({
            nome: data.nome,
            email: data.email,
            cnpjEmpresa: data.cnpjEmpresa,
            nomeEmpresa: data.nomeEmpresa,
            nomeFantasia: data.nomeFantasia
        });

        return await newAdmin;
    }

    public async updataAdmin(id:string, data:IUpdateAdminDTO){
        return await Administrador.findByIdAndUpdate(id,data,{
            returnDocument: 'after',
            runValidators: true
        });
    }

    public async deleteAdmin(id:string){
        return await Administrador.findByIdAndDelete(id);
    }
}

export default new AdminService;