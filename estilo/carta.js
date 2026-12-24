// A carta: acende e apaga o que o HTML já traz, e escreve a ficha ao lado. Os dados vêm de window.CARTA, posto na
// própria página pelo build (aberta do disco, ela não pode buscar arquivo nenhum).
(function () {
	'use strict'
	const D = window.CARTA
	const svg = document.getElementById('carta')
	const ficha = document.getElementById('ficha')
	const lista = document.getElementById('vida')
	const rolagem = document.getElementById('rolagem')
	const marcas = [...svg.querySelectorAll('.lugar')]
	const linhas = [...svg.querySelectorAll('.linha')]
	let vida = ''
	let lugar = ''

	const el = (etiqueta, classe, ...filhos) => {
		const no = document.createElement(etiqueta)
		if (classe) no.className = classe
		no.append(...filhos.filter((x) => x !== null && x !== undefined && x !== ''))
		return no
	}
	const icone = (id) => {
		const ns = 'http://www.w3.org/2000/svg'
		const s = document.createElementNS(ns, 'svg')
		s.setAttribute('class', 'coe-icon')
		s.setAttribute('aria-hidden', 'true')
		const u = document.createElementNS(ns, 'use')
		u.setAttribute('href', '#coe-i-' + id)
		s.append(u)
		return s
	}
	const cabeca = (desenho, titulo, especie) => el('div', 'coe-bag__head', icone(desenho), el('div', '', el('span', 'coe-bag__title', titulo), el('span', 'coe-bag__kind', especie)))
	const SELOS = { aberta: 'Há serviço', em_teste: 'Em teste', em_breve: 'Em breve' }
	const selo = (situacao) => el('span', 'gz-selo gz-selo--' + situacao, SELOS[situacao])
	const bloco = (titulo, itens, vazio) => {
		const b = el('section', 'gz-ficha-carta__bloco', el('h3', 'gz-titulinho', titulo))
		b.append(itens.length ? el('ul', '', ...itens) : el('p', 'gz-miudo', vazio))
		return b
	}
	const botao = (texto, ao) => {
		const b = el('button', 'gz-elo__botao', texto)
		b.type = 'button'
		b.addEventListener('click', ao)
		return b
	}

	function fichaDoLugar(id) {
		const l = D.lugares[id]
		// aqui ainda não abriu: a vida inteira está por vir, ou só este endereço dela
		const situacao = (v) => (D.carreiras[v].lugares.some((x) => x.lugar === id && x.depois) ? 'em_breve' : D.carreiras[v].situacao)
		const ordem = (v) => Object.keys(SELOS).indexOf(situacao(v))
		const vidas = [...l.vidas].sort((a, b) => ordem(a) - ordem(b)).map((v) => {
			const c = D.carreiras[v]
			const aqui = c.lugares.find((x) => x.lugar === id)
			const nota = [aqui && aqui.motivo, aqui && aqui.vocacao ? 'vocação da terra' : ''].filter(Boolean).join(' · ')
			return el('li', 'gz-elo' + (v === vida ? ' gz-elo--vez' : ''), icone(c.icone), el('div', '', botao(c.nome, () => escolherVida(v)), ' ', selo(situacao(v)), el('span', '', nota)))
		})
		const servicos = l.servicos.map((s) => el('li', 'gz-elo', icone(s.icone), el('div', '', el('b', '', s.nome), el('span', '', s.detalhe))))
		const partes = [
			cabeca('item-territory_map', l.nome, l.especie + ' · ' + l.territorio),
			el('p', '', l.resumo),
			l.anuncio ? el('p', 'gz-miudo', l.anuncio) : null,
			bloco('Serviços abertos', servicos, 'Nenhum, por ora: leve o que for precisar.'),
		]
		if (l.caca) {
			const a = el('a', '', 'caça e acampamento')
			a.href = 'caca-e-acampamento.html'
			partes.push(el('p', 'gz-miudo', 'Terra de caça' + (l.caca === 'em_breve' ? ', em breve' : '') + ': ver ', a, '.'))
		}
		if (l.predios.length) partes.push(el('p', 'gz-miudo', 'De pé, ainda sem quem atenda: ' + l.predios.join(', ') + '.'))
		partes.push(bloco('Vidas ligadas ao lugar', vidas, 'Nenhuma anunciada por ora.'))
		const ano = D.terras[l.terra].map((q) => el('li', 'gz-ano', icone(q.icone), el('div', '', el('b', '', q.estacao), el('span', '', q.tempo), el('span', '', 'pasto ' + q.pasto + ' · cria ' + q.cria))))
		const tempo = bloco('O ano em ' + l.territorio, ano)
		const mais = el('a', '', 'Clima e estações')
		mais.href = 'clima.html#ver-' + l.terra
		tempo.append(el('p', 'gz-miudo', 'Pasto e cria: em breve. Ver ', mais, '.'))
		partes.push(tempo)
		if (vida) partes.push(botao('Voltar à ficha: ' + D.carreiras[vida].nome, () => { lugar = ''; aplicar() }))
		return partes.filter(Boolean)
	}

	function fichaDaVida(id) {
		const c = D.carreiras[id]
		const onde = c.lugares.map((x) => el('li', '', botao(D.lugares[x.lugar].nome, () => escolherLugar(x.lugar)), el('span', '', [x.motivo, x.vocacao ? 'vocação da terra' : ''].filter(Boolean).join(' · '))))
		const elo = (x) => el('li', 'gz-elo' + (x.situacao === 'em_breve' ? ' gz-elo--depois' : ''), icone(x.icone), el('div', '', el('b', '', x.nome), ' ', x.situacao === 'aberta' ? '' : selo(x.situacao), el('span', '', x.o_que)))
		const partes = [cabeca(c.icone, c.nome, 'uma vida no Condado'), el('p', 'gz-ficha-carta__selo', selo(c.situacao)), el('p', '', c.chamada)]
		const depois = c.situacao === 'em_breve'
		if (c.situacao === 'em_teste') partes.push(el('p', 'gz-miudo', 'Já está feito e em prova; pode mudar.'))
		if (c.porora) partes.push(el('p', 'gz-miudo', 'Por ora: ' + c.porora))
		const lugares = bloco(c.nosTrilhos ? 'Acontece nas quatro linhas e nas estações' : depois ? 'Onde há de acontecer' : 'Onde acontece', onde, 'Ainda sem lugar marcado.')
		lugares.classList.add('gz-ficha-carta__onde')
		partes.push(lugares)
		partes.push(bloco(depois ? 'De quem vai depender' : 'De quem depende', c.precisa.map(elo), 'De ninguém em particular.'))
		partes.push(bloco(depois ? 'Quem há de depender dela' : 'Quem depende dela', c.entrega.map(elo), depois ? 'A Gazeta conta quando abrir.' : 'Ninguém em particular.'))
		const a = el('a', 'coe-act', 'Ler a página inteira')
		a.href = c.pagina
		partes.push(el('p', '', a))
		return partes
	}

	const inicial = [...ficha.childNodes]

	function aplicar() {
		const c = vida ? D.carreiras[vida] : null
		for (const m of marcas) {
			const id = m.dataset.lugar
			const acontece = !!c && c.lugares.some((x) => x.lugar === id)
			const depende = !!c && !acontece && c.depende.includes(id)
			m.classList.toggle('acontece', acontece)
			m.classList.toggle('depende', depende)
			m.classList.toggle('apagado', !!c && !acontece && !depende && id !== lugar)
			m.classList.toggle('escolhido', id === lugar)
			m.setAttribute('aria-pressed', String(id === lugar))
			const l = D.lugares[id]
			const sinal = acontece ? '. Aqui a vida escolhida acontece' : depende ? '. A vida escolhida depende daqui' : ''
			m.setAttribute('aria-label', l.nome + ', ' + l.especie + ', ' + l.territorio + sinal)
		}
		for (const linha of linhas) {
			linha.classList.toggle('acontece', !!c && c.nosTrilhos)
			linha.classList.toggle('depende', !!c && !c.nosTrilhos && c.trem)
		}
		lista.value = vida
		ficha.replaceChildren(...(lugar ? fichaDoLugar(lugar) : c ? fichaDaVida(vida) : inicial))
		ficha.scrollTop = 0
		const marca = [vida && 'vida=' + vida, lugar && 'lugar=' + lugar].filter(Boolean).join('&')
		try { history.replaceState(null, '', marca ? '#' + marca : location.pathname + location.search) } catch (e) { /* aberta do disco, alguns navegadores recusam */ }
	}

	function escolherLugar(id, peloToque) {
		lugar = id
		aplicar()
		if (peloToque && window.matchMedia('(max-width: 900px)').matches) ficha.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
	}
	function escolherVida(id) {
		vida = id
		lugar = ''
		aplicar()
	}

	/** Em tela estreita a carta rola: põe o lugar no meio. */
	function mostrar(id) {
		const marca = marcas.find((m) => m.dataset.lugar === id)
		if (!marca) return
		const r = marca.getBoundingClientRect(), t = rolagem.getBoundingClientRect()
		rolagem.scrollLeft += r.left + r.width / 2 - (t.left + t.width / 2)
	}

	for (const m of marcas) {
		m.addEventListener('click', () => escolherLugar(m.dataset.lugar, true))
		m.addEventListener('keydown', (e) => {
			if (e.key !== 'Enter' && e.key !== ' ') return
			e.preventDefault()
			escolherLugar(m.dataset.lugar)
		})
		m.addEventListener('focus', () => { const r = m.getBoundingClientRect(), t = rolagem.getBoundingClientRect(); if (r.left < t.left || r.right > t.right) mostrar(m.dataset.lugar) })
	}
	lista.addEventListener('change', () => {
		escolherVida(lista.value)
		if (vida && D.carreiras[vida].lugares.length) mostrar(D.carreiras[vida].lugares[0].lugar)
	})
	document.getElementById('limpar').addEventListener('click', () => { vida = ''; lugar = ''; aplicar() })
	document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (vida || lugar)) { if (lugar) lugar = ''; else vida = ''; aplicar() } })

	const daMarca = () => {
		const p = new URLSearchParams(location.hash.slice(1))
		vida = D.carreiras[p.get('vida')] ? p.get('vida') : ''
		lugar = D.lugares[p.get('lugar')] ? p.get('lugar') : ''
		aplicar()
		mostrar(lugar || (vida && D.carreiras[vida].lugares[0] ? D.carreiras[vida].lugares[0].lugar : 'valentine'))
	}
	window.addEventListener('hashchange', daMarca)
	daMarca()
})()
