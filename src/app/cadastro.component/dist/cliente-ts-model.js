"use strict";
exports.__esModule = true;
exports.Cliente = void 0;
var uuid_1 = require("uuid");
var Cliente = /** @class */ (function () {
    function Cliente() {
    }
    Cliente.newCliente = function () {
        var cliente = new Cliente();
        cliente.id = uuid_1.v4();
        return cliente;
    };
    return Cliente;
}());
exports.Cliente = Cliente;
