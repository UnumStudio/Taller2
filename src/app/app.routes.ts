import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Registro } from './auth/registro/registro';
import { Carrito } from './compartidos/carrito/carrito';
import { Fav } from './compartidos/fav/fav';
import { Contacto } from './paginas/contacto/contacto';
import { Ofertas } from './paginas/ofertas/ofertas';
import { Productos } from './paginas/productos/productos';
import { InicioSesion } from './auth/inicioSesion/inicio-sesion';

export const routes: Routes = [
    //Aca estamos creando las rutas
    {path: '', redirectTo: 'inicio', pathMatch:'full'}, 
    
    {path: 'inicio', component:Inicio},

    {path: 'inicioSesion', component:InicioSesion},
    {path: 'registro', component:Registro},

    {path: 'carrito', component:Carrito},
    {path: 'fav', component:Fav},

    {path: 'contacto', component:Contacto},
    {path: 'ofertas', component:Ofertas},
    {path: 'productos', component:Productos},

    {path: '**', redirectTo:'inicio'},

];
