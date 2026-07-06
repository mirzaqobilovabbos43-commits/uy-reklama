let houses = [];

for(let i=1;i<=50;i++){
houses.push({
id:i,
name:"Uy " + i,
price: (20 + i) + " 000$",
address:"Toshkent " + i + " ko‘cha",
img:"https://picsum.photos/400/300?random="+i,
owner:"Abbos",
phone:"+99890123456",
telegram:"https://t.me/abbos",
room: (2 + (i%5)) + " xona",
area: (60 + i) + " m²",
sotix: (2 + (i%3)) + " sotix",
map:"https://www.google.com/maps"
});
}

function render(list){
let box = document.getElementById("houses");
box.innerHTML = "";

list.forEach(h=>{
box.innerHTML += `
<div class="card" onclick="openHouse(${h.id})">
<img src="${h.img}">
<h3>${h.name}</h3>
<p>💰 ${h.price}</p>
<p>📍 ${h.address}</p>
</div>
`;
});
}

render(houses);

// SEARCH
function searchHouse(){
let val = document.getElementById("search").value.toLowerCase();

let filtered = houses.filter(h =>
h.name.toLowerCase().includes(val) ||
h.address.toLowerCase().includes(val)
);

render(filtered);
}

// DETAIL PAGE (popup)
function openHouse(id){
let h = houses.find(x=>x.id===id);

let win = window.open();

win.document.write(`
<h1>${h.name}</h1>
<img src="${h.img}" width="300">

<p>💰 ${h.price}</p>
<p>🏠 ${h.room}</p>
<p>📏 ${h.area}</p>
<p>🌿 ${h.sotix}</p>

<p>👤 ${h.owner}</p>
<p>📞 ${h.phone}</p>

<a href="${h.telegram}" target="_blank">Telegram</a><br>
<a href="${h.map}" target="_blank">Map</a>
`);
}