document.addEventListener('DOMContentLoaded', () => {
    const pagina1 = document.getElementById('pagina1');
    const pagina2 = document.getElementById('pagina2');
    const contenedorVideo = document.getElementById('contenedor-video');
    const botonIniciarVideo = document.getElementById('iniciar-video');
    const videoTransicion = document.getElementById('video-transicion');
    const botonVestimenta = document.getElementById('boton-vestimenta');
    const modalVestimenta = document.getElementById('modal-vestimenta');
    const cerrarModal = document.querySelector('.cerrar-modal');

    botonIniciarVideo.addEventListener('click', () => {
        pagina1.style.display = 'none';
        contenedorVideo.style.display = 'flex';
        videoTransicion.play();
    });

    videoTransicion.addEventListener('ended', () => {
        contenedorVideo.style.display = 'none';
        pagina2.style.display = 'flex';
    });

    // Lógica para el modal de vestimenta
    botonVestimenta.addEventListener('click', (event) => {
        event.preventDefault(); // Evita que la página salte arriba
        modalVestimenta.style.display = 'block';
    });

    cerrarModal.addEventListener('click', () => {
        modalVestimenta.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target == modalVestimenta) {
            modalVestimenta.style.display = 'none';
        }
    });
});