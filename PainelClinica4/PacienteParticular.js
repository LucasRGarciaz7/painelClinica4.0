import Paciente from "./Paciente.js"

class PacienteParticular extends Paciente {
    #valorConsulta

    constructor(nome, altura, peso, cidade, valorConsulta) {
        super(nome, altura, peso, cidade)
        this.setValorConsulta(valorConsulta)
    }

    getValorConsulta() { return this.#valorConsulta }

    setValorConsulta(valor) {
        const numero = parseFloat(valor)
        if (!Number.isFinite(numero) || numero <= 0) {
            throw new Error("O valor da consulta deve ser maior que zero.")
        }
        this.#valorConsulta = numero
    }

    gerarResumoAtendimento() {
        let valorFinal = this.getValorConsulta()

        if (this.definirClassificacao() !== "Peso normal") {
            valorFinal = valorFinal * 0.85
            return `Particular - Acompanhamento com 15% de desconto: ${valorFinal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`
        }

        return `Particular - Consulta: ${valorFinal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`
    }
}

export default PacienteParticular
