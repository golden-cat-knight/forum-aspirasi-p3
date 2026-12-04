const masuk = document.getElementById('masuk');
const phase1 = document.getElementById('phase-1');
const toggle = document.getElementById('show-hide');
let password_field = document.getElementById('password');
const bubble = document.getElementById('bubble');
const phase2 = document.getElementById('phase2');


masuk.addEventListener('click', () => {
    phase1.classList.add('phase-1-hide');
    bubble.classList.add('bubble-show');
    // phase2.style.display='block';

    phase2.style.display='flex';

});
toggle.addEventListener('click', () => {
    if(password_field.type === 'password'){
        password_field.type = 'text';
    } else if (password_field.type === 'text') {
        password_field.type = 'password';
    } else {
        alert ('error');
    }
});
