const produtos = [
    {nome:"Hambúrguer", preco:15},
    {nome:"Pizza", preco:30},
    {nome:"Hot Dog", preco:10},
    {nome:"Batata Frita", preco:8},
    {nome:"Refrigerante", preco:5}
];

let carrinho = [];
let pedidos = [];

function carregarMenu(){
    const menu = document.getElementById("menu");
    produtos.forEach((p,i)=>{
        menu.innerHTML += `
        <div class="item">
            <h3>${p.nome}</h3>
            <p>R$ ${p.preco}</p>
            <button onclick="addCarrinho(${i})">Adicionar</button>
        </div>`;
    });
}

function addCarrinho(index){
    carrinho.push(produtos[index]);
    atualizarCarrinho();
}

function atualizarCarrinho(){
    const lista = document.getElementById("listaCarrinho");
    const totalEl = document.getElementById("total");
    lista.innerHTML = "";
    let total = 0;
    carrinho.forEach((item,i)=>{
        total += item.preco;
        lista.innerHTML += `<li>${item.nome} - R$ ${item.preco} <span class='cancelar' onclick='removerDoCarrinho(${i})'>Cancelar</span></li>`;
    });
    totalEl.innerText = total;
}

function removerDoCarrinho(index){
    carrinho.splice(index,1);
    atualizarCarrinho();
}

function finalizarPedido(){
    if(carrinho.length === 0){ alert("Carrinho vazio!"); return; }
    const pedido = {id: pedidos.length + 1, itens: [...carrinho]};
    pedidos.push(pedido);
    carrinho = [];
    atualizarCarrinho();
    atualizarPainel();
}

function atualizarPainel(){
    const lista = document.getElementById("pedidos");
    lista.innerHTML = "";
    pedidos.forEach(p=>{
        lista.innerHTML += `<li>Pedido #${p.id} - ${p.itens.length} itens <span class='cancelar' onclick='cancelarPedido(${p.id})'>Cancelar Pedido</span></li>`;
    });
}

function cancelarPedido(id){
    pedidos = pedidos.filter(p=>p.id!==id);
    atualizarPainel();
}

carregarMenu();
