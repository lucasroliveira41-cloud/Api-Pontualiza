import type { Icargo } from "./cargo.types.js";
import mongoose from "mongoose";

const CargoShema = new mongoose.Schema<Icargo>({
    nome: {
        type: String,
        required: true,
        trim: true
    },
    ativo:{
        type: Boolean,
        required: true,
    }
},
{
    timestamps: true
})

export default mongoose.model<Icargo>("Cargos",CargoShema)