"use strict";
exports.__esModule = true;
exports.routes = void 0;
var cadastro_component_1 = require("./cadastro.component/cadastro.component");
var consulta_component_1 = require("./consulta.component/consulta.component");
exports.routes = [
    { path: 'cadastro', component: cadastro_component_1.CadastroComponent },
    { path: 'consulta', component: consulta_component_1.ConsultaComponent },
    { path: '', redirectTo: '/cadastro', pathMatch: 'full' },
    { path: '**', redirectTo: '/cadastro' },
];
