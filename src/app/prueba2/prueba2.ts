import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-prueba2',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './prueba2.html',
  styleUrl: './prueba2.css'
})
export class Prueba2 {
  productos = [
  {nombre:'Smartphone', precio: 300, descripcion: 'Teléfono inteligente con pantalla HD y cámara de 48MP.'},
  {nombre:'Laptop', precio: 800, descripcion: 'Portátil ligera con procesador i7 y 16GB de RAM.'},
  {nombre:'Audífonos', precio: 60, descripcion: 'Audífonos inalámbricos con cancelación de ruido.'},
  {nombre:'Smartwatch', precio: 120, descripcion: 'Reloj inteligente con monitor de frecuencia cardiaca.'},
  {nombre:'Tablet', precio: 250, descripcion: 'Tableta de 10 pulgadas con batería de larga duración.'}
]
}
