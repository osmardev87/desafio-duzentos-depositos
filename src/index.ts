import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Caminhos corretos (respeita a estrutura de pastas)
const viewsPath = path.join(__dirname, '../views');
const publicPath = path.join(__dirname, '../public');


// CONFIGURAÇÃO SEGURA:
// Se o seu index.ts está em /src, o '../views' sobe para a raiz e entra em /views

app.set('view engine', 'ejs');
app.set('views', viewsPath);

// Configuração do caminho da pasta public


// Middleware para arquivos estáticos
app.use(express.static(publicPath));

// Log para conferir se o caminho está certo
console.log('Arquivos estáticos servidos de:', publicPath);

app.get('/', (req, res) => {
  res.render('index'); // Não coloque .ejs aqui, apenas 'index'
});

app.get('/deposito', (req, res) => {
  res.render('depositos'); // Não coloque .ejs aqui, apenas 'index'
});



// ✅ CERTO (funciona no Railway e local)
const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => console.log(`Servidor ON na porta ${PORTA}`));