

function entrar() {
let cliente = document.getElementById('login')
const c = String(cliente.value);
let pass = document.getElementById('senha')
const p = String(pass.value);
if (c === 'junior.souzahte@gmail.com' && p === '123456'){
  window.alert('Bem-Vindo Júnior Souza')
} else {
  window.alert('Email ou Senha Incorretos.')
}
}
  
