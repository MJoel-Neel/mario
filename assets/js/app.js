(() => {
  const data = window.SITE_DATA;
  const $ = id => document.getElementById(id);
  const state = { concept:"keyframes", paused:false, duration:2, delay:0, iterations:"infinite", timing:"ease-in-out", direction:"alternate", fill:"both", distance:180, rotation:180 };
  const nav=$("conceptNav"), cards=$("conceptCards"), object=$("stageObject"), stage=$("stage");
  const presets = {
    keyframes:{distance:180,rotation:180,direction:"normal",iterations:"1"},
    direction:{distance:180,rotation:0,direction:"alternate-reverse",iterations:"infinite"},
    fill:{distance:240,rotation:0,direction:"normal",iterations:"1",delay:1,fill:"forwards"},
    timing:{distance:260,rotation:0,direction:"normal",timing:"cubic-bezier(.2,.8,.2,1)"},
    repeat:{distance:220,rotation:360,direction:"normal",iterations:"5"},
    shorthand:{distance:260,rotation:360,direction:"alternate",iterations:"infinite",timing:"ease-in-out"},
    chaining:{distance:220,rotation:540,direction:"alternate",iterations:"infinite"}
  };
  function renderLists(){
    nav.innerHTML=data.concepts.map((c,i)=>`<button class="concept-tab ${c.id===state.concept?"active":""}" data-id="${c.id}"><span>${c.icon}</span><span><b>${c.title}</b><small>${c.short}</small></span><em>${String(i+1).padStart(2,"0")}</em></button>`).join("");
    cards.innerHTML=data.concepts.map((c,i)=>`<article class="concept-card"><div class="card-top"><span>${c.icon}</span><small>${String(i+1).padStart(2,"0")}</small></div><h3>${c.title}</h3><p>${c.detail}</p><button type="button" data-open="${c.id}">Tester cette notion ↗</button></article>`).join("");
    document.querySelectorAll("[data-site-name]").forEach(el=>el.textContent=data.name);
    document.title=`${data.name} — ${data.tagline}`;
  }
  function applyPreset(id){
    state.concept=id; Object.assign(state,{duration:2,delay:0,iterations:"infinite",timing:"ease-in-out",direction:"alternate",fill:"both",distance:180,rotation:180},presets[id]||{});
    for(const key of ["duration","delay","iterations","timing","direction","fill","distance","rotation"]) $(key).value=state[key];
    sync();
  }
  function cssText(){
    const d=state.duration, dist=state.distance, rot=state.rotation;
    let frames=`@keyframes motionDemo {\\n  from { transform: translateX(0) rotate(0deg); }\\n  to   { transform: translateX(${dist}px) rotate(${rot}deg); }\\n}`;
    if(state.concept==="chaining") frames=`@keyframes motionDemo {\\n  0%, 100% { transform: translateX(0) translateY(0) rotate(0); }\\n  50% { transform: translateX(${dist}px) translateY(-45px) rotate(${rot}deg); }\\n}`;
    return `${frames}\\n\\n.demo {\\n  animation: motionDemo ${d}s ${state.timing} ${state.delay}s ${state.iterations} ${state.direction} ${state.fill};\\n}`;
  }
  function sync(){
    for(const key of ["duration","delay","iterations","timing","direction","fill","distance","rotation"]) state[key]=$(key).value;
    $("durationOut").textContent=`${Number(state.duration).toFixed(1)} s`; $("delayOut").textContent=`${state.delay} s`;
    $("distanceOut").textContent=`${state.distance} px`; $("rotationOut").textContent=`${state.rotation}°`;
    const c=data.concepts.find(x=>x.id===state.concept); $("demoTitle").textContent=c.title; $("demoDescription").textContent=c.description;
    $("demoIndex").textContent=`${String(data.concepts.findIndex(x=>x.id===state.concept)+1).padStart(2,"0")} / 07`;
    nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.id===state.concept));
    $("cssCode").textContent=cssText();
    object.style.setProperty("--move",`${state.distance}px`); object.style.setProperty("--turn",`${state.rotation}deg`);
    object.style.animation=`motionDemo ${state.duration}s ${state.timing} ${state.delay}s ${state.iterations} ${state.direction} ${state.fill}`;
    if(state.concept==="chaining") object.style.animationName="motionChain"; else object.style.animationName="motionDemo";
    object.classList.toggle("is-chaining",state.concept==="chaining");
    object.style.animationPlayState=state.paused?"paused":"running";
    $("playState").textContent=state.paused?"Animation en pause":"Animation en cours";
  }
  function replay(){object.style.animation="none"; void object.offsetWidth; state.paused=false; $("pause").textContent="Ⅱ Pause"; sync();}
  nav.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)applyPreset(b.dataset.id);});
  cards.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b){applyPreset(b.dataset.open);$("lab").scrollIntoView({behavior:"smooth"});}});
  document.querySelectorAll("input,select").forEach(el=>el.addEventListener("input",()=>{state.paused=false;$("pause").textContent="Ⅱ Pause";sync();}));
  $("replay").addEventListener("click",replay); $("reset").addEventListener("click",replay);
  $("pause").addEventListener("click",()=>{state.paused=!state.paused;$("pause").textContent=state.paused?"▶ Reprendre":"Ⅱ Pause";sync();});
  $("resetSettings").addEventListener("click",()=>applyPreset(state.concept));
  $("copyCss").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(cssText());$("copyCss").textContent="Copié ✓";setTimeout(()=>$("copyCss").textContent="Copier le CSS",1400);}catch{$("copyCss").textContent="Copie indisponible";}});
  $("themeToggle").addEventListener("click",()=>document.body.classList.toggle("light"));
  $("year").textContent=new Date().getFullYear();
  renderLists(); applyPreset("keyframes");
})();

// Contrôle de la scène de course du bandeau d'accueil.
const raceScene = document.querySelector(".race-scene");
const raceToggle = document.querySelector("#raceToggle");
if (raceScene && raceToggle) {
  raceToggle.addEventListener("click", () => {
    const paused = raceScene.classList.toggle("is-paused");
    raceToggle.setAttribute("aria-pressed", String(paused));
    raceToggle.textContent = paused ? "▶ Reprendre la course" : "Ⅱ Pause la course";
  });
}


// Navigation mobile accessible.
const menuToggle = document.querySelector("#menuToggle");
const primaryNav = document.querySelector("#primaryNav");
if (menuToggle && primaryNav) {
  const closeMenu = () => {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  };
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });
  primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}
