// A busca do guia. O índice só é lido quando a pessoa chega ao campo; funciona com a página aberta do disco.
(function () {
	var eu = document.currentScript, caixa = document.querySelector('.gu-busca')
	if (!caixa) return
	var campo = caixa.querySelector('input'), lista = caixa.querySelector('ul'), conta = caixa.querySelector('.gu-busca__conta'), base = null, pedido = false
	function liso(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') }
	function carregar() {
		if (pedido) return
		pedido = true
		var s = document.createElement('script')
		s.src = eu.getAttribute('data-indice')
		s.onload = function () { base = window.INDICE_DO_GUIA.map(function (r) { return { url: r[0], capitulo: r[1], trecho: r[2], texto: r[3], c: liso(r[1]), t: liso(r[2]), x: liso(r[3]) } }); procurar() }
		document.body.append(s)
	}
	// "vender", "vende" e "venda" se acham pela raiz da palavra
	function raiz(p) { return p.length > 5 ? p.slice(0, -2) : p.length > 4 ? p.slice(0, -1) : p }
	var VAZIAS = /^(que|como|uma|uns|umas|com|para|por|dos|das|nos|nas|meu|minha|the|onde|quero|fazer|faco|posso)$/
	function procurar() {
		var escritas = liso(campo.value).split(/[^a-z0-9]+/).filter(function (p) { return p.length > 2 }), palavras = escritas.filter(function (p) { return !VAZIAS.test(p) })
		if (!palavras.length) palavras = escritas
		lista.replaceChildren(); lista.hidden = true; conta.textContent = ''
		if (!base || !palavras.length) return
		var raizes = palavras.map(raiz)
		var achados = base.map(function (b) {
			var nota = 0
			for (var i = 0; i < raizes.length; i++) {
				var p = raizes[i], n = (b.c.includes(p) ? 6 : 0) + (b.t.includes(p) ? 8 : 0) + (b.x.includes(p) ? 2 : 0)
				if (!n) return null
				nota += n
			}
			return { b: b, nota: nota + (b.trecho ? 0 : 1) }
		}).filter(Boolean).sort(function (a, b) { return b.nota - a.nota })
		var porCapitulo = {}
		achados = achados.filter(function (a) { var k = a.b.capitulo; porCapitulo[k] = (porCapitulo[k] || 0) + 1; return porCapitulo[k] <= 3 }).slice(0, 10)
		conta.textContent = achados.length ? (achados.length === 1 ? 'Um achado' : achados.length + ' achados') : 'Nada com essas palavras. Tente uma só, como "cavalo".'
		lista.hidden = !achados.length
		achados.forEach(function (a) {
			var li = document.createElement('li'), l = document.createElement('a'), t = document.createElement('b'), r = document.createElement('span')
			l.href = a.b.url
			t.textContent = a.b.trecho ? a.b.capitulo + ' › ' + a.b.trecho : a.b.capitulo
			var onde = Math.max(0, a.b.x.indexOf(raizes[0]) - 40), corte = onde ? a.b.texto.indexOf(' ', onde) + 1 : 0
			r.textContent = (corte ? '…' : '') + a.b.texto.slice(corte, corte + 120) + (a.b.texto.length > corte + 120 ? '…' : '')
			l.append(t, r); li.append(l); lista.append(li)
		})
	}
	campo.addEventListener('focus', carregar)
	campo.addEventListener('input', function () { carregar(); procurar() })
	campo.addEventListener('keydown', function (e) {
		var primeiro = lista.querySelector('a')
		if (e.key === 'Enter' && primeiro) location.href = primeiro.href
		if (e.key === 'Escape') { campo.value = ''; procurar() }
	})
})()
