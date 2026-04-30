const imgs={
  espresso:[
    'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&q=70&auto=format&fit=crop',
    'https://www.receitasnestle.com.br/sites/default/files/srh_recipes/aeab0cfc6a1a4abba620e1478b0f8e6d.jpg',
    'https://www.nespresso.com/ncp/res/uploads/recipes/Espresso%20To%CC%82nica%2003.jpg',
    'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=500&q=70&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?w=500&q=70&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=70&auto=format&fit=crop',
  ],
  filtro:[
    'https://cafestore.vteximg.com.br/arquivos/ids/158040-1000-1000/hario-v60-coador2-acrilico-transp2.jpg?v=637278645874700000',
    'https://cdn.vnda.com.br/williamsonscoffee/2023/09/15/15_9_0_069_aero.jpg?v=1694800999',
    'https://cafeconstantino.com.br/wp-content/uploads/2023/05/Constantino-Site-chemex-ambientada01.jpg',
    'https://graocafes.com.br/wp-content/uploads/2025/01/clever-dripper-ambientada.jpg',
    'https://cafecarneiro.com.br/wp-content/uploads/2021/05/cafeteira-sifao-globinho-cafe-cultura.png',
    'https://saravella.com/cdn/shop/articles/moka_final_700x500_e94428cb-762d-454c-8e38-2b1a71128413.jpg?v=1703140982',
  ],
  especiais:[
    'https://cloudfront-us-east-1.images.arcpublishing.com/eluniversal/B4YOMG7WWRBYRF5RD7GSGZBF6M.jpg',
    'https://www.estadao.com.br/resizer/v2/2V35KDIT7RGRTGDPQTWVT2TMLU.jpeg?quality=80&auth=abe13f7a55c3bad5e27113b725440788a9bd383d56f289b58accf9b249c63921&width=1200&height=630&smart=true',
    'https://img.sunset02.com/sites/default/files/spiced-oatmeal-su.jpg',
    'https://t4.ftcdn.net/jpg/03/66/95/03/360_F_366950390_lv47nSXUf1DGFuygEjPzzRhKLE3mzuFb.jpg',
    'https://www.nespresso.com/ncp/res/uploads/recipes/nespresso-recipes-Summer-Berry-Fizz.jpg',
    'https://ucarecdn.com/7dfe728c-7e3e-4d94-aa0e-417797b24902/-/crop/4016x5429/0%2C0/-/preview/-/scale_crop/496x670/-/quality/smart/-/format/preserve/',
  ],
  food:[
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=70&auto=format&fit=crop',
    'https://www.estadao.com.br/resizer/v2/53N5SVVXXVB3FMEDVNBMYS5XNY.jpg?quality=80&auth=99fe449d3dda52612a674a21a3495f4f1d6782b913fe72f4d64220c4fb0a0d44&width=720&height=410&focal=2860,1780',
    'https://lucanacozinha.com.br/wp-content/uploads/2020/10/muffin-de-amora-10.jpg',
    'https://naminhapanela.com/wp-content/uploads/2022/07/Bolo-de-chocolate-com-cafe-5.webp',
    'https://claudia.abril.com.br/wp-content/uploads/2024/08/receita-de-Tartine-aux-Saumon.jpg?crop=1&resize=1212,909',
    'https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_1:1/k%2FPhoto%2FRecipes%2F2025-02-overnight-oats%2Fovernight-oats-484',
  ]
};

