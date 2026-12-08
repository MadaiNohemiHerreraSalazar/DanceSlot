// Gerencia os logins dos funcionários.
// Uso:
//   npm run usuarios -- listar
//   npm run usuarios -- criar "Nome do Professor" email@companhia.com senha123
//   npm run usuarios -- desativar email@companhia.com
//   npm run usuarios -- ativar email@companhia.com

const { inicializar } = require('../src/config/database');
const UsuarioModel = require('../src/models/usuarioModel');
const Senha = require('../src/utils/senha');

// Lê os argumentos do terminal e executa o comando escolhido.
async function main() {
  // Separa o comando e os argumentos informados depois do nome do script.
  const [comando, ...args] = process.argv.slice(2);
  await inicializar();

  // Executa a listagem dos usuários quando esse foi o comando digitado.
  if (comando === 'listar') {
    (await UsuarioModel.listar()).forEach((u) =>
      // Mostra uma mensagem no terminal.
      console.log(`${u.ativo ? 'ativo  ' : 'inativo'}  ${u.nome} <${u.email}>`)
    );
  } else if (comando === 'criar') {
    const [nome, email, senha] = args;
    if (!nome || !email || !senha) throw new Error('Uso: criar "Nome" email senha');
    if (senha.length < 6) throw new Error('A senha deve ter pelo menos 6 caracteres.');
    // Guarda em u o resultado necessário para as próximas operações.
    const u = await UsuarioModel.criar({
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      senhaHash: await Senha.gerarHash(senha),
    });
    console.log(`Login criado para ${u.nome} (${u.email}).`);
  } else if (comando === 'desativar' || comando === 'ativar') {
    // Confere a condição antes de executar o trecho seguinte.
    if (!args[0]) throw new Error(`Uso: ${comando} email`);
    // Guarda em ok o resultado necessário para as próximas operações.
    const ok = await UsuarioModel.definirAtivo(args[0].trim().toLowerCase(), comando === 'ativar');
    // Mostra uma mensagem no terminal.
    console.log(ok ? `Login ${comando === 'ativar' ? 'ativado' : 'desativado'}.` : 'E-mail não encontrado.');
  } else {
    console.log('Comandos: listar | criar "Nome" email senha | desativar email | ativar email');
  }
}

// Começa a função que será executada quando este evento acontecer.
main().catch((err) => {
  console.error('Erro:', err.message);
  process.exitCode = 1;
});
