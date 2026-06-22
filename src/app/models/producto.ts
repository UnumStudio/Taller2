export interface Producto{
    id:number;
    nombre:string;
    descripcion?:string;
    precioAnterior?:number;
    precio:number;
    stock:number;
    imagen:string;
    categoria:string;
    disponibilidad:boolean;
    cantidad:number;
    favorito?:boolean
}

