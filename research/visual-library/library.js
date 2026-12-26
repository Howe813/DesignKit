(()=>{
const $=id=>document.getElementById(id),make=(tag,content,cls)=>{let e=document.createElement(tag);if(content!=null)e.textContent=content;if(cls)e.className=cls;return e}
const button=(name,fn,cls)=>{let b=make('button',name,cls);b.onclick=fn;return b}
const link=(text,url)=>{let a=make('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
let db,results=[],timer=0,lastScroll=0
const list=$('list'),panel=$('focus'),keys=['scene','actions','states','sourceId'],labels=['全部场景','全部动作','全部状态','全部来源']
const source=id=>db.sources.find(s=>s.id===id)
function play(m,canvas,controls){
 const frames=m.frames,pic=make('img');pic.alt=m.trigger;canvas.replaceChildren(pic)
 const seek=make('input'),status=make('small');seek.type='range';seek.setAttribute('aria-label','当前帧');seek.min=0;seek.max=frames.length-1
 let i=0
 function frame(n){i=Math.max(0,Math.min(frames.length-1,n));pic.src=frames[i].path;seek.value=i;status.textContent=(i+1)+' / '+frames.length+' · '+frames[i].ms+' ms'}
 function stop(){clearTimeout(timer)}
 function run(scale){stop();if(i===frames.length-1)frame(0);function tick(){if(i+1<frames.length)timer=setTimeout(()=>{frame(i+1);tick()},(frames[i+1].ms-frames[i].ms)/scale)}tick()}
 function step(v){stop();frame(i+v)}
 seek.oninput=()=>step(+seek.value-i)
 controls.replaceChildren(button('原速',()=>run(1),'primary'),button('慢放 ¼',()=>run(.25)),button('暂停',stop),button('上一帧',()=>step(-1)),button('下一帧',()=>step(1)),seek,status)
 for(let f of frames){let img=new Image();img.src=f.path}frame(0)
}
function detail(item){
 clearTimeout(timer);panel.replaceChildren();if(!item)return
 const {id,title,kind,usage,limit,license,interaction,images,motion}=item
 const head=make('div',null,'bar'),modes=make('div',null,'bar'),canvas=make('div',null,'canvas'),tools=make('div',null,'bar'),meta=make('div',null,'meta'),help=make('div',null,'sub')
 head.append(button('返回列表',back,'back'),make('h1',title))
 const acts=[]
 function mode(name,fn){let b=button(name,()=>{clearTimeout(timer);canvas.replaceChildren();tools.replaceChildren();help.textContent='';for(let x of acts)x.setAttribute('aria-pressed',x===b);fn()});acts.push(b);modes.append(b)}
 if(images.length)mode('截图',()=>{const pic=make('img');pic.alt=title;canvas.append(pic);function show(obj){pic.src=obj.path;pic.alt=title+' · '+obj.state;help.replaceChildren(link('打开原图',obj.path));if(obj.url)help.append('　',link('拍摄页',obj.url));[...tools.children].forEach((x,i)=>x.setAttribute('aria-pressed',images[i]===obj))}if(images.length>1)for(let obj of images)tools.append(button(obj.state,()=>show(obj)));show(images[0])})
 for(let [i,m] of motion.entries())mode(motion.length>1?'回放 '+(i+1):'回放',()=>{help.textContent=m.trigger;play(m,canvas,tools)})
 if(interaction)mode('试用',()=>{let f=make('iframe');f.title=title;f.src=interaction;f.setAttribute('sandbox','allow-scripts');canvas.append(f);tools.append(button('重置示例',()=>f.src=interaction),link('单独打开',interaction));help.textContent='本地模拟数据，操作不会外发。'})
 if(!acts.length)canvas.append(make('p','未采集画面，请查看来源记录。'))
 else acts[0].click()
 meta.append(make('span',kind),link(source(item.sourceId).name,item.source),make('span',license),link('直达链接','#'+id))
 panel.append(head,modes,canvas,tools,help,meta,make('h2','怎么用'),make('p',usage),make('h2','使用边界'),make('p',limit))
}
function show(id){let a=results.find(x=>x.id===id)||results[0];for(let b of list.children)b.setAttribute('aria-current',b.dataset.key===a?.id);detail(a)}
function choose(id){lastScroll=scrollY;history.pushState({},'', '#'+id);document.body.classList.add('detail');show(id);if(matchMedia('(max-width:700px)').matches){window.scrollTo(0,0);panel.querySelector('button').focus()}}
function back(){history.pushState({},'',location.pathname);document.body.classList.remove('detail');window.scrollTo(0,lastScroll);list.querySelector('[aria-current=true]')?.focus({preventScroll:true})}
function filter(reset=false){
 if(reset){document.body.classList.remove('detail');history.replaceState({},'',location.pathname)}
 const words=$('search').value.toLowerCase().trim().split(/\s+/)
 results=db.items.filter(x=>keys.every(k=>!$(k).value||[x[k]].flat().includes($(k).value))&&words.every(w=>[x.id,x.title,x.scenario,x.package,x.originalUrl,x.component,x.scene,x.actions,x.states,x.kind,x.source,x.usage,source(x.sourceId).name].join(' ').toLowerCase().includes(w)))
 list.replaceChildren();$('notice').textContent=results.length+' 项参考 · '+results.filter(x=>x.motion.length).length+' 项可回放 · '+results.filter(x=>x.interaction).length+' 项可试用'
 if(!results.length){list.append(make('p','没有匹配项，试试清空筛选。'),button('查看全部',clear));detail();return}
 for(let x of results){let b=button('',()=>choose(x.id),'result'),t=make('span');if(x.thumbnail){let img=make('img');img.src=x.thumbnail;img.alt='';img.loading='lazy';b.append(img)}b.dataset.key=x.id;t.append(make('b',x.title),make('small',[x.scene,x.motion.length?'回放':'',x.interaction?'试用':x.kind].filter(Boolean).join(' · ')));b.append(t);list.append(b)}
 show(location.hash.slice(1));list.scrollTop=0
}
function clear(){for(let k of keys.concat('search'))$(k).value='';filter(true)}
async function boot(){
 db=await(await fetch('manifest.json')).json()
 for(let [i,k] of keys.entries()){let s=$(k);s.add(new Option(labels[i],''));for(let v of new Set(db.items.flatMap(x=>x[k])))s.add(new Option(k==='sourceId'?v+' '+source(v).name:v,v));s.onchange=()=>filter(true)}
 $('search').oninput=()=>filter(true);$('clear').onclick=clear;$('home').onclick=e=>{e.preventDefault();clear()}
 $('theme').onclick=e=>{let dark=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=dark?'light':'dark';e.target.textContent=dark?'深色':'浅色'}
 $('coverage').onclick=()=>$('sources').showModal()
 for(let s of db.sources){let row=make('article');row.append(link(s.id+' · '+s.name,s.url),make('p',s.gap),button('查看相关参考',()=>{$('sources').close();clear();$('sourceId').value=s.id;filter(true)}));$('coverageList').append(row)}
 function route(){let id=location.hash.slice(1);if(id&&!results.some(x=>x.id===id)&&results.length) {for(let k of keys.concat('search'))$(k).value='';filter()}document.body.classList.toggle('detail',results.some(x=>x.id===id));show(id);let b=list.querySelector('[aria-current=true]');if(id&&b)list.scrollTop=b.offsetTop-list.offsetTop}
 window.onhashchange=route;filter();route()
}
boot().catch(e=>{$('notice').textContent='加载失败，请通过本地服务打开。';$('notice').append(button('重试',()=>location.reload()));console.error(e)})
})();