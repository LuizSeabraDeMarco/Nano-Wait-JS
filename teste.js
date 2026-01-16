// test.js
const { wait } = require('./nano-wait');

(async () => {
    console.log('=== Teste do NanoWait ===\n');

    console.log('1) Espera simples de 2 segundos adaptativa (smart + verbose):');
    await wait(2, { smart: true, profile: 'testing', verbose: true });
    console.log('Fim da espera!\n');

    console.log('2) Espera com explain mode:');
    const report = await wait(1.5, { smart: true, profile: 'ci', explain: true, verbose: true });
    console.log('Relatório do Explain Mode:');
    console.log(report);
    console.log('\nTeste concluído!');
})();
