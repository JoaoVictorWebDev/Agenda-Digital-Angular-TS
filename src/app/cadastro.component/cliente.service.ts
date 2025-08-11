import { Injectable } from '@angular/core';
import { Cliente } from './cliente-ts-model';
import { UUID } from 'node:crypto';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  constructor() {}
  static REPO_CLIENTES = '_CLIENTES';

  salvar(cliente: Cliente) {
    const storage = this.obterStorage();
    storage.push(cliente);
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage));
  }

  getItemPorID(id: UUID) {
    const storage = this.obterStorage();
    let idRetorno = storage.find((e) => e.id === id);

    if (!idRetorno) {
      alert('Não Encontrado');
    }
    return idRetorno;
  }

  deletePorID(cliente: Cliente) {
    const storage = this.obterStorage();
    const novoStorage = storage.filter((e) => e.id !== cliente.id);

    localStorage.setItem(
      ClienteService.REPO_CLIENTES,
      JSON.stringify(novoStorage)
    );
  }

  obterStorage(): Cliente[] {
    const repositorioClienttes = localStorage.getItem(
      ClienteService.REPO_CLIENTES
    );

    if (repositorioClienttes) {
      const clientes: Cliente[] = JSON.parse(repositorioClienttes);
      return clientes;
    }

    const clientes: Cliente[] = [];
    localStorage.setItem(
      ClienteService.REPO_CLIENTES,
      JSON.stringify(clientes)
    );

    return clientes;
  }
}
