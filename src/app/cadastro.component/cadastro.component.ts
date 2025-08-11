import { Component } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Cliente } from './cliente-ts-model';
import { ClienteService } from './cliente.service';
import { UUID } from 'node:crypto';
import { FormGroup, FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-cadastro.component',
  standalone: true,
  imports: [
    FlexLayoutModule,
    MatCardModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss',
})
export class CadastroComponent {
  constructor(private service: ClienteService) {}

  cliente: Cliente = Cliente.newCliente();
  inputValue: string = '';

  FormCreate: FormGroup = new FormGroup({
    nome: new FormControl(''),
    cpf: new FormControl(''),
    dataNascimento: new FormControl(''),
    email: new FormControl(''),
  });

  onSalvar() {
    this.service.salvar(this.cliente);
  }

  deletarPorID(cliente: Cliente) {
    this.cliente = cliente;
    this.service.deletePorID(cliente);
  }

  limparBotao(): void {
    this.FormCreate.reset();
  }
}
