function carregar() {
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`
if (hora >= 0 && hora < 12) {
    msg.innerHTML = 'Bom dia'
    img.src = 'img/manhã.png'
}
else if (hora >= 12 && hora < 18) {
    msg.innerHTML = 'Boa tarde'
    img.src = 'img/tarde.png'
}
else {
    msg.innerHTML = 'Boa noite'
    img.src = 'img/noite.png'
    document.body.style.background = '#000'
}
}
   
