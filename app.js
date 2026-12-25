const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰";}));
document.querySelector("#year").textContent=new Date().getFullYear();
document.querySelectorAll("[data-service]").forEach(a=>a.addEventListener("click",()=>{document.querySelector("#service").value=a.dataset.service;}));
document.querySelector(".discord-copy").addEventListener("click",async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(b.dataset.discord);b.querySelector("span").textContent="¡Copiado!";}catch{b.querySelector("span").textContent="soyaxton.";}setTimeout(()=>b.querySelector("span").textContent="Copiar",1800);});
document.querySelector("#contact-form").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent("Consulta ASTERYN | STUDIO — "+d.get("service"));const body=encodeURIComponent(`Nombre o proyecto: ${d.get("name")}\nCategoría: ${d.get("service")}\n\nDetalles:\n${d.get("details")}`);window.location.href=`mailto:asterynstore@gmail.com?subject=${subject}&body=${body}`;});
