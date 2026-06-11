const dataInicio = new Date("2025-10-12");

function atualizarContador() {

    const inicio = new Date("2025-10-12T17:55:00");
    const agora = new Date();

    let diff = agora - inicio;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

    diff %= (1000 * 60 * 60 * 24);

    const horas = Math.floor(diff / (1000 * 60 * 60));

    diff %= (1000 * 60 * 60);

    const minutos = Math.floor(diff / (1000 * 60));

    diff %= (1000 * 60);

    const segundos = Math.floor(diff / 1000);

    document.getElementById("contador").innerHTML =
        `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos ❤️`;
}

setInterval(atualizarContador, 1000);

