const $=s=>document.querySelector(s);
const icons={
 cake:'M3 20h18V10H3ZM3 14q3 4 6 0 3 4 6 0 3 4 6 0M7 10V6m5 4V4m5 6V6',
 bag:'M4 7h16l1 14H3ZM8 10V6a4 4 0 0 1 8 0v4',
 arrow:'M3 12h18m-7-7 7 7-7 7',down:'M12 4v16m-7-7 7 7 7-7',
 search:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 pin:'M12 22S4 14 4 10a8 8 0 0 1 16 0q0 4-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 phone:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q4 18 3 6q0-3 1-3Z',
 menu:'M3 6h18M3 12h18M3 18h18',music:'M13 3h3q.5 4 5 5v3q-3 0-5-2v6a6 6 0 1 1-7-6v3a3 3 0 1 0 4 3Z',
 wa:'M3 21l1.3-4.7A9.5 9.5 0 1 1 8 20ZM8 7q-2 3 3 7t6 0l-3-1.5-1 1q-3-1-3.5-3.5l1-1L9 7Z'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.i));
const wa=text=>'https://wa.me/923142691750?text='+encodeURIComponent(text);
const money=n=>'Rs. '+n.toLocaleString('en-US');
const menu=[
['Combo Deal',950,'Deals','2 Zinger burgers, fries and a 0.5 L cold drink.'],
['Chicken Fillet Burger',400,'Burgers','Crispy chicken fillet in a soft sesame bun.'],
['Platter Shawarma',650,'Platters','Chicken shawarma, 2 breads, salad and special sauces.'],
['Australian Beef Burger',750,'Burgers','Australian beef, melted cheese and a toasted sesame bun.'],
['Big Deal',1400,'Deals','2 crispy chicken wraps and a 0.5 L cold drink.'],
['Chicken Strips',650,'Sides','5 chicken strips, fries and dipping sauce.'],
['Injected Nuggets',650,'Sides','6 injected nuggets, fries and garlic dip.'],
['Super Family Deal',1699,'Deals','Zinger, Chapli, Petty and Chicken Fillet burgers, large fries and a 1.5 L drink.']
];
const cakes=['Chocolate drip','Rose & gold','Lilac hearts','Blush teddy'];
cakes.push('Cherry velvet','Ivory orchids','Panda party','Baby on the way','Lilac princess','Little dino','Moon mission','Pistachio sails','Rose bouquet','Golden crescent','Graduation day','Butterfly garden','Rainbow unicorn','Bow bento','Pearl heart','Cricket pitch');
const themes=['Birthday','Nikah & bridal','Birthday','Baby shower','Romance','Nikah & bridal','Kids','Baby shower','Kids','Kids','Kids','Birthday','Romance','Nikah & bridal','Graduation','Birthday','Kids','Romance','Nikah & bridal','Kids'];
const image=[20,1,22,23,24,10,9,27];
menu[2][2]='Shawarmas';menu[5][2]=menu[6][2]='Starters';
const variants={};
function add(group,rows){
 for(const [name,p,img,p2] of rows){
  const i=menu.length;
  menu.push([name,p,group,'']);image.push(img);
  if(p2){
   const labels=name==='Fries'?['Small','Full']:['Option 1','Option 2'];
   variants[i]=i;variants[i+1]=i;
   menu[i][0]+=' · '+labels[0];menu.push([name+' · '+labels[1],p2,group,'']);image.push(img)
  }
 }
}
add('Burgers',[
 ['The Juicy Beef Smash',750,0,1200],['The S&G Beef Special',800,23,1300],
 ['The Chicken Smash',600,1,950],['Chicken Patty Burger',300,21,460],['Chicken Chapli Burger',350,11,500],
 ['Grilled Chicken Burger',550,12],['Grilled Jalapeno Burger',600,12],
 ['The Crunchy Zinger',450,1],['Zinger Decker Burger',700,1],['Injected Zinger Burger',550,21],
 ['Chicken Shami Burger',250,11],['Chicken Cheese Shami',350,11],['Double Egg Burger',300,11]]);
