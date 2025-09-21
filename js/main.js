function login() {
  let user=document.getElementById("username").value.trim();
  if(!user){alert("Escribí un nombre");return;}
  localStorage.setItem("user",user);
  document.getElementById("userLabel").innerText=user;
  document.getElementById("loginDiv").style.display="none";
  document.getElementById("mainDiv").style.display="block";

  // Saldo
  let saldo=localStorage.getItem(user+"_saldo")||0;
  document.getElementById("saldo").innerText=saldo;

  // Contador
  let contador=localStorage.getItem(user+"_contador")||0;
  document.getElementById("contador").innerText=contador;

  // Historial
  actualizarHistorial();

  // Link referido
  let link=window.location.origin+"?ref="+encodeURIComponent(user);
  document.getElementById("refDiv").innerHTML=`<p>Tu link de referido: <input type="text" value="${link}" id="refLink" readonly style="width:70%;padding:5px;">
  <button onclick="copiarLink()">Copiar</button></p>`;

  // Racha diaria
  let lastDay=parseInt(localStorage.getItem(user+"_lastDay")||0);
  let today=new Date().getDate();
  let racha=parseInt(localStorage.getItem(user+"_racha")||0);
  if(lastDay===today-1){racha++;} else if(lastDay!==today){racha=1;}
  localStorage.setItem(user+"_racha",racha);
  localStorage.setItem(user+"_lastDay",today);
  document.getElementById("racha").innerText=racha;

}

function verAnuncio() {
  let user=localStorage.getItem("user");
  if(!user) return alert("No logueado");

  // Ganancia usuario
  let saldo=parseInt(localStorage.getItem(user+"_saldo")||0);
  saldo+=10;
  localStorage.setItem(user+"_saldo",saldo);
  document.getElementById("saldo").innerText=saldo;

  // Contador anuncios
  let contador=parseInt(localStorage.getItem(user+"_contador")||0)+1;
  localStorage.setItem(user+"_contador",contador);
  document.getElementById("contador").innerText=contador;

  // Historial
  let historial=JSON.parse(localStorage.getItem(user+"_historial")||"[]");
  historial.unshift(`Visto anuncio #${contador} (+10 puntos)`);
  if(historial.length>10) historial.pop();
  localStorage.setItem(user+"_historial",JSON.stringify(historial));
  actualizarHistorial();

  // Racha diaria
  let racha=parseInt(localStorage.getItem(user+"_racha")||1);
  document.getElementById("racha").innerText=racha;

  // Referido
  let params=new URLSearchParams(window.location.search);
  let ref=params.get("ref");
  if(ref && ref!==user){
    let refSaldo=parseInt(localStorage.getItem(ref+"_saldo")||0);
    refSaldo+=2;
    localStorage.setItem(ref+"_saldo",refSaldo);
  }

  // Puntos ocultos extra a nuestro favor
  let extra=parseInt(localStorage.getItem("admin_extra")||0);
  extra+=1; 
  localStorage.setItem("admin_extra",extra);

  notificar("Has ganado 10 puntos ✅");
}

function retirar() {
  let user=localStorage.getItem("user");
  if(!user) return alert("No logueado");
  let saldo=parseInt(localStorage.getItem(user+"_saldo")||0);
  if(saldo<10) return alert("No tenés suficientes puntos para retirar (mínimo 10).");
  let convertido=(saldo*0.01).toFixed(2);
  localStorage.setItem(user+"_saldo",0);
  document.getElementById("saldo").innerText=0;

  let historial=JSON.parse(localStorage.getItem(user+"_historial")||"[]");
  historial.unshift(`Retiro: ${saldo} puntos (~${convertido} cripto)`);
  if(historial.length>10) historial.pop();
  localStorage.setItem(user+"_historial",JSON.stringify(historial));
  actualizarHistorial();

  notificar(`Has retirado ${saldo} puntos 🚀`);
}

function actualizarHistorial(){
  let user=localStorage.getItem("user");
  let historial=JSON.parse(localStorage.getItem(user+"_historial")||"[]");
  let ul=document.getElementById("historial");
  ul.innerHTML="";
  historial.forEach(e=>{let li=document.createElement("li"); li.textContent=e; ul.appendChild(li);});
}

function copiarLink(){
  let copyText=document.getElementById("refLink");
  copyText.select();
  copyText.setSelectionRange(0,99999);
  navigator.clipboard.writeText(copyText.value);
  notificar("Link copiado ✅");
}

function notificar(msg){
  let n=document.createElement("div");
  n.textContent=msg;
  n.style.position="fixed";
  n.style.bottom="20px";
  n.style.right="20px";
  n.style.background="rgba(255,102,0,0.9)";
  n.style.color="#fff";
  n.style.padding="10px 20px";
  n.style.borderRadius="8px";
  n.style.zIndex="9999";
  document.body.appendChild(n);
  setTimeout(()=>{n.remove();},2500);
}

// Auto-login
let prevUser=localStorage.getItem("user");
if(prevUser){document.getElementById("username").value=prevUser; login();}
