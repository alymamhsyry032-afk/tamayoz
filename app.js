
const defaultAwards = [
  {
    id: 'hamdan',
    name: 'جائزة حمدان',
    description: 'ملف المعلم المتميز وفق محاور التخطيط، الأثر، الابتكار، الاستدامة، ونشر الثقافة.',
    standards: ['التخطيط المهني','الممارسات المتميزة','الأثر ونواتج التعلم','نشر الثقافة','الاستدامة','الدعم المجتمعي','مجتمعات التعلم','الأدلة والشواهد','تمكين الطالبات','الابتكار والبحث']
  },
  {
    id: 'mulhim',
    name: 'جائزة ملهم',
    description: 'جائزة قابلة للتخصيص حسب المعايير التي تضيفينها.',
    standards: ['الإلهام والتأثير','الابتكار','نقل الخبرة','الأثر المجتمعي','الاستدامة']
  },
  {
    id: 'distinguished_teacher',
    name: 'المعلم المتميز',
    description: 'نموذج عام قابل للتحرير لمعايير المعلم المتميز.',
    standards: ['التميز المهني','جودة الممارسة','نواتج التعلم','الشراكة المجتمعية','التطوير المهني']
  }
];

let standards = [];

const categoryLabels = {
  evidence:'مكتبة الأدلة', initiative:'مبادرة', innovation:'ابتكار', research:'بحث إجرائي',
  impact:'تعزيز أثر', sustainability:'استدامة', community:'دعم مجتمعي',
  voices:'أصحاب العلاقة', culture:'نشر ثقافة', learningCommunity:'مجتمع تعلم', studentSupport:'تمكين الطالبات'
};

const sample = [
  {id:crypto.randomUUID(),category:'evidence',award:'hamdan',standard:'الأثر ونواتج التعلم',docType:'شهادة',source:'ولي أمر',title:'شهادة ولي أمر حول أثر برنامج الدعم',description:'توثيق تحسن دافعية الطالبة بعد برنامج دعم فردي وتواصل مستمر مع الأسرة.',effect:'تحسن الدافعية والمتابعة المنزلية',impactArea:'الأسرة',sustain:'نموذج قابل للتكرار مع طالبات أخريات',metric:'تحسن ملحوظ',link:'',strength:'5'},
  {id:crypto.randomUUID(),category:'voices',award:'hamdan',standard:'نشر الثقافة',docType:'خطاب رسمي',source:'مديرة',title:'توصية مديرة المدرسة',description:'توصية مهنية توثق أثر المعلمة في نشر ثقافة التميز داخل المدرسة.',effect:'تعزيز ثقافة التميز',impactArea:'المدرسة',sustain:'استمرار نقل الخبرة داخل المدرسة',metric:'شاهد نوعي',link:'',strength:'5'},
  {id:crypto.randomUUID(),category:'culture',award:'hamdan',standard:'نشر الثقافة',docType:'فيديو',source:'معلمة',title:'نشر تجربة المختبر الرقمي لمدارس أخرى',description:'نقل التجربة من خلال لقاء مهني ومواد قابلة للمشاركة، مع توثيق المدارس المستفيدة.',effect:'انتشار الممارسة التعليمية',impactArea:'مدارس أخرى',sustain:'حقيبة تطبيقية متاحة للتكرار',metric:'3 مدارس - 24 معلمة',link:'',strength:'4'},
  {id:crypto.randomUUID(),category:'learningCommunity',award:'hamdan',standard:'مجتمعات التعلم',docType:'محضر لقاء',source:'معلمة',title:'مجتمع معلمات العلوم',description:'مجتمع مهني لتبادل الممارسات وتحليل نواتج التعلم وبناء منتجات مشتركة.',effect:'نقل الخبرة وتحسين الممارسات',impactArea:'المدرسة',sustain:'لقاء شهري ومنتجات مشتركة',metric:'12 معلمة',link:'',strength:'4'},
  {id:crypto.randomUUID(),category:'studentSupport',award:'hamdan',standard:'تمكين الطالبات',docType:'تقرير أثر',source:'المعلمة',title:'برنامج دعم القدرات والتحصيلي',description:'اختبارات تشخيصية وخطط متابعة وتحليل نتائج لدعم جاهزية الطالبات.',effect:'ارتفاع الجاهزية والتحسن التدريجي',impactArea:'الطالبات',sustain:'برنامج فصلي قابل للتطوير',metric:'150 طالبة',link:'',strength:'5'}
];


