"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.CadastroComponent = void 0;
var core_1 = require("@angular/core");
var flex_layout_1 = require("@angular/flex-layout");
var card_1 = require("@angular/material/card");
var forms_1 = require("@angular/forms");
var form_field_1 = require("@angular/material/form-field");
var input_1 = require("@angular/material/input");
var icon_1 = require("@angular/material/icon");
var button_1 = require("@angular/material/button");
var cliente_ts_model_1 = require("./cliente-ts-model");
var forms_2 = require("@angular/forms");
var forms_3 = require("@angular/forms");
var CadastroComponent = /** @class */ (function () {
    function CadastroComponent(service) {
        this.service = service;
        this.cliente = cliente_ts_model_1.Cliente.newCliente();
        this.inputValue = '';
        this.FormCreate = new forms_2.FormGroup({
            nome: new forms_2.FormControl(''),
            cpf: new forms_2.FormControl(''),
            dataNascimento: new forms_2.FormControl(''),
            email: new forms_2.FormControl('')
        });
    }
    CadastroComponent.prototype.onSalvar = function () {
        this.service.salvar(this.cliente);
    };
    CadastroComponent.prototype.deletarPorID = function (cliente) {
        this.cliente = cliente;
        this.service.deletePorID(cliente);
    };
    CadastroComponent.prototype.limparBotao = function () {
        this.FormCreate.reset();
    };
    CadastroComponent = __decorate([
        core_1.Component({
            selector: 'app-cadastro.component',
            standalone: true,
            imports: [
                flex_layout_1.FlexLayoutModule,
                card_1.MatCardModule,
                forms_1.FormsModule,
                form_field_1.MatFormFieldModule,
                input_1.MatInputModule,
                icon_1.MatIconModule,
                button_1.MatButtonModule,
                forms_3.ReactiveFormsModule,
            ],
            templateUrl: './cadastro.component.html',
            styleUrl: './cadastro.component.scss'
        })
    ], CadastroComponent);
    return CadastroComponent;
}());
exports.CadastroComponent = CadastroComponent;