const data={
  espresso:[
    {tag:'Clássico',name:'Espresso Simples',desc:'Extração de 25ml com 9 bar. Blend exclusivo com notas de chocolate amargo e nozes.',price:'R$ 9',origin:'Cerrado Mineiro'},
    {tag:'Com leite',name:'Flat White',desc:'Dupla extração coberta com microespuma sedosa. A textura perfeita em cada gole.',price:'R$ 16',origin:'Blend Especial'},
    {tag:'Assinatura',name:'Espresso Tônica',desc:'Duplo espresso sobre água tônica artesanal com raspas de laranja siciliana.',price:'R$ 19',origin:'Etiópia Yirgacheffe'},
    {tag:'Noturno',name:'Ristretto Escuro',desc:'Extração ultra-concentrada, 15ml puro. Para os que buscam intensidade máxima.',price:'R$ 11',origin:'Sumatra Mandheling'},
    {tag:'Especial',name:'Macchiato da Casa',desc:'Espresso marcado com espuma densa e um fio de mel silvestre.',price:'R$ 14',origin:'Sul da Bahia'},
    {tag:'Gelado',name:'Cold Brew 12h',desc:'Infusão a frio por 12 horas. Suave, encorpado e zero acidez.',price:'R$ 17',origin:'Matas de Minas'},
  ],
  filtro:[
    {tag:'Vertido',name:'Hario V60',desc:'Filtração por derrame manual com proporção 1:16. Clareza e delicadeza no copo.',price:'R$ 18',origin:'Etiópia Natural'},
    {tag:'Imersão',name:'Aeropress',desc:'Pressão manual com 2 minutos de imersão. Concentrado, suave e versátil.',price:'R$ 17',origin:'Colômbia Huila'},
    {tag:'Lento',name:'Chemex 500ml',desc:'Filtro duplo, extração de 5 minutos. Limpo, floral e perfeito para compartilhar.',price:'R$ 24',origin:'Quênia AA'},
    {tag:'Suave',name:'Clever Dripper',desc:'Imersão completa com filtro de papel. Equilíbrio entre french press e filtrado.',price:'R$ 16',origin:'Espírito Santo'},
    {tag:'Floral',name:'Sifão a Vácuo',desc:'Método teatral com câmara de vácuo. Sabor mais limpo e aroma intensificado.',price:'R$ 28',origin:'Burundi Honey'},
    {tag:'Altitude',name:'Moka Pot',desc:'Alta pressão em fogão. Encorpado e intenso, servido em xícara aquecida.',price:'R$ 14',origin:'Guatemala Antigua'},
  ],
  especiais:[
    {tag:'Sazonal',name:'Latte de Lavanda',desc:'Espresso duplo, leite vaporizado e xarope de lavanda orgânica da Provence.',price:'R$ 22',origin:'Blend Claro'},
    {tag:'Outono',name:'Maple Cortado',desc:'Cortado com xarope de bordo canadense e flor de sal. Complexo e surpreendente.',price:'R$ 20',origin:'Brasil Cerrado'},
    {tag:'Audacioso',name:'Spiced Oat',desc:'Leite de aveia, canela do Ceilão, cardamomo e um toque de pimenta caiena.',price:'R$ 21',origin:'Blend Escuro'},
    {tag:'Mel',name:'Honey Cappuccino',desc:'Cappuccino tradicional com mel de abelhas nativas e raspas de limão.',price:'R$ 19',origin:'Sul da Bahia'},
    {tag:'Frutal',name:'Berry Espresso Tônica',desc:'Espresso duplo, tônica, geleia de frutas silvestres e folhas de hortelã.',price:'R$ 23',origin:'Etiópia Washed'},
    {tag:'Tropical',name:'Coconut Cold Brew',desc:'Cold brew 12h com leite de coco artesanal e notas de baunilha madagascara.',price:'R$ 24',origin:'Matas de Minas'},
  ],
  food:[
    {tag:'Manhã',name:'Croissant Manteiga',desc:'Folhado em 27 camadas com manteiga francesa Échiré. Servido quentinho.',price:'R$ 16',origin:'Forno Próprio'},
    {tag:'Clássico',name:'Tostada & Ricota',desc:'Pão de fermentação natural, ricota batida com azeite e flor de sal.',price:'R$ 18',origin:'Padaria Artesanal'},
    {tag:'Doce',name:'Financier de Amêndoa',desc:'Bolo francês de amêndoa com beurre noisette. Crocante por fora, molhadinho por dentro.',price:'R$ 14',origin:'Confeitaria Própria'},
    {tag:'Especial',name:'Bolo de Café Úmido',desc:'Camadas de bolo de café com ganache de chocolate 72% e crocante de avelã.',price:'R$ 20',origin:'Receita da Casa'},
    {tag:'Salgado',name:'Tartine de Salmão',desc:'Pão sourdough, cream cheese, salmão defumado, alcaparras e endro fresco.',price:'R$ 28',origin:'Fornecedor Local'},
    {tag:'Vegano',name:'Overnight Oats',desc:'Aveia hidratada com leite vegetal, chia, frutas sazonais e granola artesanal.',price:'R$ 19',origin:'Orgânico'},
  ]
};

let curTab='espresso';
let curGuests='1';

function renderMenu(tab){
  const g=document.getElementById('menuGrid');
  g.innerHTML='';
  data[tab].forEach((item,i)=>{
    const c=document.createElement('div');
    c.className='mcard';
    c.innerHTML=`<img class="mcard-img" src="${imgs[tab][i]}" alt="${item.name}" loading="lazy"><div class="mcard-body"><div class="mcard-tag">${item.tag}</div><div class="mcard-name">${item.name}</div><p class="mcard-desc">${item.desc}</p><div class="mcard-foot"><span class="mcard-price">${item.price}</span><span class="mcard-origin">${item.origin}</span></div></div>`;
    g.appendChild(c);
    setTimeout(()=>c.classList.add('vis'),i*65);
  });
}

function switchTab(btn,tab){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  curTab=tab;
  renderMenu(tab);
}

function selG(btn,val){
  document.querySelectorAll('.gbtn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  curGuests=val;
}

function submitRes(){
  const name=document.getElementById('rName').value.trim();
  const phone=document.getElementById('rPhone').value.trim();
  const date=document.getElementById('rDate').value;
  const time=document.getElementById('rTime').value;
  const fields=[['rName',name],['rPhone',phone],['rDate',date],['rTime',time]];
  let ok=true;
  fields.forEach(([id,val])=>{
    const el=document.getElementById(id);
    if(!val){el.style.borderColor='rgba(220,80,60,.55)';ok=false}
    else el.style.borderColor='';
  });
  if(!ok)return;
  const df=new Date(date+'T12:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'long'});
  document.getElementById('resForm').style.display='none';
  const s=document.getElementById('successDiv');
  s.style.display='block';
  document.getElementById('successTxt').textContent=`${name}, sua mesa para ${curGuests} pessoa(s) no dia ${df} às ${time} está confirmada. Entraremos em contato em breve.`;
}

function scroll2(id){document.getElementById(id).scrollIntoView({behavior:'smooth'})}

const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis')});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

const menuObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){renderMenu(curTab);menuObs.unobserve(e.target)}});
},{threshold:.05});
menuObs.observe(document.getElementById('menuGrid'));

const d=new Date().getDay();
if(d>=1&&d<=5)document.getElementById('weekTag').style.display='inline';
if(d===6)document.getElementById('satTag').style.display='inline';
if(d===0)document.getElementById('sunTag').style.display='inline';

document.getElementById('rDate').min=new Date().toISOString().split('T')[0];

