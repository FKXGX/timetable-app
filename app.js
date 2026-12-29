const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const paths={plus:'M12 4v16M4 12h16',classes:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',pin:'M12 22S4 15 4 9a8 8 0 0 1 16 0c0 6-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',star:'M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1z',filter:'M3 6h18M6 12h12M9 18h6'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const colors=['e1eeff 174e99 398afa','eee5ff 6335a6 9861ee','d9f6ec 10624e 22b38c','ffead8 924610 f79239','ffe2ed 9f305f ef608f','dbf4fc 12617a 16adcc','fff3c9 735809 e9b011']
function css(i){let [a,b,c]=colors[i%colors.length].split(' ');return '--bg:#'+a+';--ink:#'+b+';--dot:#'+c}
const days='Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' '),today=new Date(),idx=d=>(d.getDay()+6)%7,shift=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12),hh=n=>String(n).padStart(2,'0'),fmt=m=>hh(Math.floor(m/60))+':'+hh(m%60),mins=s=>+s.slice(0,2)*60 + +s.slice(3)
let date=today,day=matchMedia('(max-width:850px)').matches,type=0,grade=0,db=JSON.parse(localStorage.getItem('week1')||'null')||{classes:['Software Dev','Mathematics','UI Design','Operating Systems','Machine Learning','Critical Skills'].map((name,id)=>({name,id,sample:true})),next:6,slots:[[0,0,9,11,'A201'],[1,0,12,13.5,'B104'],[2,0,14,16,'C302',1,1],[3,1,10,12,'B202'],[0,1,13,15,'A105',1,1],[4,1,15.5,17,'D203'],[1,2,9,10.5,'B104'],[5,2,11,12.5,'A301'],[3,2,14,16,'C102',1],[2,3,9.5,11,'C302'],[4,3,12,14,'D201',1,1],[0,3,15,16.5,'A201'],[4,4,9,10.5,'D203'],[1,4,11,13,'B104',1,1],[5,4,14,15.5,'A301'],[0,5,10,12,'A105',1],[2,6,12,13.5,'C302']].map(([id,d,a,b,r,t=0,g=0])=>({id,d,a:a*60,b:b*60,r,t,g,sample:true}))}
const course=id=>db.classes.find(c=>c.id===id),save=()=>{localStorage.setItem('week1',JSON.stringify(db));modal.close();render()},opts=(arr,i)=>arr.map((x,j)=>'<option value="'+j+'" '+(i==j?'selected':'')+'>'+esc(x)+'</option>').join('')
function chip(k,arr,i){return '<label class="chip '+(i?'active':'')+'">'+icon(k=='type'?'filter':'star')+arr[i]+icon('down')+'<select aria-label="'+k+'" onchange="filterBy(\''+k+'\',+this.value)">'+opts(arr,i)+'</select></label>'}
function move(n){date=shift(date,n*7);render()}
function pick(i){date=shift(date,i-idx(date));day=true;render()}
Object.assign(paths,{
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 15h2v2H8z',
 week:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M3 9h18M9 9v11m6-11v11',
 tune:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',math:'M4 7h6M7 4v6m7-3h6M5 15l5 5m0-5-5 5m10-4h5m-5 3h5',
 pen:'M4 20l2-6L17 3q1-1 2 0l2 2q1 1 0 2L10 18zM14 6l4 4M6 14l4 4',
 screen:'M4 4h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M12 17v4M7 21h10',
 cpu:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',check:'M4 12l5 5L20 6'
})
let phone=matchMedia('(max-width:850px)')
phone.onchange=()=>{day=phone.matches;render()}
function filters(){
show('Filters',`<form><section>${[['Session type',['All types','Lectures','Labs'],type],['Grading',['All grading','Graded','Non-graded'],grade]].map(([k,arr,v])=>'<label class="row">'+k+'<select>'+opts(arr,v)+'</select></label>').join('')}</section><button class="wide blue">Apply filters</button><button type="button" class="link wide" onclick="type=grade=0;modal.close();render()">Reset filters</button></form>`)
$('form').onsubmit=e=>{e.preventDefault();[type,grade]=[...modal.querySelectorAll('select')].map(x=>+x.value);modal.close();render()}
}
function changeView(v){day=v;render();window.scrollTo(0,0)}
function agenda(week,slots){
return '<div class="agenda">'+week.map((d,i)=>{
if(day&&i!==idx(date))return ''
let list=slots.filter(s=>s.d===i).sort((a,b)=>a.a-b.a)
if(!day&&!list.length)return ''
return `<div class="row sub"><h2>${days[i]}${day?'':', '+d.getDate()+' '+d.toLocaleString('en',{month:'short'})}</h2><span>${list.length} session${list.length===1?'':'s'}</span></div>`+list.map(s=>{
let c=course(s.id),pic=/dev|cod|program/i.test(c.name)?'code':/math|stat/i.test(c.name)?'math':/design|art/i.test(c.name)?'pen':/operating|system/i.test(c.name)?'screen':/machine|computer/i.test(c.name)?'cpu':'book'
return `<button class="entry" style="${css(c.id)}" onclick="edit(${db.slots.indexOf(s)})"><span class="times">${fmt(s.a)}<small>${fmt(s.b)}</small></span><span class="tile"><span class="titleline"><i>${icon(pic)}</i><b>${esc(c.name)}</b>${icon('right')}</span><span class="meta"><em>${s.t?'Lab':'Lecture'}</em>${s.r?'<span>'+icon('pin')+esc(s.r)+'</span>':''}${s.g?'<span class="graded">'+icon('star')+'Graded</span>':''}</span></span></button>`
}).join('')
}).join('')+(!slots.length?`<div class="empty">${icon('calendar')}<h2>${type||grade?'No matches':'No classes scheduled'}</h2><button class="link" onclick="${type||grade?'type=grade=0;render()':'edit()'}">${type||grade?'Clear filters':'Add a session'}</button></div>`:'')+'</div>'
}

function render(){
let week=days.map((_,i)=>shift(date,i-idx(date))),slots=db.slots.filter(s=>(!type||s.t===type-1)&&(!grade||s.g===2-grade)),start=Math.floor(Math.min(540,...slots.map(s=>s.a))/60),end=Math.ceil(Math.max(1020,...slots.map(s=>s.b))/60),hours=Array.from({length:end-start},(_,i)=>start+i)
let compact=phone.matches||day,active=type||grade
let tabs=`<div class="dock"><button class="${day?'chosen':''}" onclick="changeView(true)">${icon('calendar')}Day</button><button class="${day?'':'chosen'}" onclick="changeView(false)">${icon('week')}Week</button><button onclick="classes()">${icon('classes')}Classes</button></div>`
app.innerHTML=`<header><h1>Timetable</h1>${tabs}<div class="flex"><button aria-label="Filters" class="round ${active?'active':''}" onclick="filters()">${icon('tune')}</button><button class="blue round" aria-label="Add session" onclick="edit()">${icon('plus')}</button></div></header>
<nav><h2>${date.toLocaleString('en',{month:'long'})} <span>${date.getFullYear()}</span></h2><div class="flex"><button class="plain" aria-label="Previous week" onclick="move(-1)">${icon('left')}</button><button class="plain today" onclick="date=new Date();render()">Today</button><button class="plain" aria-label="Next week" onclick="move(1)">${icon('right')}</button></div></nav>
${active?'<button class="clear" onclick="type=grade=0;render()">'+[["","Lectures","Labs"][type],["","Graded","Non-graded"][grade]].filter(Boolean).join(" · ")+' &nbsp; ×</button>':''}
<div class="${compact?'list':'calendar'}"><div class="head grid">${compact?'':icon('clock')}${week.map((d,i)=>`<button onclick="pick(${i});window.scrollTo(0,0)" class="day ${(day?i===idx(date):d.toDateString()===today.toDateString())?'sel':''}">${days[i].slice(0,3)}<b>${d.getDate()}</b><span class="dots">${[...new Set(slots.filter(s=>s.d===i).map(s=>s.id))].slice(0,4).map(id=>'<i style="'+css(id)+'"></i>').join('')}</span></button>`).join('')}</div>
${compact?agenda(week,slots):`
<div class="body grid ${day?'one':''}"><div>${hours.map(h=>'<div class="time">'+fmt(h*60)+'</div>').join('')}</div>${week.map((d,i)=>{
if(day&&i!==idx(date))return ''
let list=slots.filter(s=>s.d===i).sort((a,b)=>a.a-b.a),lanes=[],until=0,group=[]
let cards=list.map(s=>{if(s.a>=until){lanes=[];group=[]}until=Math.max(until,s.b);let l=lanes.findIndex(x=>x<=s.a);if(l<0)l=lanes.length;lanes[l]=s.b;let item={s,l};group.push(item);group.forEach(x=>x.n=lanes.length);return item})
return `<div class="column ${d.toDateString()===today.toDateString()?'now':''}">${hours.map(h=>`<button class="slot" aria-label="Add ${days[i]} ${fmt(h*60)}" onclick="edit(-1,${i},${h})"></button>`).join('')}${cards.map(({s,l,n})=>{
let title=esc(course(s.id).name),room=esc(s.r),kind=s.t?'Lab':'Lecture',time=fmt(s.a)+'–'+fmt(s.b),desc=[title,time,room,kind,s.g?'Graded':'Non-graded'].join(' · ')
return `<button aria-label="${desc}" title="${desc}" onclick="edit(${db.slots.indexOf(s)})" class="event ${s.b-s.a<85?'short':''} ${s.b-s.a<56?'tiny':''}" style="${css(s.id)};top:calc(${(s.a/60-start)*100/hours.length}% + 3px);height:max(20px,calc(${(s.b-s.a)*100/60/hours.length}% - 6px));left:calc(${100*l/n}% + 4px);width:calc(${100/n}% - 8px)"><strong>${title}</strong><small>${time}</small><span class="room">${room?icon('pin')+room:''}</span><span class="tags"><em>${kind}</em>${s.g?icon('star')+'Graded':''}</span></button>`
}).join('')}</div>`}).join('')}</div>`}</div>
<div class="row foot"><div class="flex">${slots.length?slots.length+' session'+(slots.length===1?'':'s'):'No sessions'} this week</div>${db.classes.some(c=>c.sample)?'<button class="link" onclick="clearSample()">Clear sample timetable</button>':''}</div>`
}
function clearSample(){if(confirm('Remove sample sessions and unused sample classes? Your own entries will stay.')){db.slots=db.slots.filter(s=>!s.sample);db.classes=db.classes.filter(c=>!c.sample||db.slots.some(s=>s.id===c.id));db.classes.forEach(c=>c.sample=false);if(!db.classes.length)db.next=0;save()}}
function show(title,html){modal.innerHTML='<div class="row"><h2>'+title+'</h2><button class="link" onclick="modal.close()">Close</button></div>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function classes(){show('Classes','<section>'+db.classes.map(c=>`<button class="row plain" onclick="subject(${c.id})"><span class="flex"><i class="dot" style="${css(c.id)}"></i><b>${esc(c.name)}</b></span>${icon('right')}</button>`).join('')+'</section><button class="wide blue" onclick="subject()">Add class</button>'+(db.classes.some(c=>c.sample)?'<button class="wide link" onclick="clearSample()">Clear sample timetable</button>':''))}
function subject(id=-1){let c=course(id);show(c?'Edit class':'New class',`<form><section><label class="row">Name<input required maxlength="60" placeholder="Class name" value="${esc(c?.name||'')}"></label></section><button class="blue wide">Save class</button></form>${c?`<button class="wide link" onclick="edit(-1,idx(date),9,${id})">Add session</button><button class="wide link danger" id="remove">Delete class</button>`:''}`)
let input=$('input');input.focus();$('form').onsubmit=e=>{e.preventDefault();let name=input.value.trim();if(!name)return;if(c)Object.assign(c,{name,sample:false});else db.classes.push({id:db.next++,name});save();classes()}
if(c)$('#remove').onclick=()=>{if(confirm('Delete this class and all its weekly sessions?')){db.classes=db.classes.filter(x=>x!==c);db.slots=db.slots.filter(s=>s.id!==id);save();classes()}}}
function edit(index=-1,d=idx(date),h=9,id=-1){
let current=db.slots[index],selected=current?.id??id
show(current?'Edit session':'Add session',`<form><section><label class="row">Class<select id="course"><option value="-1">New class…</option>${db.classes.map(c=>`<option value="${c.id}" ${c.id===selected?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label><label class="row" id="new">Name<input id="name" maxlength=60 placeholder="Class name"></label></section><div id="times"></div>${current?'':'<button type="button" class="link wide" id="again">+ Add another time</button>'}<p>Repeats every week. Changes apply to all weeks.</p><button class="blue wide">Save ${current?'changes':'schedule'}</button></form>${current?'<button class="link danger wide" id="remove">Delete session</button>':''}`)
let sel=$('#course');sel.onchange=()=>{$('#new').style.display=sel.value==-1?'flex':'none';$('#name').required=sel.value==-1};sel.onchange()
function add(s){let box=document.createElement('section');box.innerHTML=`<label class="row">Day<select>${opts(days,s.d)}</select></label><label class="row">Starts<input type=time required value="${fmt(s.a)}"></label><label class="row">Ends<input type=time required value="${fmt(s.b)}"></label><label class="row">Room<input maxlength=30 placeholder="Room number" value="${esc(s.r)}"></label><label class="row">Type<select>${opts(['Lecture','Lab'],s.t)}</select></label><label class="row">Graded<input type=checkbox role=switch ${s.g?'checked':''}></label>${$('#times').children.length?'<button type=button class="link danger" onclick="this.parentNode.remove()">Remove time</button>':''}`;$('#times').append(box);let [a,b]=box.querySelectorAll('input');a.onchange=()=>{if(a.value&&a.value>=b.value)b.value=fmt(Math.min(1439,mins(a.value)+60))}}
function read(box){let [d,a,b,r,t,g]=box.querySelectorAll('select,input');return {d:+d.value,a:mins(a.value),b:mins(b.value),r:r.value.trim(),t:+t.value,g:+g.checked}}
add(current||{d,a:h*60,b:Math.min(1439,h*60+60),r:'',t:type===2?1:0,g:grade===1?1:0})
if(!current)$('#again').onclick=()=>{let s=read($('#times').lastChild);add({...s,d:(s.d+1)%7});modal.scrollTop=modal.scrollHeight}
else $('#remove').onclick=()=>{if(confirm('Delete this weekly session?')){db.slots.splice(index,1);save()}}
$('form').onsubmit=e=>{e.preventDefault();let list=[...$('#times').children].map(read);if(list.some(s=>s.a>=s.b))return alert('Each end time must be after its start time.');let id=+sel.value;if(id<0){let name=$('#name').value.trim();if(!name)return alert('Enter a class name.');id=db.next++;db.classes.push({id,name})}
list.forEach(s=>s.id=id);db.slots.splice(current?index:db.slots.length,current?1:0,...list);type=grade=0;date=shift(date,list[0].d-idx(date));save()}
}
render()
function filterBy(key,value){if(key==='type')type=value;else grade=value;render()}
