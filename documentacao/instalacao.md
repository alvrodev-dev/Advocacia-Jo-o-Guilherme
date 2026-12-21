# Instalação

A página funciona pelo arquivo index.html, sem instalar servidor. Para acessar por HTTP com Node.js 26, execute na pasta joao-guilherme-advocacia:

    node servidor.js

Abra http://127.0.0.1:8173/ e encerre com Ctrl+C. O servidor serve somente publico. Não é necessário iniciar o Apache.

Para recriar os materiais em outra máquina, instale Chrome, Node.js e PowerPoint para Windows. Execute na raiz do projeto:

    npm.cmd ci
    node gerar.js
    node testar.js
    node apresentacao/gerar-apresentacao.js
    powershell.exe -NoProfile -File apresentacao/exportar.ps1

Feche os arquivos de destino antes de regenerar. Os testes usam Chrome via Playwright em modo DEMO. O último script usa o PowerPoint instalado e exporta PDF e imagens de revisão. Confira as quebras de linha após alterações.

Com o servidor em execução, para repetir a auditoria em outro terminal:

    npx.cmd lighthouse http://127.0.0.1:8173/ --chrome-flags="--headless" --output=html --output-path=relatorio.html
