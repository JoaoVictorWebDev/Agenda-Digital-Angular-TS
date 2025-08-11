"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ConsultaComponent = void 0;
var cliente_ts_model_1 = require("./../cadastro.component/cliente-ts-model");
var core_1 = require("@angular/core");
var input_1 = require("@angular/material/input");
var card_1 = require("@angular/material/card");
var flex_layout_1 = require("@angular/flex-layout");
var forms_1 = require("@angular/forms");
var table_1 = require("@angular/material/table");
var icon_1 = require("@angular/material/icon");
var button_1 = require("@angular/material/button");
var ConsultaComponent = /** @class */ (function () {
    function ConsultaComponent() {
        this.cliente = cliente_ts_model_1.Cliente.newCliente();
        this.procurarUsuario = [];
        this.nome = '';
    }
    ConsultaComponent.prototype.procurarUsuarioPorTermo = function () {
        var termoNormalizado = this.nome.trim().toLowerCase();
        console.log('BUSCANDO POR : ' + termoNormalizado);
        return this.procurarUsuario.filter(function (t) { var _a; return (_a = t.nome) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase().trim().includes(termoNormalizado); });
    };
    ConsultaComponent.prototype.onPesquisar = function () {
        console.log('Buscando por:', this.procurarUsuarioPorTermo);
    };
    ConsultaComponent = __decorate([
        core_1.Component({
            selector: 'app-consulta.component',
            standalone: true,
            imports: [
                card_1.MatCard,
                input_1.MatInputModule,
                card_1.MatCardModule,
                flex_layout_1.FlexLayoutModule,
                forms_1.FormsModule,
                table_1.MatTableModule,
                icon_1.MatIconModule,
                button_1.MatButtonModule,
            ],
            templateUrl: './consulta.component.html',
            styleUrl: './consulta.component.scss'
        })
    ], ConsultaComponent);
    return ConsultaComponent;
}());
exports.ConsultaComponent = ConsultaComponent;
