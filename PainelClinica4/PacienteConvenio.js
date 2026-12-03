import Paciente from "./Paciente.js"

class PacienteConvenio extends Paciente {
    #carteirinha

    constructor(nome, altura, peso, cidade, carteirinha) {
        super(nome, altura, peso, cidade)
        this.carteirinha = carteirinha
    }

    get carteirinha() { return this.#carteirinha }
    set carteirinha(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw new Error("Informe o número da carteirinha.")
        }
        this.#carteirinha = valor.trim()
    }

    gerarResumoAtendimento() {
        return `Convênio (Carteirinha: ${this.carteirinha}) - Cobertura Total`
    }
}

export default PacienteConvenio
