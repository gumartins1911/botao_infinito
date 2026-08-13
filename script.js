const botao = document.querySelector("#botao");

botao.addEventListener("click", function() {
    if (document.body.classList.contains("escuro")) {
        document.body.classList.remove("escuro");
    } else {
        document.body.classList.add("escuro");
    }
});