import { ClienteService } from './../cadastro.component/cliente.service';
import { Cliente } from './../cadastro.component/cliente-ts-model';
import { Component } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule, MatCard } from '@angular/material/card';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { UUID } from 'crypto';

@Component({
  selector: 'app-consulta.component',
  standalone: true,
  imports: [
    MatCard,
    MatInputModule,
    MatCardModule,
    FlexLayoutModule,
    FormsModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './consulta.component.html',
  styleUrl: './consulta.component.scss',
})
export class ConsultaComponent {
  cliente: Cliente = Cliente.newCliente();
  procurarUsuario: Cliente[] = [];
  nome: string = '';

  procurarUsuarioPorTermo() {
    const termoNormalizado = this.nome.trim().toLowerCase();
    console.log('BUSCANDO POR : ' + termoNormalizado);

    return this.procurarUsuario.filter((t) =>
      t.nome?.toLocaleLowerCase().trim().includes(termoNormalizado)
    );
  }

  onPesquisar() {
    console.log('Buscando por:', this.procurarUsuarioPorTermo);
  }
}
