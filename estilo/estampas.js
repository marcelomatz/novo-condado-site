// Ampliar uma estampa: abre por cima da página, fecha com Esc, com o botão ou tocando fora, e o foco volta para ela.
// Sem este programa o toque abre a imagem sozinha.
(function () {
	var estampas = document.querySelectorAll('.gz-estampa__chapa')
	if (!estampas.length || !window.HTMLDialogElement) return
	var quadro = document.createElement('dialog'), fechar = document.createElement('button'), rolo = document.createElement('div'), imagem = document.createElement('img'), legenda = document.createElement('p'), origem = null
	quadro.className = 'gz-lupa'; rolo.className = 'gz-lupa__rolo'; rolo.tabIndex = 0
	fechar.type = 'button'; fechar.className = 'gz-lupa__fechar'; fechar.textContent = 'Fechar'
	quadro.append(fechar, rolo, legenda); rolo.append(imagem); document.body.append(quadro)
	quadro.setAttribute('aria-label', 'Estampa ampliada')
	estampas.forEach(function (a) {
		a.addEventListener('click', function (e) {
			if (e.ctrlKey || e.metaKey || e.shiftKey) return
			e.preventDefault()
			var de = a.querySelector('img')
			origem = a; imagem.src = a.getAttribute('href'); imagem.alt = de.alt
			imagem.width = de.getAttribute('width'); imagem.height = de.getAttribute('height')
			imagem.style.setProperty('--larga', de.getAttribute('width'))
			legenda.textContent = a.parentNode.querySelector('figcaption b').textContent
			quadro.showModal(); document.documentElement.classList.add('gz-parada')
			rolo.scrollLeft = 0; rolo.scrollTop = 0; fechar.focus()
		})
	})
	fechar.addEventListener('click', function () { quadro.close() })
	quadro.addEventListener('click', function (e) { if (e.target === quadro || e.target === rolo) quadro.close() })
	quadro.addEventListener('close', function () { document.documentElement.classList.remove('gz-parada'); imagem.removeAttribute('src'); if (origem) origem.focus() })
})()
