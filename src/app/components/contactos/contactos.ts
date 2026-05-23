import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contacto } from '../../models/contacto';
import { ContactoService } from '../../services/contacto.service';

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contactos.html',
  styleUrls: ['./contactos.css']
})
export class ContactosComponent implements OnInit {

  contactos: Contacto[] = [];

  constructor(
    private contactoService: ContactoService
  ) { }

  ngOnInit(): void {

    this.contactoService
      .obtenerContactos()
      .subscribe(data => {

        this.contactos = data;

      });
  }
}