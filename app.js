(()=>{
const english=()=>document.documentElement.lang==='en';
let filter='全部',route=null;const all=[...document.querySelectorAll('.lesson')],s=document.getElementById('search');
const none=document.getElementById('empty');
const matches=document.createElement('p');
matches.id='lesson-total';
matches.setAttribute('role','status');
matches.setAttribute('aria-atomic','true');
const clear=document.createElement('button');
clear.id='clear-lessons';
clear.type='button';clear.hidden=true;
none.before(matches);none.after(clear);
s.setAttribute('aria-describedby','lesson-total');
clear.addEventListener('click',()=>{
  s.value='';
  document.querySelector('[data-filter="全部"]').click();
  s.focus();
});
function update(){let n=0;const q=s.value.trim().toLowerCase();for(const x of all){const show=(filter==='全部'||x.dataset.phase===filter)&&(!q||x.textContent.toLowerCase().includes(q))&&(!route||route.includes(x.id.split('-')[1]));x.hidden=!show;if(show)n++}
  matches.textContent=english()?n+' of '+all.length+' lessons':'显示 '+n+' / '+all.length+' 章';
  clear.textContent=english()?'Clear search and filters':'清空搜索和筛选';
  none.hidden=clear.hidden=n!==0;
}
update();
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;route=null;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.getElementById('route-result').textContent=english()?'Showing lessons in the selected category.':'显示全部路线的对应筛选结果。';update()}));s.addEventListener('input',update);document.querySelectorAll('.route').forEach(b=>b.addEventListener('click',()=>{route=b.dataset.route.split(',');filter='全部';s.value='';document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter==='全部')));document.getElementById('route-result').textContent=english()?'Lessons '+route.join(', ')+' · Select All to reset.':'当前路线：'+route.join('、')+' 章；点击「全部」恢复。';update();document.getElementById('learn').scrollIntoView()}));let done={};try{const saved=JSON.parse(localStorage.getItem('fde-handbook-progress-v1')||'{}');if(saved&&typeof saved==='object')done=saved}catch{}const checks=[...document.querySelectorAll('[data-done]')];function progress(){const n=checks.filter(c=>c.checked).length;document.getElementById('progress-text').textContent=(english()?'Progress · ':'进度：')+n+' / '+checks.length;document.getElementById('progress-bar').style.width=(n/checks.length*100)+'%'}for(const c of checks){c.checked=done[c.dataset.done]===true;c.addEventListener('change',()=>{done[c.dataset.done]=c.checked;try{localStorage.setItem('fde-handbook-progress-v1',JSON.stringify(done))}catch{}progress()})}progress();for(const b of document.querySelectorAll('[data-copy]'))b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent=english()?'Copied':'已复制'}catch{let t=b.nextElementSibling;if(!t||!t.matches('textarea[data-copy-fallback]')){t=document.createElement('textarea');t.dataset.copyFallback='';t.readOnly=true;b.after(t)}t.value=b.dataset.copy;t.select();b.textContent=english()?'Select and copy':'请选择并复制'}});function roi(){const vals=['volume','minutes','wage','cost'].map(id=>document.getElementById(id));
  const output=document.getElementById('roi');
  const invalid=vals.filter(x=>{
    const bad=x.value===''||!x.validity.valid||!Number.isFinite(x.valueAsNumber);
    x.setAttribute('aria-invalid',String(bad));
    if(bad)x.setAttribute('aria-describedby','roi');
    else x.removeAttribute('aria-describedby');
    return bad;
  });
  output.toggleAttribute('data-error',invalid.length>0);
  if(invalid.length){
    const first=invalid[0];
    const name=first.labels[0].textContent.trim();
    output.textContent=english()?name+' needs a whole number from '+first.min+' to '+Number(first.max).toLocaleString('en-US')+'.':
      name+'请填写 '+first.min+' 到 '+Number(first.max).toLocaleString('zh-CN')+' 之间的有效整数。';
    document.getElementById('roi-note').textContent='';
    return;
  }
  const [v,m,w,c]=vals.map(x=>x.valueAsNumber),hours=v*m/60,net=hours*w-c;document.getElementById('roi').textContent=english()?'Potential net value · ¥'+net.toLocaleString('en-US',{maximumFractionDigits:2})+'/month':'潜在净价值：¥'+net.toLocaleString('zh-CN',{maximumFractionDigits:2})+'/月';document.getElementById('roi-note').textContent=english()?hours.toFixed(1)+' hours released per month, before setup costs and actual cash savings.':'释放工时 '+hours.toFixed(1)+' 小时/月；尚未计入一次性建设成本及实际变现比例。'}for(const x of document.querySelectorAll('.roi-grid input'))x.addEventListener('input',roi);roi();
document.addEventListener('guide-language',()=>{
 progress();roi();
 if(route)document.getElementById('route-result').textContent=english()?'Lessons '+route.join(', ')+' · Select All to reset.':'当前路线：'+route.join('、')+' 章。';
 update();
});
})();