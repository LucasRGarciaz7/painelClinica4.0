class Paciente {
    #nome
    #altura
    #peso
    #cidade

    constructor(nome = "", altura = 0, peso = 0, cidade = "") {
        this.nome = nome
        this.altura = altura
        this.peso = peso
        this.cidade = cidade
    }

    get nome() { return this.#nome }
    set nome(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw new Error("Informe um nome válido.")
        }
        this.#nome = valor.trim()
    }

    get altura() { return this.#altura }
    set altura(valor) {
        const numero = parseFloat(valor)
        if (!Number.isFinite(numero) || numero <= 0) {
            throw new Error("A altura deve ser um número maior que zero.")
        }
        this.#altura = numero
    }

    get peso() { return this.#peso }
    set peso(valor) {
        const numero = parseFloat(valor)
        if (!Number.isFinite(numero) || numero <= 0) {
            throw new Error("O peso deve ser um número maior que zero.")
        }
        this.#peso = numero
    }

    get cidade() { return this.#cidade }
    set cidade(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw new Error("Informe uma cidade válida.")
        }
        this.#cidade = valor.trim()
    }

    calcularIMC() {
        if (this.#altura <= 0) return 0
        return this.#peso / (this.#altura * this.#altura)
    }

    definirClassificacao() {
        const imc = this.calcularIMC()
        if (imc < 18.5) return "Abaixo do peso"
        if (imc < 25) return "Peso normal"
        if (imc < 30) return "Sobrepeso"
        return "Obesidade"
    }

    gerarResumoAtendimento() {
        return `${this.nome} - ${this.definirClassificacao()}`
    }
}

export default Paciente
