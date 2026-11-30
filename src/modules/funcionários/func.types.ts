import type { Types } from "mongoose"


export interface IcreateFuncDTO{
    nome: string,
    email: string,
    matricula: number,
    cargo: string
    ativo: boolean
}

export interface Ifunc{
    nome: string,
    email: string,
    matricula: number,
    cargo: Types.ObjectId,
    ativo: boolean
}

export interface IupdateFuncDTO{
    nome?: string,
    email?: string,
    matricula: number,
    cargo?: string
    ativo?: boolean
}