function getAwards(){
  const saved = localStorage.getItem('tamayozAwardsV10');
  if(saved) return JSON.parse(saved);
  localStorage.setItem('tamayozAwardsV10', JSON.stringify(defaultAwards));
  localStorage.setItem('tamayozActiveAwardV10', defaultAwards[0].id);
  return defaultAwards;
}
function setAwards(awards){localStorage.setItem('tamayozAwardsV10', JSON.stringify(awards));}
function getActiveAwardId(){return localStorage.getItem('tamayozActiveAwardV10') || getAwards()[0]?.id;}
function getActiveAward(){return getAwards().find(a=>a.id===getActiveAwardId()) || getAwards()[0];}
function refreshStandards(){
  const active = getActiveAward();
  standards = active ? active.standards : [];
}
function awardName(id){
  return (getAwards().find(a=>a.id===id)||{}).name || 'غير محددة';
}

function getData(){
  const saved = localStorage.getItem('tamayozExcellenceV7');
  if(saved) return JSON.parse(saved);
  localStorage.setItem('tamayozExcellenceV7', JSON.stringify(sample));
  return sample;
}
function setData(data){localStorage.setItem('tamayozExcellenceV7', JSON.stringify(data));}
function getActiveData(){ const active=getActiveAwardId(); return getData().filter(x=>(x.award || 'hamdan')===active); }

function initOptions(){
  refreshStandards();
  renderAwardSelectors();
  renderAwardsList();

  const filterStandard = document.getElementById('filterStandard');
  if(filterStandard){
    filterStandard.innerHTML = `<option value="all">كل المعايير</option>` + standards.map(s=>`<option>${s}</option>`).join('');
  }
  updateStandardOptions();
}

function renderAwardSelectors(){
  const awards = getAwards();
  const activeId = getActiveAwardId();
  const activeAwardSelect = document.getElementById('activeAwardSelect');
  if(activeAwardSelect){
    activeAwardSelect.innerHTML = awards.map(a=>`<option value="${a.id}" ${a.id===activeId?'selected':''}>${a.name}</option>`).join('');
  }
  const awardSelect = document.getElementById('award');
  if(awardSelect){
    awardSelect.innerHTML = awards.map(a=>`<option value="${a.id}" ${a.id===activeId?'selected':''}>${a.name}</option>`).join('');
  }
}

function updateStandardOptions(){
  const awardId = document.getElementById('award')?.value || getActiveAwardId();
  const award = getAwards().find(a=>a.id===awardId) || getActiveAward();
  const standardSelect = document.getElementById('standard');
  if(standardSelect){
    standardSelect.innerHTML = award.standards.map(s=>`<option>${s}</option>`).join('');
  }
}

function setActiveAward(id){
  localStorage.setItem('tamayozActiveAwardV10', id);
  refreshStandards();
  renderAwardSelectors();
  updateStandardOptions();
  render();
}

function renderAwardsList(){
  const awards = getAwards();
  const activeId = getActiveAwardId();
  const box = document.getElementById('awardsList');
  if(!box) return;
  box.innerHTML = awards.map(a=>`
    <article class="award-item">
      <h4>${a.name} ${a.id===activeId ? '<span class="tag">الحالية</span>' : ''}</h4>
      <p>${a.description || 'لا يوجد وصف.'}</p>
      <div class="award-standards">${a.standards.map(s=>`<span class="tag">${s}</span>`).join('')}</div>
      <button onclick="setActiveAward('${a.id}')">اختيار</button>
      <button class="gold" onclick="editAward('${a.id}')">تعديل</button>
      <button class="danger" onclick="deleteAward('${a.id}')">حذف</button>
    </article>
  `).join('');
}

function resetAwardForm(){
  document.getElementById('awardForm').reset();
  document.getElementById('awardEditId').value = '';
  document.getElementById('awardFormTitle').textContent = 'إضافة جائزة جديدة';
}