add('Starters',[['Korean Spicy Wings (8 pcs)',650,2],['Honey BBQ Wings (8 pcs)',650,2],['Crispy Hot Wings (10 pcs)',650,2],['Chicken Nuggets',550,9],['Chicken Nuggets (5 pcs)',280,9]]);
add('Wraps',[['Signature Beef Wraptor',800,14],['S&G Special Wrap',700,3],['The Crisper Wrap',700,24],['The Grill Wrap',750,3]]);
add('Shawarmas',[['Chicken Shawarma',300,4],['Grilled Shawarma',450,4],['Zinger Shawarma',390,3],['Injected Zinger Shawarma',450,3]]);
add('Pasta & Fries',[['Fries',250,13,380],['Loaded Fries',600,5],['Cheese Mayo Fries',530,5],['Alfredo Pasta',800,8],['Creamy Baked Pasta',750,15]]);
add('Sandwiches',[['Club Sandwich',600,6],['Grilled Sandwich',650,6],['Malai Boti Sandwich',650,6]]);
add('Paratha Rolls',[['Chicken Paratha Roll',350,7],['Grilled Paratha Roll',500,7],['Zinger Paratha Roll',450,7],['Malai Boti Paratha Roll',450,7]]);
const groups=['Burgers','Starters','Wraps','Shawarmas','Pasta & Fries','Sandwiches','Paratha Rolls'];
function tile(n){
 const a=n>=20? n-20:n, type=n>=20?'classic':n>=16?'':'food';
 return `<div class="tile ${type}" style="--x:${a%4*100/3}%;--y:${Math.floor(a/4)*(n>=20?50:100/3)}%"></div>`
}
const cakeTile=i=>i<4?tile(28+i):tile(i-4).replace('tile food','tile sweet');
$('#cats').innerHTML=groups.concat('Cakes').map((g,i)=>`<a href="#${i===7?'cakes':'menu'}" onclick="if(${i}<7)filter(groups[${i}])">${i===7?cakeTile(4):tile([0,2,3,4,8,6,7][i])}${g}</a>`).join('');
$('#poster').onclick=()=>$('#posterModal').showModal();
$('#posterModal button').onclick=()=>$('#posterModal').close();
function nav(open){$('nav').classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open)}
$('#toggle').onclick=()=>nav(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
let slide=0;
const initial=['#visual','h1','#desc','#order','#more'].map(s=>$(s).innerHTML);
function feature(n){
 slide=(n+3)%3;
 const deal=slide===1;
 const content=slide?[deal?tile(27):cakeTile(5),deal?'Super family<br><em>deal.</em>':'A cake for<br><em>your day.</em>',deal?menu[7][3]:'Browse 20 cake designs for birthdays, weddings, baby showers and more.',deal?'Shop deals · Rs. 1,699':'Browse cakes',deal?'Full menu':'Explore menu']:initial;
 ['#visual','h1','#desc','#order','#more'].forEach((s,i)=>$(s).innerHTML=content[i]);
 $('#order').href=['#menu','#offers','#cakes'][slide];$('#more').href=slide?'#menu':'#cakes';
 $('#steps').innerHTML=[0,1,2].map(i=>`<button aria-label="Feature ${i+1}" aria-pressed="${i===slide}" onclick="feature(${i})"></button>`).join('');
 $('#position').textContent='0'+(slide+1)+' / 03';
}
$('#next').onclick=()=>feature(slide+1);$('#prev').onclick=()=>feature(slide-1);feature(0);
let bag={},group='All items',timer;
try{const saved=JSON.parse(localStorage.sngBag);menu.forEach((_,i)=>{if(Number.isInteger(saved[i])&&saved[i]>0&&saved[i]<=99)bag[i]=saved[i]})}catch{}
let expanded=false;
const selection={};
function filter(g){group=g;expanded=false;$('.search input').value='';render()}
$('nav a[href="#menu"]').onclick=()=>filter('All items');
$('.search input').oninput=render;
$('#all').onclick=()=>{expanded=!expanded;render();if(!expanded)$('#menu').scrollIntoView()};
function card(i){
 const n=selection[i]||i,[title,price,g,desc]=menu[n];
 const opts=variants[i]===i?`<select aria-label="${title.split(' · ')[0]} price" onchange="selection[${i}]=Number(this.value); render()">${[i,i+1].map(j=>`<option value="${j}" ${j===n?'selected':''}>${menu[j][0].split(' · ')[1]} · ${money(menu[j][1])}</option>`).join('')}</select>`:'';
 return `<article>${tile(image[i])}${i===7?'<mark>Save Rs. 400</mark>':''}<div class="details"><small>${g}</small><h3>${title.split(' · ')[0]}</h3>${desc?'<p>'+desc+'</p>':''}${opts}<div class="row"><strong>${money(price)}</strong>${qty(n)}</div></div></article>`
}
function render(){
 $('#bundles').innerHTML=[0,4,7].map(card).join('');
 $('#filters').innerHTML=['All items',...groups,'Deals'].map(g=>`<button aria-pressed="${group===g}" onclick="filter('${g}')">${g}</button>`).join('');
 const q=$('.search input').value.toLowerCase().trim();
 let list=menu.map((_,i)=>i).filter(i=>(variants[i]===undefined||variants[i]===i)&&(group==='All items'||group===menu[i][2])&&menu[i].join(' ').toLowerCase().includes(q));
 if(group==='All items'&&!q){
 const featured=[8,26,1,2,31,40,44,5,39,3,6,48];list=[...new Set([...featured,...list])].filter(i=>variants[i]===undefined||variants[i]===i)
 }
 $('#all').hidden=list.length<=12||!!q||group!=='All items';
 $('#all').textContent=expanded?'Show fewer items':'View all '+list.length+' items';
 $('#grid').innerHTML=(expanded||$('#all').hidden?list:list.slice(0,12)).map(card).join('')||'<p>No matches. <button onclick="filter(\'All items\')">Clear filters</button></p>';
 $('#cart b').textContent=Object.values(bag).reduce((a,b)=>a+b,0)
}
function qty(i){let name=menu[i][0];return `<div class="qty">${bag[i]?`<button aria-label="Remove one ${name}" onclick="change(${i},-1)">−</button>${bag[i]}`:''}<button aria-label="Add ${name}" onclick="change(${i},1)" ${bag[i]===99?'disabled':''}>+</button></div>`}
function change(i,d){
 bag[i]=Math.min(99,(bag[i]||0)+d);if(!bag[i])delete bag[i];
 try{localStorage.sngBag=JSON.stringify(bag)}catch{}
 render();update();
 if(!$('#bag').open){$('#toast').textContent=menu[i][0]+' × '+(bag[i]||0);clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',1600)}
}
function update(){
 let sum=0,msg='Assalam o Alaikum Smashed’N Grill! Please confirm this order:\n';
 $('#lines').innerHTML=Object.entries(bag).map(([i,count])=>{
 let [name,price]=menu[i];sum+=price*count;msg+=count+' × '+name+' — '+money(price*count)+'\n';
 return `<div class="row line"><div>${name}<br><small>${money(price*count)}</small></div>${qty(i)}</div>`
 }).join('')||'<p>Your bag is empty.</p>';
 $('#total').textContent=money(sum);$('#checkout').hidden=!sum;$('#browse').hidden=!!sum;
 $('#send').href=wa(msg+'Subtotal '+money(sum)+'\n'+$('#notes').value.trim()).replace('923142691750',$('#number').value)
}
function openBag(){update();$('#bag').showModal()}
$('#cart').onclick=openBag;$('#notes').oninput=update;$('#bag .close').onclick=()=>$('#bag').close();
$('#browse').onclick=()=>{$('#bag').close();filter('All items');location.hash='menu'};
render();
$('#number').onchange=update;
let design='',theme='All designs';
function showCakes(t){
 theme=t;
 $('#themes').innerHTML=[...new Set(['All designs',...themes])].map(v=>`<button aria-pressed="${theme===v}" onclick="showCakes('${v}')">${v}</button>`).join('');
 $('#gallery').innerHTML=cakes.map((name,i)=>theme==='All designs'||themes[i]===theme?`<button aria-pressed="${design===name}" onclick="pick(${i})">${cakeTile(i)}<small>DESIGN ${String(i+1).padStart(2,'0')}</small>${name}</button>`:'').join('')
}
function pick(i){
 design=cakes[i]||'';
 $('#chosen').textContent=design?'Design '+(i+1)+' · '+design:'Your own design';
 $('#clear').hidden=!design;
 showCakes(theme);
 if(design){
 const occasion={'Kids':'Birthday','Birthday':'Birthday','Baby shower':'Baby shower','Nikah & bridal':'Nikah / Wedding','Graduation':'Graduation','Romance':'Anniversary'};
 if(!$('#cakeForm').dataset.changed)$('[name=Occasion]').value=occasion[themes[i]];
 $('#cakeForm').scrollIntoView({block:'center'})
 }
}
$('[name=Occasion]').onchange=()=>$('#cakeForm').dataset.changed='yes';
$('#clear').onclick=()=>pick(-1);pick(-1);
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi'}).format(new Date());
const date=$('[type=date]');date.min=today();
$('#cakeForm').onsubmit=e=>{
 e.preventDefault();date.min=today();if(!e.target.reportValidity())return;
 let msg='Assalam o Alaikum! Please quote a custom cake.\nDesign inspiration: '+(design||'My own design');
 for(let [key,v] of new FormData(e.target))if(v.trim())msg+='\n'+key+': '+v.trim();
 location.href=wa(msg);
};
