const card = document.getElementById('start-card');
const song = document.getElementById('birthday-song');
const backgroundMessages = document.querySelector('.background-messages');

card.addEventListener('click', () => {
    // Girar cartão
    card.classList.toggle('flipped');

    // Tocar música
    song.play();

    // Mostrar fundo com mensagens após o flip
    setTimeout(() => {
        backgroundMessages.classList.add('active');
    }, 800); // tempo do flip
}); 

