document.getElementById("btnBuscar").addEventListener("click",buscarUsuario);
async function buscarUsuario() {
    try{
        const resposta = await fetch("https://randomuser.me/api/");
        const dados = await resposta.json();
        const usuario = dados.results[0];

        document.getElementById("foto").src = usuario.picture.large;
        document.getElementById("nome").textContent = `${usuario.name.first} ${usuario.name.last}`;
        document.getElementById("email").textContent = usuario.email;
    }catch(erro){
        console.error("Erro ao buscar usuário:", erro);
        document.getElementById("nome").textContent = "Erro ao buscar usuário";
        document.getElementById("email").textContent = "";
        document.getElementById("foto").src = "";
    }
}