function editAward(id){
  const award = getAwards().find(a=>a.id===id);
  if(!award) return;
  document.getElementById('awardEditId').value = award.id;
  document.getElementById('awardName').value = award.name;
  document.getElementById('awardDescription').value = award.description || '';
  document.getElementById('awardStandards').value = award.standards.join('\\n');
  document.getElementById('awardFormTitle').textContent = 'تعديل الجائزة';
  location.hash = '#awards-admin';
}

function deleteAward(id){
  const awards = getAwards();
  if(awards.length <= 1){
    alert('يجب أن تبقى جائزة واحدة على الأقل.');
    return;
  }
  if(!confirm('هل تريدين حذف هذه الجائزة؟ لن تُحذف الشواهد، لكن قد تحتاجين إعادة ربطها بجائزة أخرى.')) return;
  const nextAwards = awards.filter(a=>a.id!==id);
  setAwards(nextAwards);
  if(getActiveAwardId()===id) localStorage.setItem('tamayozActiveAwardV10', nextAwards[0].id);
  initOptions();
  render();
}

document.addEventListener('submit', function(e){
  if(e.target && e.target.id === 'awardForm'){
    e.preventDefault();
    const awards = getAwards();
    const editId = document.getElementById('awardEditId').value;
    const name = document.getElementById('awardName').value.trim();
    const description = document.getElementById('awardDescription').value.trim();
    const standardsList = document.getElementById('awardStandards').value.split('\\n').map(s=>s.trim()).filter(Boolean);
    if(!standardsList.length){ alert('أضيفي معيارًا واحدًا على الأقل.'); return; }
    const id = editId || ('award_' + Date.now());
    const item = {id, name, description, standards: standardsList};
    const idx = awards.findIndex(a=>a.id===id);
    if(idx >= 0) awards[idx] = item; else awards.push(item);
    setAwards(awards);
    localStorage.setItem('tamayozActiveAwardV10', id);
    resetAwardForm();
    initOptions();
    render();
  }
});


function scoreForStandard(items){
  if(!items.length) return 0;
  const sourceScore = Math.min(new Set(items.map(x=>x.source).filter(Boolean)).size / 5, 1) * 25;
  const effectScore = items.filter(x=>x.effect).length / items.length * 25;
  const sustainScore = items.filter(x=>x.sustain).length / items.length * 25;
  const strengthScore = items.reduce((a,b)=>a+Number(b.strength||3),0) / (items.length*5) * 25;
  return Math.round(sourceScore + effectScore + sustainScore + strengthScore);
}

function overallScore(data){
  if(!data.length) return 0;
  const covered = new Set(data.map(x=>x.standard)).size / standards.length * 25;
  const effect = data.filter(x=>x.effect).length / data.length * 25;
  const sustain = data.filter(x=>x.sustain).length / data.length * 25;
  const sources = Math.min(new Set(data.map(x=>x.source).filter(Boolean)).size / 7, 1) * 25;
  return Math.round(covered + effect + sustain + sources);
}

function render(){
  const data = getActiveData();
  const ready = overallScore(data);
  document.getElementById('readyScore').textContent = ready + '%';
  document.getElementById('readyBar').style.width = ready + '%';
  document.getElementById('readyText').textContent = ready >= 90 ? 'ملف قوي ومهيأ للمنافسة مع الحاجة للمراجعة النهائية.' : 'الملف يحتاج تعزيز بعض المعايير والأدلة.';

  renderKpis(data);
  renderCharts(data);
  renderCommandCenter(data);
  renderStandards(data);
  renderManager();
  renderImpactResults(data);
  renderEvidenceResults(data);
}

function renderKpis(data){
  const kpis = [
    ['إجمالي الشواهد', data.length],
    ['معايير مغطاة', new Set(data.map(x=>x.standard)).size],
    ['مصادر مختلفة', new Set(data.map(x=>x.source)).size],
    ['أدلة أثر', data.filter(x=>x.effect).length],
    ['أدلة استدامة', data.filter(x=>x.sustain).length],
    ['مدارس/مجتمعات', data.filter(x=>x.impactArea==='مدارس أخرى' || x.category==='learningCommunity').length],
    ['شهادات نوعية', data.filter(x=>['ولي أمر','مديرة','مشرفة'].includes(x.source)).length],
    ['شواهد عالية القوة', data.filter(x=>Number(x.strength)>=4).length]
  ];
  document.getElementById('kpis').innerHTML = kpis.map(k=>`<div class="kpi"><b>${k[1]}</b><span>${k[0]}</span></div>`).join('');
  renderSmartMetrics(data);
}

