"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ClienteService = void 0;
var core_1 = require("@angular/core");
var ClienteService = /** @class */ (function () {
    function ClienteService() {
    }
    ClienteService_1 = ClienteService;
    ClienteService.prototype.salvar = function (cliente) {
        var storage = this.obterStorage();
        storage.push(cliente);
        localStorage.setItem(ClienteService_1.REPO_CLIENTES, JSON.stringify(storage));
    };
    ClienteService.prototype.getItemPorID = function (id) {
        var storage = this.obterStorage();
        var idRetorno = storage.find(function (e) { return e.id === id; });
        if (!idRetorno) {
            alert('Não Encontrado');
        }
        return idRetorno;
    };
    ClienteService.prototype.deletePorID = function (cliente) {
        var storage = this.obterStorage();
        var novoStorage = storage.filter(function (e) { return e.id !== cliente.id; });
        localStorage.setItem(ClienteService_1.REPO_CLIENTES, JSON.stringify(novoStorage));
    };
    ClienteService.prototype.obterStorage = function () {
        var repositorioClienttes = localStorage.getItem(ClienteService_1.REPO_CLIENTES);
        if (repositorioClienttes) {
            var clientes_1 = JSON.parse(repositorioClienttes);
            return clientes_1;
        }
        var clientes = [];
        localStorage.setItem(ClienteService_1.REPO_CLIENTES, JSON.stringify(clientes));
        return clientes;
    };
    var ClienteService_1;
    ClienteService.REPO_CLIENTES = '_CLIENTES';
    ClienteService = ClienteService_1 = __decorate([
        core_1.Injectable({
            providedIn: 'root'
        })
    ], ClienteService);
    return ClienteService;
}());
exports.ClienteService = ClienteService;
