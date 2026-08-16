let genero = ''

function selecionarGenero(g) {
    genero = g
    document.getElementById('btnhomem').classList.remove('ativo')
    document.getElementById('btnmulher').classList.remove('ativo')

    if (g == 'Homem') {
        document.getElementById('btnhomem').classList.add('ativo')
    } else {
        document.getElementById('btnmulher').classList.add('ativo')
    }
}

function calcularIdade(nasc) {
    let hoje = new Date()
    let nascimento = new Date(nasc)
    let idade = hoje.getFullYear() - nascimento.getFullYear()
    let m = hoje.getMonth() - nascimento.getMonth()

    if (m < 0 || (m == 0 && hoje.getDate() < nascimento.getDate())) {
        idade--
    }
    return idade
}

function saudacao() {
    let hora = new Date().getHours()

    if (hora >= 5 && hora < 12) {
        return 'Bom dia'
    } else if (hora >= 12 && hora < 18) {
        return 'Boa tarde'
    } else {
        return 'Boa noite'
    }
}

function categoriaIdade(idade) {
    if (idade < 3) {
        return 'Bebê'
    } else if (idade < 13) {
        return 'Criança'
    } else if (idade < 18) {
        return 'Adolescente'
    } else if (idade < 60) {
        return 'Adulto'
    } else {
        return 'Idoso'
    }
}

function fotoPerfil(categoria, sexo) {
    let fotos = {
        'Homem': { 'Bebê': '👶', 'Criança': '👦', 'Adolescente': '🧑', 'Adulto': '👨', 'Idoso': '👴' },
        'Mulher': { 'Bebê': '👶', 'Criança': '👧', 'Adolescente': '👧', 'Adulto': '👩', 'Idoso': '👵' }
    }
    return fotos[sexo][categoria]
}

function gerarPerfil() {
    let nome = document.getElementById('txtnome')
    let nasc = document.getElementById('txtnasc')
    let res = document.querySelector('div#res')

    if (nome.value.length == 0 || nasc.value.length == 0) {
        alert('[ERRO] Preencha todos os campos')
    } else if (genero == '') {
        alert('[ERRO] Selecione o gênero')
    } else {
        let idade = calcularIdade(nasc.value)

        if (idade < 0) {
            alert('[ERRO] Data de nascimento inválida')
        } else {
            let categoria = categoriaIdade(idade)
            let foto = fotoPerfil(categoria, genero)
            let cumprimento = saudacao()

            res.innerHTML = `${cumprimento}, ${nome.value}!<br>`
            res.innerHTML += `Idade: ${idade} anos (${categoria})<br>`
            res.innerHTML += `<div class="foto">${foto}</div>`
        }
    }
}