function renderSmartMetrics(data){
  const total = data.length || 1;
  const ready = overallScore(data);
  const impact = Math.round(data.filter(x=>x.effect).length / total * 100);
  const sustain = Math.round(data.filter(x=>x.sustain).length / total * 100);
  const source = Math.round(Math.min(new Set(data.map(x=>x.source).filter(Boolean)).size / 7, 1) * 100);
  const standard = Math.round(new Set(data.map(x=>x.standard)).size / standards.length * 100);

  setRing('bigRing','bigRingText',ready);
  setRing('impactRing','impactRingText',impact);
  setRing('sustainRing','sustainRingText',sustain);
  setRing('sourceRing','sourceRingText',source);
  setRing('standardRing','standardRingText',standard);

  const alerts = [];
  if(ready >= 90) alerts.push(['good','ملف التميز قوي ومهيأ للعرض أمام المحكمين.']);
  if(standard < 80) alerts.push(['warn','يوجد معايير تحتاج شواهد إضافية لرفع التغطية.']);
  if(source < 70) alerts.push(['warn','يفضل تنويع مصادر الشواهد: ولي أمر، مديرة، مشرفة، دعم مجتمعي.']);
  if(sustain < 80) alerts.push(['danger','الاستدامة تحتاج توثيق أقوى لكل مبادرة أو أثر.']);
  if(impact < 80) alerts.push(['warn','أضيفي مؤشرات أثر كمية أو نوعية لرفع قوة الملف.']);
  if(!alerts.length) alerts.push(['good','المؤشرات متوازنة ولا توجد ملاحظات حرجة.']);

  document.getElementById('smartAlerts').innerHTML = alerts.map(a=>`<div class="alert ${a[0]}">${a[1]}</div>`).join('');
}

function setRing(id,textId,value){
  const deg = Math.round(value * 3.6);
  const el = document.getElementById(id);
  if(el){
    el.style.background = `conic-gradient(var(--teal) 0 ${deg}deg, #E2E8F0 ${deg}deg 360deg)`;
    document.getElementById(textId).textContent = value + '%';
  }
}

function renderCharts(data){
  const standardCounts = {};
  standards.forEach(s=>standardCounts[s]=data.filter(x=>x.standard===s).length);
  drawBar('standardChart', standardCounts);

  const sources = {};
  data.forEach(x=>sources[x.source]=(sources[x.source]||0)+1);
  drawBar('sourceChart', sources);

  const strengths = {'عالٍ جدًا':data.filter(x=>x.strength==='5').length,'عالٍ':data.filter(x=>x.strength==='4').length,'متوسط':data.filter(x=>x.strength==='3').length,'بحاجة تعزيز':data.filter(x=>x.strength==='2').length};
  drawBar('strengthChart', strengths);

  const cats = {};
  Object.entries(categoryLabels).forEach(([k,v])=>cats[v]=data.filter(x=>x.category===k).length);
  drawBar('categoryChart', cats);

  renderMatrix(data);
  renderReadinessTable(data);
}

function renderMatrix(data){
  const areas = ['الطالبات','المدرسة','الأسرة','المجتمع','مدارس أخرى'];
  document.getElementById('matrixChart').innerHTML = areas.map(area=>{
    const items = data.filter(x=>x.impactArea===area);
    const effect = items.filter(x=>x.effect).length;
    const sustain = items.filter(x=>x.sustain).length;
    return `<div class="matrix-cell"><b>${items.length}</b>${area}<br><small>أثر ${effect} | استدامة ${sustain}</small></div>`;
  }).join('');
}

function renderReadinessTable(data){
  document.getElementById('readinessTable').innerHTML = standards.map(s=>{
    const items = data.filter(x=>x.standard===s);
    const pct = scoreForStandard(items);
    return `<div class="readiness-row">
      <b>${s}</b>
      <span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span>
      <b>${pct}%</b>
    </div>`;
  }).join('');
}

