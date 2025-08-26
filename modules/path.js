const path = require('path')

// Basename (apenas o nome do arquivo atual)
console.log(path.basename(__filename));

// Dirname (nome do diretório atual)
console.log(path.dirname(__filename));

// Extname (Exttensão do arquivo)
console.log(path.extname(__filename));

// Parse (criar objeto path)
console.log(path.parse(__filename));

// Join (juntar caminhos dos arquivos)
console.log(path.join(__dirname, "test",'test.html'))