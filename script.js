document.documentElement.classList.add('js');
const WHATSAPP = '5500000000000'; // número fictício
const produtos = [
  ['Camiseta Oversized Essential', 89.9, 'Camisetas', 'camiseta'],
  ['Camiseta Vértice Logo', 99.9, 'Camisetas', 'camiseta-logo'],
  ['Moletom Urban Black', 189.9, 'Moletons', 'moletom'],
  ['Calça Cargo Street', 159.9, 'Calças', 'calca'],
  ['Boné Vértice', 69.9, 'Acessórios', 'bone'],
  ['Shoulder Bag Urban', 79.9, 'Acessórios', 'bag']
];
const FOTOS = {
  'camiseta': 'https://images.pexels.com/photos/27240488/pexels-photo-27240488.jpeg?auto=compress&cs=tinysrgb&w=900',
  'camiseta-logo': 'https://burst.shopifycdn.com/photos/blank-colored-t-shirts.jpg?width=900&format=pjpg&exif=0&iptc=0',
  'moletom': 'https://images.pexels.com/photos/19461561/pexels-photo-19461561.jpeg?auto=compress&cs=tinysrgb&w=900',
  'calca': 'https://images.pexels.com/photos/35043249/pexels-photo-35043249.jpeg?auto=compress&cs=tinysrgb&w=900',
  'bone': 'https://burst.shopifycdn.com/photos/tan-colored-hat-on-monochrome-background.jpg?width=900&format=pjpg&exif=0&iptc=0',
  'bag': 'https://images.pexels.com/photos/14837856/pexels-photo-14837856.jpeg?auto=compress&cs=tinysrgb&w=900',
};
const $ = s => document.querySelector(s);
const reais = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const link = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

$('#produtos').innerHTML = produtos.map(([nome, preco, categoria, foto], i) => `
  <article class="produto" data-categoria="${categoria}">
    <figure><img src="${FOTOS[foto]}" onerror="this.onerror=null;this.src='assets/${foto}.jpg'" alt="${nome}" loading="lazy"></figure>
    <h3>${nome}</h3><p>${reais(preco)}</p>
    <div class="acoes">
      <a class="btn verde" target="_blank" rel="noopener" href="${link(`Olá! Quero comprar: ${nome} (${reais(preco)}).`)}">Comprar</a>
      <button class="btn" type="button" data-add="${i}">Adicionar</button>
    </div>
  </article>`).join('');

// Filtro
function filtrar(categoria) {
  let total = 0;
  document.querySelectorAll('.produto').forEach(p => {
    p.hidden = categoria !== 'Todos' && p.dataset.categoria !== categoria;
    if (!p.hidden) total++;
  });
  $('#vazio').hidden = total > 0;
  document.querySelectorAll('#filtros button').forEach(b => b.setAttribute('aria-pressed', b.textContent === categoria));
}
['Todos', 'Camisetas', 'Moletons', 'Calças', 'Tênis', 'Acessórios'].forEach(c => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = c;
  b.onclick = () => filtrar(c);
  $('#filtros').append(b);
});
filtrar('Todos');
document.querySelectorAll('[data-ir]').forEach(a => a.addEventListener('click', () => filtrar(a.dataset.ir)));

// Carrinho demonstrativo (zera ao recarregar)
const carrinho = [];
function desenhar() {
  $('#contador').textContent = carrinho.length;
  $('#itens').innerHTML = carrinho.map((i, n) => `<li><span>${produtos[i][0]}<br>${reais(produtos[i][1])}</span><button type="button" data-tirar="${n}">Remover</button></li>`).join('') || '<li>Seu carrinho está vazio.</li>';
  const total = carrinho.reduce((soma, i) => soma + produtos[i][1], 0);
  $('#total').textContent = `Total: ${reais(total)}`;
  $('#finalizar').hidden = !carrinho.length;
  $('#finalizar').href = link(`Olá! Quero fazer um pedido:\n${carrinho.map(i => `- ${produtos[i][0]}`).join('\n')}\nTotal: ${reais(total)}`);
}
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  const tirar = e.target.closest('[data-tirar]');
  if (add) carrinho.push(Number(add.dataset.add));
  if (tirar) carrinho.splice(Number(tirar.dataset.tirar), 1);
  if (add || tirar) desenhar();
});
$('#carrinho-btn').onclick = () => $('#carrinho').showModal();
desenhar();

// Menu mobile
const menu = $('#menu');
function abrirMenu(aberto) {
  menu.classList.toggle('aberto', aberto);
  $('#menu-btn').setAttribute('aria-expanded', aberto);
}
$('#menu-btn').onclick = () => abrirMenu(!menu.classList.contains('aberto'));
menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });

// Voltar ao topo e animações
addEventListener('scroll', () => { $('#voltar').hidden = scrollY < 500; }, { passive: true });
const observador = new IntersectionObserver(itens => itens.forEach(i => {
  if (i.isIntersecting) { i.target.classList.add('visivel'); observador.unobserve(i.target); }
}));
document.querySelectorAll('.bloco h2, .categorias, .local, .campanha h2').forEach(e => {
  e.classList.add('revelar');
  observador.observe(e);
});