function drawBar(id, obj){
  const max = Math.max(1,...Object.values(obj));
  document.getElementById(id).innerHTML = Object.entries(obj).map(([k,v])=>`
    <div class="bar-row">
      <span class="bar-label">${k}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${(v/max)*100}%"></span></span>
      <b>${v}</b>
    </div>`).join('');
}

function renderStandards(data){
  document.getElementById('standardsGrid').innerHTML = standards.map(s=>{
    const items = data.filter(x=>x.standard===s);
    const pct = scoreForStandard(items);
    const sources = new Set(items.map(x=>x.source)).size;
    const impact = items.filter(x=>x.effect).length;
    const sustain = items.filter(x=>x.sustain).length;
    const need = items.length === 0 ? 'يحتاج إضافة شواهد' : pct < 80 ? 'يحتاج تعزيز الأثر أو تنويع المصادر' : 'قوي';
    return `<article class="standard-card">
      <div class="standard-head"><h3>${s}</h3><div class="pct">${pct}%</div></div>
      <div class="ring-line"><span style="width:${pct}%"></span></div>
      <div class="mini-metrics">
        <span>الشواهد: ${items.length}</span><span>المصادر: ${sources}</span>
        <span>الأثر: ${impact}</span><span>الاستدامة: ${sustain}</span>
      </div>
      <p><b>التوصية:</b> ${need}</p>
      <div class="tags">${items.slice(0,3).map(x=>`<span class="tag">${x.title}</span>`).join('')}</div>
      <button onclick="showStandard('${s}')">عرض الأدلة</button>
    </article>`;
  }).join('');
}

