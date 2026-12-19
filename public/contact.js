// Shared by the navigation and footers. Contact details come from BIO in content.js.
(() => {
  const whatsappPath = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';
  const icons = {
    Email: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l9 6q1 .7 2 0l9-6',
    GitHub: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2',
    LinkedIn: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2ZM6 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
    Phone: 'M6.8 2c.9 0 1.5.6 1.7 1.5l.8 3.8c.1.7-.1 1.3-.6 1.8L7.1 11a16 16 0 0 0 5.9 5.9l1.9-1.6c.5-.5 1.1-.7 1.8-.6l3.8.8c.9.2 1.5.8 1.5 1.7V20a2 2 0 0 1-2.2 2A20 20 0 0 1 2 4.2 2 2 0 0 1 4 2Z'
  };
  const external = {target:'_blank', rel:'noopener noreferrer'};
  function icon({jsx}, name, size=18) {
    const paint = name==='WhatsApp' ? {fill:'currentColor',stroke:'none'} :
      {fill:'none',stroke:'currentColor',strokeWidth:'1.8',strokeLinecap:'round',strokeLinejoin:'round'};
    return jsx('svg', {'aria-hidden':'true',focusable:'false',width:size,height:size,viewBox:'0 0 24 24',...paint,
      children:jsx('path',{d:name==='WhatsApp'?whatsappPath:icons[name]})});
  }
  function links(runtime) {
    const {jsx, jsxs}=runtime;
    const rows=[
      ['Email', BIO.email, 'mailto:'+BIO.email],
      ['GitHub', '@'+new URL(BIO.github).pathname.split('/')[1], BIO.github],
      ['LinkedIn', BIO.name, BIO.linkedin],
      ['Phone', BIO.phone, 'tel:'+BIO.phone.replace(/[^+0-9]/g,'')]
    ];
    return jsxs('section',{className:'reach',id:'contact','aria-labelledby':'reach-title',children:[
      jsxs('div',{className:'reach__top',children:[
        jsx('h3',{id:'reach-title',children:'Contact details'}),
        jsxs('a',{href:BIO.whatsapp,...external,className:'reach__wa','aria-label':'Chat with '+BIO.name+' on WhatsApp',
          children:[icon(runtime,'WhatsApp',19),jsx('span',{children:'WhatsApp'})]})
      ]}),
      jsx('address',{className:'reach__links',children:rows.map(([label,value,href])=>
        jsxs('a',{href,...(href.startsWith('https:')?external:{}),className:'reach__link',children:[
          jsxs('span',{className:'reach__label',children:[icon(runtime,label),jsx('span',{children:label})]}),
          jsx('span',{className:'reach__value',children:value})
        ]},label)
      )})
    ]});
  }
  window.portfolioContact={icon,links};
  // A direct link may arrive before the homepage intro and web fonts finish.
  if (location.hash==='#contact') {
    let align=true;
    const cancel=()=>{align=false};
    for(const event of ['pointerdown','wheel','touchstart','keydown','hashchange'])
      window.addEventListener(event,cancel,{once:true,passive:true});
    const reveal=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if (align && location.hash==='#contact') document.getElementById('contact')?.scrollIntoView({behavior:'instant'});
    }));
    window.addEventListener('load',()=>document.fonts.ready.then(reveal),{once:true});
    window.addEventListener('intro:ready',reveal,{once:true});
  }
})();
