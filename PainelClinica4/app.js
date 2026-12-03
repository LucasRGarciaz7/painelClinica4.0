
//Nome:Lucas Rodrigues Garcia | Prontuário: SP3202101
//Link do Video: https://youtu.be/YjURhIWOaoE

import Paciente from "./Paciente.js"
import PacienteConvenio from "./PacienteConvenio.js"
import PacienteParticular from "./PacienteParticular.js"

const digitosProntuario = [3, 2, 0, 2, 1, 0, 1]

function calcularChaveVerificadora(digitos) {
    let soma = 0

    for (const digito of digitos) {
        soma += digito
    }

    return soma % 9
}

const chaveVerificadora = calcularChaveVerificadora(digitosProntuario)
const identificacao = document.getElementById("identificacao")
const nomeAluno = "Lucas Rodrigues Garcia"

identificacao.textContent = `Aluno: ${nomeAluno} | Prontuário: SP3202101 | Chave verificadora: ${chaveVerificadora}`


if (chaveVerificadora % 2 === 0) {
    document.body.classList.add("tema-escuro")
} else {
    document.body.classList.add("tema-claro")
}


const form = document.getElementById("formPaciente")
const tipoPacienteSelect = document.getElementById("tipoPaciente")
const groupCarteirinha = document.getElementById("groupCarteirinha")
const carteirinhaInput = document.getElementById("carteirinha")
const groupValorConsulta = document.getElementById("groupValorConsulta")
const valorConsultaInput = document.getElementById("valorConsulta")
const cepInput = document.getElementById("cep")
const cidadeInput = document.getElementById("cidade")
const tabelaPacientes = document.getElementById("tabelaPacientes")

const listaPacientes = [
    new PacienteConvenio("Lucas Rodrigues", 1.65, 68, "Itapecerica / SP", "TesteConvenio"),
    new PacienteConvenio("Miguel Fernandes", 1.78, 82, "Diadema / SP", "TesteConvenio"),
    new PacienteParticular("Thales de Brito", 1.60, 80, "Osasco / SP", 180),
    new PacienteParticular("Nycholas Medeiros", 1.75, 70, "São Paulo / SP", 200)
]

function atualizarCamposTipoPaciente() {
    if (tipoPacienteSelect.value === "Convenio") {
        groupCarteirinha.style.display = "flex"
        carteirinhaInput.required = true
        groupValorConsulta.style.display = "none"
        valorConsultaInput.required = false
        valorConsultaInput.value = ""
    } else {
        groupCarteirinha.style.display = "none"
        carteirinhaInput.required = false
        carteirinhaInput.value = ""
        groupValorConsulta.style.display = "flex"
        valorConsultaInput.required = true
    }
}

tipoPacienteSelect.addEventListener("change", atualizarCamposTipoPaciente)
atualizarCamposTipoPaciente()

cepInput.addEventListener("blur", async () => {
    const cepLimpo = cepInput.value.replace(/\D/g, "")

    if (cepLimpo.length !== 8) {
        if (cepLimpo.length > 0) {
            alert("CEP inválido! O CEP deve conter exatamente 8 dígitos numéricos.")
            cepInput.value = ""
            cidadeInput.value = ""
        }
        return
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        const dados = await response.json()

        if (dados.erro) {
            alert("O CEP informado não foi encontrado na base de dados.")
            cepInput.value = ""
            cidadeInput.value = ""
        } else {
            cidadeInput.value = `${dados.localidade} / ${dados.uf}`
        }
    } catch (error) {
        alert("Erro ao consultar o serviço de CEP. Verifique sua conexão.")
        console.error("Erro na requisição:", error)
    }
})

function adicionarPacienteNaTabela(paciente) {
    const novaLinha = document.createElement("tr")
    const tipo = paciente instanceof PacienteConvenio ? "Convênio" : "Particular"

    novaLinha.innerHTML = `
        <td>${paciente.nome}</td>
        <td>${tipo}</td>
        <td>${paciente.cidade}</td>
        <td>${paciente.altura.toFixed(2)} m</td>
        <td>${paciente.peso.toFixed(1)} kg</td>
        <td><strong>${paciente.calcularIMC().toFixed(2)}</strong></td>
        <td>${paciente.definirClassificacao()}</td>
        <td>${paciente.gerarResumoAtendimento()}</td>
    `

    tabelaPacientes.appendChild(novaLinha)
}


function atualizarEstatisticas() {
    let somaIMC = 0

    for (let i = 0; i < listaPacientes.length; i++) {
        somaIMC += listaPacientes[i].calcularIMC()
    }

    const quantidadeConvenio = listaPacientes.filter(
        paciente => paciente instanceof PacienteConvenio
    ).length

    const quantidadeParticular = listaPacientes.filter(
        paciente => paciente instanceof PacienteParticular
    ).length

    const mediaIMC = listaPacientes.length > 0 ? somaIMC / listaPacientes.length : 0

    document.getElementById("totalPacientes").textContent = listaPacientes.length
    document.getElementById("totalConvenio").textContent = quantidadeConvenio
    document.getElementById("totalParticular").textContent = quantidadeParticular
    document.getElementById("mediaIMC").textContent = mediaIMC.toFixed(2)
}


for (const paciente of listaPacientes) {
    adicionarPacienteNaTabela(paciente)
}
atualizarEstatisticas()


form.addEventListener("submit", (event) => {
    event.preventDefault()

    const nome = document.getElementById("nome").value.trim()
    const tipo = tipoPacienteSelect.value
    const cidade = cidadeInput.value
    const altura = parseFloat(document.getElementById("altura").value)
    const peso = parseFloat(document.getElementById("peso").value)
    const carteirinha = carteirinhaInput.value.trim()
    const valorConsulta = parseFloat(valorConsultaInput.value)

    if (!nome) {
        alert("Por favor, informe o nome do paciente.")
        return
    }

    if (altura <= 0 || peso <= 0 || !Number.isFinite(altura) || !Number.isFinite(peso)) {
        alert("Por favor, informe valores positivos e válidos para peso e altura.")
        return
    }

    if (!cidade) {
        alert("Por favor, insira um CEP válido para carregar sua Cidade/UF.")
        return
    }

    let paciente

    try {
        if (tipo === "Convenio") {
            paciente = new PacienteConvenio(nome, altura, peso, cidade, carteirinha)
        } else {
            paciente = new PacienteParticular(nome, altura, peso, cidade, valorConsulta)
        }

        listaPacientes.push(paciente)
        adicionarPacienteNaTabela(paciente)
        atualizarEstatisticas()
    } catch (error) {
        alert(error.message)
        return
    }

    form.reset()
    cidadeInput.value = ""
    atualizarCamposTipoPaciente()
    document.getElementById("nome").focus()
})