function renderManager(){
  const data = getFilteredManagerData();
  document.getElementById('managerRows').innerHTML = data.map(item=>`
    <tr>
      <td><b>${item.title}</b><br><span class="tag">${categoryLabels[item.category]}</span><span class="tag">${item.docType}</span></td>
      <td><span class="tag">${item.standard}</span></td>
      <td>${item.source}</td>
      <td>${item.effect || '-'}</td>
      <td>${item.sustain || '-'}</td>
      <td>
        <button onclick="viewItem('${item.id}')">عرض</button>
        <button class="gold" onclick="editItem('${item.id}')">تعديل</button>
        <button class="danger" onclick="deleteItem('${item.id}')">حذف</button>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="6">لا توجد نتائج.</td></tr>`;
}

function getFilteredManagerData(){
  const q = (document.getElementById('searchInput')?.value || '').trim();
  const standard = document.getElementById('filterStandard')?.value || 'all';
  const source = document.getElementById('filterSource')?.value || 'all';
  return getActiveData().filter(x=>{
    const matchQ = !q || [x.title,x.standard,x.source,x.description,x.effect,x.sustain].join(' ').includes(q);
    const matchS = standard === 'all' || x.standard === standard;
    const matchSource = source === 'all' || x.source === source;
    return matchQ && matchS && matchSource;
  });
}

function card(item){
  return `<article class="item">
    <h3>${item.title}</h3>
    <div>
      <span class="tag">${categoryLabels[item.category]}</span>
      <span class="tag">الجائزة: ${awardName(item.award || 'hamdan')}</span><span class="tag">المعيار: ${item.standard}</span>
      <span class="tag">المصدر: ${item.source}</span>
      <span class="tag">${item.docType}</span>
      <span class="tag">مجال الأثر: ${item.impactArea}</span>
    </div>
    <p>${item.description}</p>
    <p><b>الأثر:</b> ${item.effect || '-'}</p>
    <p><b>الاستدامة:</b> ${item.sustain || '-'}</p>
    <p><b>المؤشر:</b> ${item.metric || '-'}</p>
    ${item.link ? `<p><a href="${item.link}" target="_blank">فتح الشاهد</a></p>` : ''}
    <button onclick="viewItem('${item.id}')">عرض كبصمة أثر</button>
    <button class="gold" onclick="editItem('${item.id}')">تعديل</button>
    <button class="danger" onclick="deleteItem('${item.id}')">حذف</button>
  </article>`;
}

function viewItem(id){
  const item = getData().find(x=>x.id===id);
  if(!item) return;
  document.getElementById('viewerBox').className = 'viewer-box';
  document.getElementById('viewerBox').innerHTML = `
    <h3>${item.title}</h3>
    <div>
      <span class="tag">${categoryLabels[item.category]}</span>
      <span class="tag">الجائزة: ${awardName(item.award || 'hamdan')}</span><span class="tag">المعيار: ${item.standard}</span>
      <span class="tag">المصدر: ${item.source}</span>
      <span class="tag">${item.docType}</span>
      <span class="tag">قوة الشاهد: ${strengthText(item.strength)}</span>
    </div>
    <p>${item.description}</p>
    <div class="mini-metrics">
      <span><b>الأثر:</b><br>${item.effect || '-'}</span>
      <span><b>مجال الأثر:</b><br>${item.impactArea || '-'}</span>
      <span><b>الاستدامة:</b><br>${item.sustain || '-'}</span>
      <span><b>المؤشر:</b><br>${item.metric || '-'}</span>
    </div>
    ${item.link ? `<p><a href="${item.link}" target="_blank">فتح الشاهد</a></p>` : ''}
    <button class="gold" onclick="editItem('${item.id}')">تعديل</button>
    <button class="danger" onclick="deleteItem('${item.id}')">حذف</button>
  `;
  location.hash = '#viewer';
}

function strengthText(v){return {'5':'عالٍ جدًا','4':'عالٍ','3':'متوسط','2':'بحاجة لتعزيز'}[v] || 'متوسط';}

function showStandard(standard){
  const items = getActiveData().filter(x=>x.standard===standard);
  document.getElementById('viewerBox').className = 'viewer-box';
  document.getElementById('viewerBox').innerHTML = `<h3>${standard}</h3><p>الأدلة المرتبطة بهذا المعيار:</p><div class="items">${items.map(card).join('') || '<div class="empty item">لا توجد أدلة بعد.</div>'}</div>`;
  location.hash = '#viewer';
}

function renderImpactResults(data){
  document.getElementById('impactResults').innerHTML = data.map(card).join('');
}
function renderEvidenceResults(data){
  document.getElementById('evidenceResults').innerHTML = data.map(card).join('');
}
function filterByImpact(area){
  const data = area === 'all' ? getActiveData() : getActiveData().filter(x=>x.impactArea===area);
  renderImpactResults(data);
}
function filterBySource(source){
  const data = source === 'all' ? getActiveData() : getActiveData().filter(x=>x.source===source);
  renderEvidenceResults(data);
}

function editItem(id){
  const item = getData().find(x=>x.id===id);
  if(!item) return;
  document.getElementById('editId').value = item.id;
  ['category','award','standard','docType','source','title','description','effect','impactArea','sustain','metric','link','strength'].forEach(k=>{
    document.getElementById(k).value = item[k] || '';
  });
  updateStandardOptions();
  document.getElementById('standard').value = item.standard || '';
  document.getElementById('formTitle').textContent = 'تعديل المحتوى';
  location.hash = '#add';
}

function deleteItem(id){
  if(!confirm('تأكيد حذف هذا المحتوى؟')) return;
  setData(getData().filter(x=>x.id!==id));
  resetForm();
  render();
  document.getElementById('viewerBox').className = 'viewer-box empty';
  document.getElementById('viewerBox').textContent = 'اضغطي زر "عرض" من إدارة المحتوى أو من مركز المعايير.';
}

function resetForm(){
  document.getElementById('entryForm').reset();
  document.getElementById('editId').value = '';
  document.getElementById('formTitle').textContent = 'إضافة شاهد / مبادرة / أثر';
  const awardSelect=document.getElementById('award'); if(awardSelect){awardSelect.value=getActiveAwardId(); updateStandardOptions();}
}

document.getElementById('entryForm').addEventListener('submit', e=>{
  e.preventDefault();
  const data = getData();
  const id = document.getElementById('editId').value || crypto.randomUUID();
  const item = {id};
  ['category','award','standard','docType','source','title','description','effect','impactArea','sustain','metric','link','strength'].forEach(k=>item[k]=document.getElementById(k).value);
  const idx = data.findIndex(x=>x.id===id);
  if(idx >= 0) data[idx] = item; else data.push(item);
  setData(data);
  resetForm();
  render();
  location.hash = '#manager';
});

initOptions();
render();


function renderCommandCenter(data){
  const ready = overallScore(data);
  const deg = Math.round(ready * 3.6);
  setText('execScore', ready + '%');
  setText('execDonutText', ready + '%');
  setText('profileEvidence', data.length);
  const donut = document.getElementById('execDonut');
  if(donut) donut.style.background = `conic-gradient(var(--gold) 0 ${deg}deg, #14B8A6 ${deg}deg, rgba(255,255,255,.20) ${deg}deg 360deg)`;

  const standardsCovered = new Set(data.map(x=>x.standard)).size;
  const sources = new Set(data.map(x=>x.source)).size;
  const impactCount = data.filter(x=>x.effect).length;
  const sustainCount = data.filter(x=>x.sustain).length;
  const highStrength = data.filter(x=>Number(x.strength)>=4).length;
  const otherSchools = data.filter(x=>x.impactArea==='مدارس أخرى').length;

  const strip = [
    ['الشواهد', data.length],
    ['المعايير', standardsCovered],
    ['المصادر', sources],
    ['الأثر', impactCount],
    ['الاستدامة', sustainCount],
    ['مدارس أخرى', otherSchools]
  ];
  document.getElementById('miniKpiStrip').innerHTML = strip.map(x=>`<div class="mini-kpi"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('');

  const sortedStandards = standards.map(s => ({name:s, score:scoreForStandard(data.filter(x=>x.standard===s))}))
    .sort((a,b)=>b.score-a.score);
  document.getElementById('criteriaBars').innerHTML = sortedStandards.slice(0,6).map(x=>miniBar(x.name,x.score)).join('');

  const sourceCounts = {};
  data.forEach(x=>sourceCounts[x.source]=(sourceCounts[x.source]||0)+1);
  const maxSource = Math.max(1,...Object.values(sourceCounts));
  document.getElementById('sourceMiniBars').innerHTML = Object.entries(sourceCounts).map(([k,v])=>miniBar(k, Math.round(v/maxSource*100), v)).join('');

  const gaps = [
    {name:'تغطية المعايير', value:Math.round(standardsCovered/standards.length*100)},
    {name:'تنوع المصادر', value:Math.round(Math.min(sources/7,1)*100)},
    {name:'توثيق الاستدامة', value:Math.round((sustainCount/(data.length||1))*100)},
    {name:'قوة الشواهد', value:Math.round((highStrength/(data.length||1))*100)}
  ];
  document.getElementById('gapGrid').innerHTML = gaps.map(g=>{
    const cls = g.value >= 85 ? 'good' : g.value >= 65 ? 'warn' : 'danger';
    return `<div class="gap-item ${cls}">${g.name}: ${g.value}%</div>`;
  }).join('');

  document.getElementById('strengthList').innerHTML = sortedStandards.filter(x=>x.score>=80).slice(0,4).map(x=>`<li>${x.name} ${x.score}%</li>`).join('') || '<li>أضيفي شواهد أكثر لظهور نقاط القوة</li>';
  document.getElementById('priorityList').innerHTML = sortedStandards.filter(x=>x.score<80).slice(-4).map(x=>`<li>${x.name} ${x.score}%</li>`).join('') || '<li>لا توجد فجوات حرجة حاليًا</li>';

  const weakest = sortedStandards[sortedStandards.length-1];
  const rec = weakest && weakest.score < 80
    ? `أبرز توصية: تعزيز معيار "${weakest.name}" بإضافة شاهد موثق من مصدر خارجي، وكتابة أثر قابل للقياس، وتوضيح استدامة التطبيق.`
    : 'أبرز توصية: الملف قوي، ركزي على تنسيق الشواهد وإضافة روابط تحقق و QR لكل دليل.';
  document.getElementById('topRecommendation').textContent = rec;
}

function miniBar(label, value, displayValue){
  return `<div class="mini-bar">
    <div class="mini-bar-head"><span>${label}</span><span>${displayValue ?? value + '%'}</span></div>
    <div class="mini-track"><div class="mini-fill" style="width:${value}%"></div></div>
  </div>`;
}
function setText(id, text){
  const el = document.getElementById(id);
  if(el) el.textContent = text;
}
