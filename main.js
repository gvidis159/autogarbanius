const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q);
all('.route').forEach(a=>{a.href='https://www.google.com/maps/dir/?api=1&destination=Mb+Autogarbanius%2C+Švyturio+g.+4%2C+Tauragė';a.target='_blank';a.rel='noopener'})
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}

const clips=[
['volvo-kaina','Volvo 2.0 D','Kiek kainavo variklio remontas?','0:37'],
['bmw-m50d','BMW X6 M50d','Ką atskleidė alyvos nuotėkis?','0:54'],
['iveco-dpf','Iveco Daily 2.3','„AdBlue“ kristalai sistemoje','0:44'],
['skoda-kodiaq','Škoda Kodiaq 2.0 TDI','Kur dingo aušinimo skystis?','1:08'],
['mazda','Mazda 2.2 D','Po remonto likę gedimai','0:56'],
['stendas','Purkštukų patikra','Naujas CR-IP stendas','0:16'],
['balerina','Padangų skyrius','Linksmoji darbo pusė','0:14']]
const player=$('#player'),video=$('video')
clips.forEach(([id,title,desc,t],i)=>{
 const btn=document.createElement('button');btn.className='clip';btn.hidden=i>3
 btn.innerHTML='<span class="poster"><img loading="lazy" src="'+id+'-poster.webp" alt=""><i data-lucide="play"></i><time>'+t+'</time></span><strong>'+title+'</strong>'+desc
 btn.onclick=()=>{video.src=id+'.mp4';video.poster=id+'-poster.webp';video.title=title;player.showModal();video.play().catch(()=>{})}
 $('#gallery').append(btn)
})
$('#more').onclick=()=>{all('.clip').forEach(el=>el.hidden=false);$('#more').remove();all('.clip')[4].focus()}
player.onclose=()=>{video.pause();video.removeAttribute('src');video.load()}
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left||e.target===d&&e.clientX>d.getBoundingClientRect().right)d.close()}})
const form=$('form'),day=form.elements.day
day.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Vilnius'}).format(new Date())
day.oninput=()=>day.setCustomValidity(day.value&&[0,6].includes(day.valueAsDate.getUTCDay())?'Pasirinkite darbo dieną.':'')
all('.book').forEach(btn=>btn.onclick=()=>{if(btn.dataset.topic)form.elements.issue.value=btn.dataset.topic;$('#booking').showModal()})
form.onsubmit=e=>{
 e.preventDefault()
 const f=Object.fromEntries(new FormData(form))
 const body=encodeURIComponent('Sveiki, norėčiau užsiregistruoti vizitui.\nAutomobilis – '+f.car+'\nPaslauga arba gedimas – '+f.issue+'\nPageidaujama diena – '+f.day+'\nMano tel. '+f.phone)
 location.href=(e.submitter.value==='sms'?'sms:+37060165013'+(/iPhone|iPad/.test(navigator.userAgent)?'&':'?')+'body=':'mailto:auto.garbanius@gmail.com?subject=Vizito%20užklausa&body=')+body
}
lucide.createIcons()
