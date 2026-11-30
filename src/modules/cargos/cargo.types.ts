export interface Icargo {
    nome: string;
    ativo: boolean;
}

export interface IcreateCargo {
    nome: string;
    ativo: boolean;
}

export interface IupdateCargo {
    nome?: string;
    ativo?: boolean;
}