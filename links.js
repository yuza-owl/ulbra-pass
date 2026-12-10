// O endpoint deve aceitar um formulário POST e retornar a confirmação do cadastro.
const registrationEndpoint = '';
const rulesUrl = '';

const registrationForm = document.querySelector('#form-cadastro');

if (registrationEndpoint) {
  registrationForm.action = registrationEndpoint;
  document.querySelector('#registro').disabled = false;
  document.querySelector('#aviso-cadastro').hidden = true;
  registrationForm.removeAttribute('aria-describedby');
} else {
  registrationForm.addEventListener('submit', (event) => event.preventDefault());
}

if (rulesUrl) {
  document.querySelector('#regulamento').href = rulesUrl;
}
