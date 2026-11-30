/* MG · CV profesional + extras. Para cambiar precios o textos, editar solo BASE / EXTRAS / COMBO / DATOS. */
(function(){
  var WA='5493512061051';
  var DATOS={alias:'mg.serv.ejecutivos',titular:'Micaela Belen Greggio'};
  var BASE={name:'CV profesional',price:9999,
    items:['CV profesional con diseño','Carta de presentación','Redacción del mail para postularte']};
  var EXTRAS=[
    {id:'ats',label:'Sumá tu CV versión ATS',short:'versión ATS',price:5000,
     note:'Preparado para los sistemas que usan las empresas para filtrar postulaciones.'},
    {id:'linkedin',label:'Sumá la optimización de tu LinkedIn',short:'LinkedIn',price:9000,
     note:'Requiere tener el perfil de LinkedIn ya creado.',
     cond:['Optimizamos tu perfil de LinkedIn ya creado (no creamos cuentas nuevas).',
           'La optimización de LinkedIn se hace después de entregarte los archivos finales.',
           'Podés elegir cómo hacerlo: te enviamos redactado todo lo que tenés que completar en tu perfil, o ingresamos a tu perfil y lo optimizamos nosotros.',
           'Si elegís que ingresemos, tenés 7 días desde la entrega para enviarnos los datos de acceso.']}
  ];
  /* Precio especial si marca todos los extras (null = suma normal) */
  var COMBO=null;
  var PASOS=[
    ['Armás tu pedido','Armás tu pedido y abonás el total por transferencia.','M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18M12 3l9 5H3z'],
    ['Enviás el comprobante','Nos enviás el comprobante por WhatsApp.','M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5zM9 11.5l2 2 4-4'],
    ['Te atendemos','Te atiende una persona de nuestro equipo.','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'],
    ['Elegís el diseño','Te enviamos el catálogo de plantillas de diseño para que elijas la que prefieras para tu CV.','M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
    ['Tus datos','Recolectamos tus datos.','M9 4h6v3H9zM7 5.5H5v15h14v-15h-2M8.5 12h7M8.5 16h5'],
    ['Redacción y diseño','Armamos tu CV.','M4 20l4-1 11-11-3-3L5 16zM14 6l3 3'],
    ['Revisás','Te enviamos una versión preliminar para que la revises y nos indiques si hay correcciones.','M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
    ['Recibís tu PDF','Te enviamos tu CV en PDF, listo para enviar e imprimir.','M14 3H6v18h12V7zM14 3v4h4M9 14l2 2 4-4']
  ];
  var CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.2" stroke-width="1.6"/><path d="M8 12.3l2.7 2.7L16 9.7"/></svg>';
  var WAICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.2-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6a4.2 4.2 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.2-.6-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.6-8.4z"/></svg>';
  var COPYICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/></svg>';
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}

  function heroHTML(){
    return '<div class="cvp-hero"><div class="wrap"><div>'+
      '<p class="eyebrow">Redacción ejecutiva de currículums</p>'+
      '<h1>Especialistas en <em>CV profesionales</em>.</h1>'+
      '<p class="lead">Tu CV es lo primero que ve una empresa. Lo redactamos y diseñamos a medida para que tu experiencia destaque, pase los filtros automáticos y te consiga la entrevista.</p>'+
      '<div class="ctas"><a class="btn" href="#contratar">Armá tu pedido ↓</a><a class="btn ghost" href="#proceso">Así es el proceso</a></div>'+
      '<div class="cvp-facts"><span><b>24 hs</b>hábiles de entrega</span><span><b>100%</b>online</span><span><b>Revisión</b>sin costo</span></div>'+
      '</div>'+
      '<div class="sheet-wrap" aria-label="Ejemplo ilustrativo de un CV"><div class="sheet">'+
      '<div class="nm">LAURA MÉNDEZ</div><div class="role">Analista administrativa</div><hr>'+
      '<h4>Perfil profesional</h4><p>Profesional con 6 años de experiencia en gestión administrativa y atención a clientes. Orientada a resultados, con manejo de facturación, conciliaciones y reportes.</p><hr>'+
      '<h4>Experiencia</h4><div class="row"><strong>Administración · Empresa de logística</strong><span>2021 – actualmente</span></div>'+
      '<ul><li>Reduje un 30% los tiempos de facturación mensual.</li><li>Coordinación de cobranzas con 120 cuentas activas.</li></ul>'+
      '<div class="row" style="margin-top:8px"><strong>Atención al cliente · Comercio</strong><span>2018 – 2021</span></div><hr>'+
      '<h4>Habilidades</h4><div class="chips"><span>Excel avanzado</span><span>Tango Gestión</span><span>Facturación</span><span>Trabajo en equipo</span></div>'+
      '</div><span class="note n3">Lectura en 6 segundos</span><span class="note n1">Logros medibles</span><span class="note n2">Palabras clave del puesto</span>'+
      '<p class="sample">Ejemplo ilustrativo con datos ficticios</p></div>'+
      '</div></div>';
  }
  function money(n){return '$'+n.toLocaleString('es-AR').replace(/,/g,'.')}
  function packsHTML(){
    var DOC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h4"/></svg>';
    var extras=EXTRAS.map(function(x){
      return '<label class="cvp-add"><input type="checkbox" data-extra="'+x.id+'">'+
        '<span class="box" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>'+
        '<span class="txt"><b>'+esc(x.label)+'</b><small>'+esc(x.note)+'</small></span>'+
        '<span class="amt">+'+money(x.price)+'</span></label>';
    }).join('');
    return '<section id="contratar" class="cvp-packs"><div class="wrap">'+
      '<div class="cvp-title"><p class="eyebrow">Oferta</p><h2>Armá tu pedido y empezá hoy</h2>'+
      '<p class="sub">Currículums profesionales redactados y diseñados según tu experiencia y el trabajo que buscás.</p></div>'+
      '<p class="cvp-gift"><span class="em" aria-hidden="true">🎁</span><span>Tu pedido incluye de regalo una <b>Guía para entrevistas laborales</b> y otros recursos más para organizar tu búsqueda laboral.</span></p>'+
      '<div class="cvp-one">'+
        '<div class="cvp-base">'+
          '<h3>Tu CV profesional</h3>'+
          '<div class="cvp-price"><span class="cur">$</span><span class="num">9.999</span></div>'+
          '<p class="cvp-once">Pago único</p>'+
          '<p class="cvp-cvs"><span class="docs">'+DOC+'</span>Incluye</p>'+
          '<ul class="cvp-list">'+BASE.items.map(function(i){return '<li>'+CHECK+'<span>'+esc(i)+'</span></li>'}).join('')+
          '<li class="gift"><span class="em" aria-hidden="true">🎁</span><span>De regalo: Guía para entrevistas laborales y otros recursos más para organizar tu búsqueda laboral</span></li></ul>'+
        '</div>'+
        '<div class="cvp-side">'+
          '<p class="cvp-addt">¿Querés sumar algo más?</p>'+
          '<div class="cvp-adds">'+extras+'</div>'+
          '<div class="cvp-sum"><div><small>Total</small><b id="cvpTotal">'+money(BASE.price)+'</b><span id="cvpDetail">CV profesional</span></div>'+
          '<span class="cvp-once">Pago único</span></div>'+
          '<button class="btn cvp-go" type="button" data-pack="go">Contratar ahora</button>'+
        '</div>'+
      '</div>'+
      '<p class="cvp-ready"><span aria-hidden="true">✅</span><span>Listo en 24 hs hábiles desde que recibimos tus datos</span></p>'+
      '</div></section>';
  }
  function sel(){
    var on=[].filter.call(document.querySelectorAll('[data-extra]'),function(c){return c.checked}).map(function(c){return c.getAttribute('data-extra')});
    var uniq=[];EXTRAS.forEach(function(x){if(on.indexOf(x.id)>-1)uniq.push(x)});
    var total=BASE.price+uniq.reduce(function(a,x){return a+x.price},0);
    if(COMBO&&uniq.length===EXTRAS.length)total=COMBO;
    var name=BASE.name+uniq.map(function(x){return ' + '+x.short}).join('');
    return {extras:uniq,total:total,name:name};
  }
  function refresh(src){
    if(src){var id=src.getAttribute('data-extra');[].forEach.call(document.querySelectorAll('[data-extra="'+id+'"]'),function(c){c.checked=src.checked})}
    var r=sel();
    [].forEach.call(document.querySelectorAll('#cvpTotal'),function(n){n.textContent=money(r.total)});
    [].forEach.call(document.querySelectorAll('#cvpDetail'),function(n){n.textContent=r.name});
  }
  function procHTML(){
    return '<section id="proceso" class="cvp-proc"><div class="wrap">'+
      '<div class="cvp-title"><p class="eyebrow">Paso a paso</p><h2>Así es el proceso</h2>'+
      '<p class="sub">Simple, por WhatsApp y con una persona real del otro lado.</p></div>'+
      '<ol class="cvp-steps">'+PASOS.map(function(s,i){
        return '<li><span class="cvp-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+s[2]+'"/></svg><i>'+(i+1)+'</i></span>'+
          '<h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p></li>';
      }).join('')+'</ol>'+
      '<div class="cvp-cta"><a class="btn" href="#contratar">Armar mi pedido</a></div>'+
      '</div></section>';
  }
  var BASECOND='<li>El trabajo se entrega en PDF.</li><li>No recibimos audios.</li><li>Tenés 7 días para enviar tus datos.</li><li>Una vez entregado el trabajo, tenés 72 hs para revisarlo y pedir modificaciones sin costo antes de exportar a PDF.</li>';
  function modalHTML(){
    return '<div class="cvp-ov" id="cvpOv" aria-hidden="true"><div class="cvp-modal" role="dialog" aria-modal="true" aria-labelledby="cvpTitle">'+
      '<div class="cvp-mtop"><span>Reserva de tu pedido</span><button class="cvp-x" type="button" data-close aria-label="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
      '<div class="cvp-mbody">'+
        '<h2 id="cvpTitle">Elegiste: <span data-f="name"></span> – <b>$<span data-f="price"></span></b></h2>'+
        '<span class="cvp-total">Pago único: se abona el total del pedido.</span>'+
        '<div class="cvp-step"><h3><i>1</i>Transferí el monto</h3>'+
          '<div class="cvp-bank">'+
            '<div class="cvp-alias"><div><small>Alias</small><code id="cvpAlias">'+DATOS.alias+'</code></div>'+
            '<button class="cvp-copy" type="button" id="cvpCopy">'+COPYICON+'<span>Copiar alias</span></button></div>'+
            '<div class="cvp-row"><small>Titular</small><b>'+DATOS.titular+'</b></div>'+
            '<div class="cvp-row"><small>Monto</small><b class="amt">$<span data-f="price"></span></b></div>'+
          '</div></div>'+
        '<div class="cvp-step"><h3><i>2</i>Enviá el comprobante por WhatsApp</h3>'+
          '<a class="cvp-wa" id="cvpWa" href="#" target="_blank" rel="noopener">'+WAICON+'<span>Ya transferí, enviar comprobante</span></a></div>'+
        '<div class="cvp-step"><h3><i>3</i>Listo, seguimos por WhatsApp</h3>'+
          '<p>A partir de ahí, todo el proceso se gestiona por WhatsApp. Apenas recibimos el comprobante, agendamos tu pedido y te pedimos tus datos.</p></div>'+
        '<div class="cvp-note"><h4>📌 Para tener en cuenta</h4><ul id="cvpCond">'+BASECOND+'</ul></div>'+
        '<p class="cvp-help">¿Tenés dudas? <a href="'+wa('Hola, tengo una consulta sobre los CV.')+'" target="_blank" rel="noopener">Escribinos por WhatsApp</a>.</p>'+
      '</div></div></div>';
  }

  function init(root){
    var parts=(root.getAttribute('data-cv-packs')||'hero packs proceso').split(/\s+/);
    var h='';
    if(parts.indexOf('hero')>-1)h+=heroHTML();
    if(parts.indexOf('packs')>-1)h+=packsHTML();
    if(parts.indexOf('proceso')>-1)h+=procHTML();
    root.classList.add('cvp');root.innerHTML=h;
    if(!document.getElementById('cvpOv')){
      var d=document.createElement('div');d.className='cvp';d.innerHTML=modalHTML();document.body.appendChild(d.firstChild);
      wire();
    }
  }

  var ov,lastFocus,pushed=false;
  function wire(){
    ov=document.getElementById('cvpOv');
    document.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('[data-pack]');
      if(b){e.preventDefault();open(b.getAttribute('data-pack'),true)}
    });
    document.addEventListener('change',function(e){if(e.target.matches&&e.target.matches('[data-extra]'))refresh(e.target)});
    ov.addEventListener('click',function(e){if(e.target===ov||e.target.closest('[data-close]'))close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('open'))close()});
    window.addEventListener('popstate',function(){if(ov.classList.contains('open')){pushed=false;close(true)}});
    var cb=document.getElementById('cvpCopy'),t;
    cb.addEventListener('click',function(){
      function ok(){cb.classList.add('ok');cb.querySelector('span').textContent='✓ ¡Copiado!';clearTimeout(t);t=setTimeout(function(){cb.classList.remove('ok');cb.querySelector('span').textContent='Copiar alias'},3000)}
      function legacy(){
        var ta=document.createElement('textarea');ta.value=DATOS.alias;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,99);var r=false;try{r=document.execCommand('copy')}catch(e){}
        document.body.removeChild(ta);
        if(r)ok();else{var s=getSelection(),rg=document.createRange();rg.selectNodeContents(document.getElementById('cvpAlias'));s.removeAllRanges();s.addRange(rg)}
      }
      try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(DATOS.alias).then(ok,legacy)}else legacy()}catch(e){legacy()}
    });
  }
  function open(id,push){
    var r=sel(),price=money(r.total).slice(1);
    [].forEach.call(ov.querySelectorAll('[data-f="name"]'),function(n){n.textContent=r.name});
    [].forEach.call(ov.querySelectorAll('[data-f="price"]'),function(n){n.textContent=price});
    var ul=document.getElementById('cvpCond'),extra='';
    r.extras.forEach(function(x){(x.cond||[]).forEach(function(c){extra+='<li>'+esc(c)+'</li>'})});
    ul.innerHTML=BASECOND+extra;
    document.getElementById('cvpWa').href=wa('Hola, ya aboné el '+r.name+' ($'+price+'). Te envío el comprobante.');
    lastFocus=document.activeElement;
    ov.classList.add('open');ov.setAttribute('aria-hidden','false');
    document.documentElement.classList.add('cvp-lock');
    ov.querySelector('.cvp-modal').scrollTop=0;
    if(push&&history.pushState){try{history.pushState({cvp:1},'');pushed=true}catch(e){}}
    setTimeout(function(){var x=ov.querySelector('.cvp-x');x&&x.focus({preventScroll:true})},60);
  }
  function close(fromPop){
    ov.classList.remove('open');ov.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('cvp-lock');
    if(!fromPop&&pushed){pushed=false;try{history.back()}catch(e){}}
    if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});
  }

  [].forEach.call(document.querySelectorAll('[data-cv-packs]'),init);
  /* Enlace directo con extras marcados: ?suma=ats | linkedin | ats,linkedin */
  var q=(location.search.match(/[?&](?:suma|pack)=([a-z,]+)/)||[])[1];
  if(q){q=q.replace('doble','ats').split(',');[].forEach.call(document.querySelectorAll('[data-extra]'),function(c){if(q.indexOf(c.getAttribute('data-extra'))>-1)c.checked=true});refresh()}
  window.MGPacks={open:function(id){open(id,true)}};
})();
