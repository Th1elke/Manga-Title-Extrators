// ==UserScript==
// @name         MangaDex Title Extractor PRO
// @namespace    http://tampermonkey.net/
// @version      2.0
// @match        https://mangadex.org/*
// @grant        GM_setValue
// @grant        GM_getValue
// ==/UserScript==

(function() {
    'use strict';

    let savedMangas = GM_getValue('mangaList', []);

    const panel = document.createElement('div');
    panel.style.position = 'fixed';
    panel.style.bottom = '20px';
    panel.style.right = '20px';
    panel.style.backgroundColor = '#1e1e24';
    panel.style.color = '#fff';
    panel.style.width = '300px';
    panel.style.borderRadius = '8px';
    panel.style.zIndex = '999999';
    panel.style.boxShadow = '0 4px 6px rgba(0,0,0,0.5)';
    panel.style.display = 'flex';
    panel.style.flexDirection = 'column';

    const header = document.createElement('div');
    header.innerText = 'Extrator MangaDex (Arraste aqui)';
    header.style.padding = '10px';
    header.style.backgroundColor = '#ff6740';
    header.style.borderTopLeftRadius = '8px';
    header.style.borderTopRightRadius = '8px';
    header.style.cursor = 'grab';
    header.style.fontWeight = 'bold';
    header.style.textAlign = 'center';
    header.style.userSelect = 'none';
    panel.appendChild(header);

    const content = document.createElement('div');
    content.style.padding = '15px';
    panel.appendChild(content);

    const btnExtract = document.createElement('button');
    btnExtract.innerText = 'Extrair Títulos da Página';
    btnExtract.style.padding = '10px';
    btnExtract.style.cursor = 'pointer';
    btnExtract.style.width = '100%';
    btnExtract.style.marginBottom = '10px';

    const btnClear = document.createElement('button');
    btnClear.innerText = 'Limpar Memória';
    btnClear.style.padding = '10px';
    btnClear.style.cursor = 'pointer';
    btnClear.style.width = '100%';
    btnClear.style.marginBottom = '10px';
    btnClear.style.backgroundColor = '#d9534f';
    btnClear.style.color = 'white';
    btnClear.style.border = 'none';

    const btnDownload = document.createElement('button');
    btnDownload.innerText = `Baixar TXT (${savedMangas.length} itens)`;
    btnDownload.style.padding = '10px';
    btnDownload.style.cursor = 'pointer';
    btnDownload.style.width = '100%';

    content.appendChild(btnExtract);
    content.appendChild(btnClear);
    content.appendChild(btnDownload);
    document.body.appendChild(panel);

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        header.style.cursor = 'grabbing';
        offsetX = e.clientX - panel.getBoundingClientRect().left;
        offsetY = e.clientY - panel.getBoundingClientRect().top;
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            panel.style.left = `${e.clientX - offsetX}px`;
            panel.style.top = `${e.clientY - offsetY}px`;
            panel.style.bottom = 'auto';
            panel.style.right = 'auto';
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
        header.style.cursor = 'grab';
    });

    btnExtract.addEventListener('click', () => {
        const links = document.querySelectorAll('a[href^="/title/"]');
        let addedCount = 0;

        links.forEach(link => {
            const text = link.innerText.trim();
            const lowerText = text.toLowerCase();

            if (text && lowerText !== 'aleatório' && lowerText !== 'random') {
                if (!savedMangas.includes(text)) {
                    savedMangas.push(text);
                    addedCount++;
                }
            }
        });

        GM_setValue('mangaList', savedMangas);
        btnDownload.innerText = `Baixar TXT (${savedMangas.length} itens)`;

        alert(`${addedCount} novos mangás adicionados!\nTotal salvo: ${savedMangas.length}`);
    });

    btnClear.addEventListener('click', () => {
        if(confirm('Tem certeza que deseja apagar todos os mangás salvos na memória?')) {
            savedMangas = [];
            GM_setValue('mangaList', savedMangas);
            btnDownload.innerText = `Baixar TXT (0 itens)`;
        }
    });

    btnDownload.addEventListener('click', () => {
        if (savedMangas.length === 0) {
            alert('Nenhum mangá para baixar!');
            return;
        }

        const txtContent = savedMangas.map((manga, index) => `${index + 1}. ${manga}`).join('\n');
        const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'MangaDex_Biblioteca.txt';
        document.body.appendChild(a);
        a.click();

        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
})();
