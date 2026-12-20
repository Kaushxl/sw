const WA='919805434561',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
$('#th').onclick=()=>{const d=document.documentElement,n=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=n;try{localStorage.setItem('sw-theme',n)}catch(e){}};
$('#mb').onclick=()=>$('#mb').setAttribute('aria-expanded',$('#nv').classList.toggle('open'));
$$('img[src$="logo.png"],.ph img').forEach(i=>{const h=()=>i.classList.add('hide');i.onerror=h;if(i.complete&&!i.naturalWidth)h()});
const fl=$('#fl');if(fl){const s={c:'',f:'',t:'',s:'lo'},run=()=>{const cs=$$('.car');cs.forEach(c=>c.classList.toggle('hide',(s.t&&c.dataset.t!==s.t)||(s.f&&c.dataset.f!==s.f)||(s.c&&c.dataset.c!==s.c)));
  [...cs].sort((a,b)=>(a.dataset.p-b.dataset.p)*(s.s==='hi'?-1:1)).forEach((c,i)=>c.style.order=i);$('#cnt').textContent=cs.filter(c=>!c.classList.contains('hide')).length};
  fl.onclick=e=>{const b=e.target.closest('button');if(!b)return;const g=b.parentElement;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));s[g.dataset.k]=b.dataset.v;run()}}
const est=$('#est');if(est){const dt=(d,t)=>d?new Date(d+'T'+(t||'10:00')):null,f=n=>$('#'+n).value,today=new Date().toISOString().slice(0,10);$('#epd').min=$('#erd').min=today;
  const calc=e=>{const o=$('#ec').selectedOptions[0],p=+o.dataset.p,s=dt(f('epd'),f('ept')),r=dt(f('erd'),f('ert'));
    if(e&&/^e(p|r)/.test(e.target.id)){$('#erd').min=f('epd')||today;if(s&&r&&r>s)$('#ed').value=Math.min(60,Math.ceil((r-s)/864e5))}
    $('#em').textContent=s&&r&&r<=s?'Return must be after pickup.':'';
    const d=Math.min(60,Math.max(1,+$('#ed').value||1)),t=p*d,a=d<7?p/2:t*.15;
    $('#or').textContent=inr(t);$('#ok').textContent=250*d+' km';$('#oa').textContent=inr(a);
    $('#ow').href=wa(`I want to Book a car\nCar: ${o.text}\nPickup: ${f('epd')||'TBD'} ${f('epd')?f('ept'):''}\nReturn: ${f('erd')||'TBD'} ${f('erd')?f('ert'):''}\nDays: ${d}\nTotal rent: ${inr(t)}\nAdvance: ${inr(a)}`)};est.oninput=calc;calc()}
const cf=$('#cf');if(cf){const q=new URLSearchParams(location.search).get('car');if(q)cf.car.value=q;const t=new Date().toISOString().slice(0,10);cf.pd.min=cf.rd.min=t;
  cf.onsubmit=e=>{e.preventDefault();const ph=cf.ph.value.replace(/\D/g,'').slice(-10),s=new Date(cf.pd.value+'T'+cf.pt.value),r=new Date(cf.rd.value+'T'+cf.rt.value);
    cf.ph.setCustomValidity(/^[6-9]\d{9}$/.test(ph)?'':'Enter a valid 10-digit mobile number');cf.rt.setCustomValidity(r>s?'':'Return must be after pickup');if(!cf.reportValidity())return;
    location.href=wa(`I want to Book a car\nName: ${cf.nm.value}\nPhone: ${ph}\nCar: ${cf.car.value}\nPickup: ${cf.pd.value} ${cf.pt.value}\nReturn: ${cf.rd.value} ${cf.rt.value}\nPickup preference: ${cf.pp.value}\nCustomer type: ${cf.ct.value}`)};cf.oninput=e=>e.target.setCustomValidity('')}
