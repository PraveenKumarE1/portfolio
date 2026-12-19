const mapRoutes={"/":"index.html","/web-development/":"projects.html","/app-development/":"app-development.html","/ai-solutions/":"ai-solutions.html","/tools/":"certificates.html","/credentials/":"index.html#skills"};
window.TURBOPACK_CHUNK_BASE_PATH = new URL('assets/_next/',document.baseURI).href;
const originalMenu=new URLSearchParams(location.search).get('skills')!=='1';
const virtualRoot='https://local.example';
window.localURL=new URL(window.currentRoute+location.search+location.hash,virtualRoot);
window.localGo=function(href){
 const uri=new URL(href,window.localURL);
 const file=mapRoutes[uri.pathname]||mapRoutes[uri.pathname+'/'];
 if(!originalMenu)uri.searchParams.set("skills","1");
 if(file)location.assign(new URL(file+uri.search+uri.hash,document.baseURI).href)
};
document.addEventListener('click', e=>{
 const a=e.target.closest('a[href]');
 if(!a)return;
 const target=a.getAttribute('href');
 if(!target.startsWith('/')||target.startsWith('//'))return;
 if(a.classList.contains('doorway')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)return;
 const uri=new URL(target,localURL);
 const file=mapRoutes[uri.pathname]||mapRoutes[uri.pathname+'/'];
 if(!file)return;
 e.preventDefault(); e.stopImmediatePropagation();
 if(e.ctrlKey||e.metaKey||e.shiftKey)window.open(file+(!originalMenu?'?skills=1':'')+uri.hash,'_blank','noopener');
 else if(uri.pathname===window.currentRoute && uri.hash)document.getElementById(uri.hash.slice(1))?.scrollIntoView();
 else localGo(target);
},true);
window.addEventListener('pageshow', e=>{ if(e.persisted&&document.querySelector('.doors.through'))location.reload() });
