const $=s=>document.querySelector(s);
const icons={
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
['Chicken Fillet Burger',370,'Burgers','Crispy chicken fillet in a soft sesame bun.'],
['Chicken Shawarma Platter',650,'Platters','Chicken shawarma, 2 breads, salad and special sauces.'],
['Australian Beef Burger',750,'Burgers','Australian beef, melted cheese and a toasted sesame bun.'],
['Big Deal',1400,'Deals','2 crispy chicken wraps and a 0.5 L cold drink.'],
['Crispy Chicken Strips',650,'Sides','5 chicken strips, fries and dipping sauce.'],
['Injected Chicken Nuggets',650,'Sides','6 injected nuggets, fries and garlic dip.'],
['Super Family Deal',1699,'Deals','Zinger, Chapli, Petty and Chicken Fillet burgers, large fries and a 1.5 L drink.']
];
const cakes=['Chocolate drip','Rose & gold','Lilac hearts','Blush teddy'];
const tile=i=>'<div class="tile" style="--x:'+i%4*100/3+'%;--y:'+Math.floor(i/4)*50+'%"></div>';
function nav(open){$('nav').classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open)}
$('#toggle').onclick=()=>nav(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
let slide=0;
function feature(n){
 slide=(n+3)%3;
 let [a,b,id]=[['Australian','Beef Burger',3],['Super Family','Deal',7],['Custom','Cakes',8]][slide];
 $('#visual').innerHTML=slide?tile(id):'<img src="assets/grill.webp" alt="Australian beef burger">';
 $('h1').innerHTML=a+'<br><span>'+b+'</span>';
 $('#desc').textContent=slide===2?'Birthday candles, wedding roses or a theme all your own. Plan your cake with us.':menu[id][3];
 $('#order').innerHTML=slide===2?'Design a cake '+icon('arrow'):icon('bag')+' Add to bag · '+money(menu[id][1]);
 $('#order').onclick=()=>{if(slide===2)location.hash='cakes';else{change(id,1);openBag()}};
 $('#steps').innerHTML=[0,1,2].map(i=>'<button aria-label="Feature '+(i+1)+'" aria-pressed="'+(i===slide)+'" onclick="feature('+i+')"></button>').join('');
 $('#position').textContent='0'+(slide+1)+' / 03';
}
$('#next').onclick=()=>feature(slide+1);$('#prev').onclick=()=>feature(slide-1);feature(0);
let bag={},group='All items',timer;
try{const saved=JSON.parse(localStorage.sngBag);menu.forEach((_,i)=>{if(Number.isInteger(saved[i])&&saved[i]>0&&saved[i]<=99)bag[i]=saved[i]})}catch{}
function filter(g){group=g;$('.search input').value='';render()}
$('#deals').onclick=()=>filter('Deals');
$('nav a').onclick=()=>filter('All items');
$('.search input').oninput=render;
function render(){
 $('#filters').innerHTML=['All items','Burgers','Deals','Platters','Sides'].map(s=>`<button aria-pressed="${s===group}" onclick="filter('${s}')">${s}</button>`).join('')+'<a href="#cakes">Custom cakes ↗︎</a>';
 const q=$('.search input').value.trim().toLowerCase();
 $('#grid').innerHTML=menu.map(([name,p,g,d],i)=>group!=='All items'&&g!==group||!(name+' '+d).toLowerCase().includes(q)?'':`
 <article>${tile(i)}${i===7?'<mark>Save Rs. 400</mark>':''}<div class="details"><h3>${name}</h3><p>${d}</p><div class="row"><strong>${money(p)}</strong>${qty(i)}</div></div></article>`).join('')||'<p>No matches. <button onclick="filter(\'All items\')">Reset filters</button></p>';
 $('#cart b').textContent=Object.values(bag).reduce((a,b)=>a+b,0)
}
function qty(i){let name=menu[i][0];return `<div class="qty">${bag[i]?`<button aria-label="Remove one ${name}" onclick="change(${i},-1)">−</button>${bag[i]}`:''}<button aria-label="Add ${name}" onclick="change(${i},1)" ${bag[i]===99?'disabled':''}>+</button></div>`}
function change(i,d){
 bag[i]=Math.min(99,(bag[i]||0)+d);if(!bag[i])delete bag[i];
 try{localStorage.sngBag=JSON.stringify(bag)}catch{}
 render();update();
 if(!$('dialog').open){$('#toast').textContent=menu[i][0]+' × '+(bag[i]||0);clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',1600)}
}
function update(){
 let sum=0,msg='Assalam o Alaikum Smashed’N Grill! Please confirm this order:\n';
 $('#lines').innerHTML=Object.entries(bag).map(([i,count])=>{
 let [name,price]=menu[i];sum+=price*count;msg+=count+' × '+name+' — '+money(price*count)+'\n';
 return `<div class="row line"><div>${name}<br><small>${money(price*count)}</small></div>${qty(i)}</div>`
 }).join('')||'<p>Your bag is empty.</p>';
 $('#total').textContent=money(sum);$('#checkout').hidden=!sum;$('#browse').hidden=!!sum;
 $('#send').href=wa(msg+'Subtotal '+money(sum)+'\n'+$('#notes').value.trim())
}
function openBag(){update();$('dialog').showModal()}
$('#cart').onclick=openBag;$('#notes').oninput=update;$('.close').onclick=()=>$('dialog').close();
$('#browse').onclick=()=>{$('dialog').close();filter('All items');location.hash='menu'};
render();
$('#gallery').innerHTML=cakes.map((name,i)=>`<button aria-pressed="false" onclick="pick(${i})">${tile(i+8)}${name}</button>`).join('');
let design='';
function pick(i){
 design=design===cakes[i]?'':cakes[i];
 document.querySelectorAll('#gallery button').forEach((b,j)=>b.setAttribute('aria-pressed',design===cakes[j]))
}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi'}).format(new Date());
const date=$('[type=date]');date.min=today();
$('#cakeForm').onsubmit=e=>{
 e.preventDefault();date.min=today();if(!e.target.reportValidity())return;
 let msg='Assalam o Alaikum! Please quote a custom cake.\nDesign inspiration: '+(design||'My own design');
 for(let [key,v] of new FormData(e.target))if(v.trim())msg+='\n'+key+': '+v.trim();
 location.href=wa(msg);
};
