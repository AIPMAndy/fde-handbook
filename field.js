(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const bar = $('#deskbar'), drawer = $('.drawer'), nav = $('#deskbar nav');
  const locale = $('[data-locale]'), key = 'fde-handbook:locale';
  const params = new URLSearchParams(location.search);
  let pref;
  try { pref = sessionStorage.getItem(key+':visit') || localStorage.getItem(key); } catch {}
  let en = (['zh','en'].includes(params.get('lang')) ? params.get('lang') :
    pref || (/^zh/i.test(navigator.language) ? 'zh' : 'en')) === 'en';
  const t = (zh,english) => en ? english : zh;
  const lexicon = {
  "主导航": "Navigation",
  "菜单": "Menu",
  "选一条学习路线": "Choose a learning path",
  "开发者": "Developer",
  "已有代码能力：重点补企业需求、评测、安全和交接。": "Focus on business needs, evaluation, safety and handover.",
  "选择工程路线": "Engineering path",
  "AI 产品经理 / 顾问": "AI PM or consultant",
  "已有业务能力：先完成 Python、HTTP 与最小实验，再做试点。": "Start with Python, HTTP and a small experiment before a pilot.",
  "选择产品路线": "Product path",
  "企业负责人 / 创业者": "Business lead or founder",
  "先确定目标、ROI、试点范围与责任人。": "Define goals, ROI, pilot scope and owners.",
  "选择交付路线": "Delivery path",
  "可自由选择，不需要账号。进度仅保存于当前浏览器。": "No account needed. Progress stays in this browser.",
  "进度：0 / 24": "Progress · 0 / 24",
  "24 章实操课程": "24 hands-on lessons",
  "搜索课程": "Search lessons",
  "搜索课程、知识点、案例、Prompt": "Search lessons, concepts, cases or prompts",
  "全部": "All",
  "基础": "Basics",
  "构建": "Build",
  "交付": "Deliver",
  "强化": "Advanced",
  "没有匹配章节，试试其他关键词。": "No matching lessons. Try another keyword.",
  "认识 FDE：岗位、分工与能力地图": "FDE roles and skills",
  "35 分": "35 min",
  "Python、Git、HTTP 与环境准备": "Python, Git, HTTP and setup",
  "90 分": "90 min",
  "AI 能力边界与任务拆解": "AI limits and task breakdown",
  "45 分": "45 min",
  "开发者的 AI 协作能力": "Working with AI as a developer",
  "模型、上下文与 API 基础": "Models, context and APIs",
  "60 分": "60 min",
  "模型选型：质量、成本和时延": "Choosing models by quality, cost and latency",
  "构建第一个可运行的 AI 服务": "Build an AI service",
  "Claude Code：进入客户代码库": "Claude Code in a client codebase",
  "长任务与可恢复的工程交付": "Long tasks and recovery",
  "MCP 与工具权限设计": "MCP and tool permissions",
  "企业数据接入、RAG 与引用溯源": "Enterprise data, retrieval and citations",
  "100 分": "100 min",
  "工作流、Agent 与确定性边界": "Workflows, agents and deterministic logic",
  "80 分": "80 min",
  "企业 API、认证、集成与幂等": "APIs, authentication and idempotency",
  "Agent Skills：把经验固化为 SOP": "Turn experience into agent skills",
  "企业需求访谈与试点设计": "Discovery interviews and pilot design",
  "成本、ROI 与单位经济模型": "Cost, ROI and unit economics",
  "65 分": "65 min",
  "商业化：从技术发现到付费交付": "From discovery to paid work",
  "75 分": "75 min",
  "客户沟通、冲突与高压场景": "Communication and conflict",
  "企业采用、培训与移交": "Adoption, training and handover",
  "评测、可观测性与发布门禁": "Evaluation, observability and release checks",
  "安全、提示注入与数据治理": "Security and data governance",
  "部署、CI/CD、监控与回滚": "Deployment, CI/CD, monitoring and rollback",
  "FDE 作品集与面试实战": "Portfolio and interview practice",
  "12 周企业交付毕业项目": "12-week enterprise capstone",
  "150 分": "150 min",
  "5 个实战案例": "Five practice cases",
  "案例 A｜售后政策助手（可运行）": "A · After-sales policy assistant",
  "教学模拟 · 已提供离线代码": "Simulation · Offline code included",
  "问题：": "Problem",
  "客服查找政策耗时，且不同角色可以访问的政策不同。": "Support staff spend time finding policies with different access rules.",
  "基线：": "Baseline",
  "教学假设：人工 6 分钟/单；每月 1,000 单。不是实测。": "Assume six minutes per ticket and 1,000 monthly tickets for this exercise.",
  "范围：": "Scope",
  "只读政策检索、证据引用、无证据拒答；不自动退款。": "Read-only lookup with citations and abstention. No automatic refunds.",
  "数据：": "Data",
  "lab/knowledge.json 合成数据；无真实客户信息。": "Synthetic records in lab/knowledge.json.",
  "运行 python -m lab.fde --question \"退款期限\" --role agent。": "Run the included refund policy example.",
  "用 manager 角色访问内部补偿政策，再用 agent 重试，验证权限差异。": "Compare manager and agent access as described in the original lesson.",
  "运行 python -m lab.evaluate；添加一条自己的合成测试。": "Run the local evaluation and add a test case.",
  "若使用真实 Claude，单独记录模型版本、人工审核结果与费用；不得上传真实客户资料。": "If you use an external model, review costs and keep model and review records.",
  "验收：": "Acceptance",
  "本地评测全部通过；真实试点由客户另行确认目标（示例：6→4 分钟/单，质量不下降，零越权）。": "Pass local checks and agree separate targets with the client.",
  "局限：": "Limits",
  "关键词检索有召回局限；CLI 角色不是身份认证；没有生产后端、工单集成或实际客户验证。": "Keyword search has recall limits. This offline example has no production backend or authentication.",
  "案例 B｜采购合同预审（方案型）": "B · Procurement contract review",
  "教学模拟 · 需自行实施": "Simulation · Design exercise",
  "采购人员手工比较合同条款，遗漏非标付款条件。": "Teams can miss nonstandard payment terms in manual reviews.",
  "教学假设：20 分钟/份；基线需用同一批脱敏合同独立测量。": "Assume 20 minutes per document. Measure a baseline with the same anonymized contracts.",
  "从合成合同提取条款并对照采购规则；只给风险提示，不作法律判断或签约。": "Flag issues in synthetic contracts for human review.",
  "自建五份合成合同，含缺失付款条件、冲突条款、越权供应商、注入文本。": "Create five synthetic contracts with missing, conflicting or unusual clauses.",
  "定义条款提取 schema：source_id、page、clause、risk、reason。": "Define clause, source and page fields.",
  "做规则基线与模型提取对照；缺页必须拒绝给出结论。": "Compare rules with extraction and flag incomplete documents.",
  "由采购和法务人员对留出样本标注并复核。": "Have procurement and legal teams review held-out samples.",
  "设计人工签字门禁和只读审计记录。": "Design human approval and audit records.",
  "字段可追溯至原文；严重风险漏报和越权均为阻断项；业务阈值必须在真实试点前约定。": "Trace every field and block critical misses. Agree thresholds before testing.",
  "真实合同可能含商业秘密；不得上传未经批准的材料。当前无真实执行结果。": "Protect confidential terms. This example has no production results.",
  "案例 C｜企业 IT 服务台（方案型）": "C · Internal IT service desk",
  "内部员工反复查询 IT 手册和申请进度。": "Employees repeatedly ask about manuals and tickets.",
  "教学假设：每周 300 张请求；真实重复比例需采样测量。": "Assume 300 requests weekly. Measure repetition separately.",
  "员工自助查询、自动分流建议；不执行账号开通、权限变更或删除。": "Read-only answers and suggested routing. No account changes.",
  "合成工单标签、FAQ、角色授权表；模拟不存在的设备和注入。": "Synthetic tickets, FAQs and permissions.",
  "访谈服务台与安全团队，列出允许查询的字段及身份来源。": "Agree readable fields and identity sources.",
  "将 FAQ 与工单状态读取分成两个只读工具。": "Keep FAQs and ticket status separate.",
  "用未知工单、跨员工请求、过期政策、伪造身份测试。": "Check that inaccessible or stale records are handled appropriately.",
  "小批用户试点，保留人工工单入口，监测回退比例。": "Pilot with a small group and retain human support.",
  "仅返回已授权数据；无证据时转人工；每个动作可追溯；目标与基线由真实客户确认。": "Show only approved records, log actions and hand off uncertain cases.",
  "身份映射、数据新鲜度、隐私与值班责任需生产验证；当前仅方案。": "Identity, privacy and on-call ownership need real-world validation.",
  "案例 D｜制造业质量问题分流": "D · Manufacturing quality triage",
  "教学模拟 · 方案型": "Simulation · Design exercise",
  "一线人员提交缺陷描述，工程师分类并决定升级。": "Operators describe defects and engineers decide on escalation.",
  "待现场测量；不提供虚构产线指标。": "Measure the baseline on site.",
  "只建议缺陷分类和证据；不控制生产设备。": "Suggest classifications with evidence. No equipment control.",
  "合成缺陷描述、产品线、规则与例外。": "Synthetic descriptions, lines, rules and exceptions.",
  "定义类别与 unknown，标注 30 条合成记录。": "Define labels including unknown and annotate 30 examples.",
  "对规则与模型做分层评测，单独记录高严重度漏判。": "Evaluate by severity and record critical misses.",
  "给每类设人工升级路径，模拟班次采用。": "Define human escalation paths and rehearse a shift.",
  "严重缺陷不得因模型被自动关闭；质量团队确认阈值。": "Keep serious issues open for human review. Agree thresholds with quality staff.",
  "现场质量标准、设备集成和数据尚未实测。": "On-site standards, integration and data are unverified.",
  "案例 E｜销售知识与报价草稿": "E · Sales knowledge and quote drafts",
  "售前查找产品规则、撰写报价耗时。": "Sales teams spend time finding terms and drafting quotes.",
  "真实耗时、错价和赢单归因均待测。": "Measure time, price errors and attribution separately.",
  "仅授权文档读取与报价草案；不承诺折扣或发送客户。": "Use permitted documents to draft quotes for review. No sending or discount commitments.",
  "模拟产品目录、角色价格权限和历史询问。": "Simulated product catalog, roles and past questions.",
  "识别公开、内部、受限价格字段。": "Identify price visibility requirements.",
  "设计引用、有效日期、拒答与人工审批。": "Specify citations, dates, abstention and approval.",
  "记录报价生成时间、错误和复核时间，与人工基线比较。": "Compare draft time, errors and review time to a manual baseline.",
  "不越权、不自动发送、不捏造报价；合格草稿率达到预先约定目标。": "No unauthorized access or invented pricing. Agree on quality targets first.",
  "真实商务条款必须人工审核；无真实成交证据。": "Real commercial terms require review. No deal results claimed.",
  "真实公开案例研究": "Public case study",
  "公开研究 · OpenAI FDE 团队（2026-10-22）": "OpenAI FDE team · Oct 22, 2026",
  "：其工程负责人介绍了半导体验证场景：驻场团队与领域工程师一起制作评测及工作流，之后将可复用部分收敛到统一工具体系；另有税务流程试点案例。学习重点是先建立业务验收，再将已验证的交付模式产品化。供应商披露不等于独立审计，也不能作为本项目的成果。": " · A field team worked with domain engineers on semiconductor verification. Read the original account for scope and evidence.",
  "原始文章": "Original article",
  "离线实验：5 分钟启动": "Five-minute offline lab",
  "先下载或克隆源码，安装 Python 3.10+，在项目根目录运行。不需要 API key。": "Download the code, install Python 3.10+ and work from the project root.",
  "离线示例只是确定性检索与权限教学，不能证明真实模型质量或企业生产安全。可选 API 适配见 README。": "The offline example teaches deterministic retrieval and access rules. It cannot establish production quality.",
  "交付工具箱": "Delivery toolkit",
  "试点价值计算器": "Pilot value calculator",
  "假设模型；计算的是潜在工时价值，不是实际现金收入。请将时间填写为已含人工复核与返工的净节省。": "Estimate the value of time released. Use net minutes saved after human review. This is a scenario, not cash revenue.",
  "每月任务量": "Monthly tasks",
  "每单净节省分钟": "Net minutes saved per task",
  "工时成本（元/小时）": "Hourly cost (CNY)",
  "每月新增成本（元）": "Extra monthly cost (CNY)",
  "模板与提示词": "Templates and prompts",
  "一键下载全部可编辑模板": "Get all editable templates",
  "30 天执行计划": "30-day action plan",
  "第 01–03 天": "Days 01–03",
  "角色与环境": "Role and setup",
  "01–03；完成岗位矩阵、安装和最小测试。": "Lessons 01–03 · Map skills, set up and test.",
  "第 04–07 天": "Days 04–07",
  "模型能力与选型": "Model choice",
  "04–06；固定测试集，运行 API 基线。": "04–06 · Fix a test set and run an API baseline.",
  "第 08–12 天": "Days 08–12",
  "原型与工具": "Prototype and tools",
  "07–10；完成离线实验、补丁、检查点和工具契约。": "07–10 · Complete the offline lab and tool contracts.",
  "第 13–16 天": "Days 13–16",
  "系统架构": "Architecture",
  "11–14；评测 RAG、设计 Agent、API 与 Skill。": "11–14 · Evaluate retrieval, workflows and APIs.",
  "第 17–21 天": "Days 17–21",
  "业务交付": "Client delivery",
  "15–19；完成试点、ROI、SOW、客户沟通与移交。": "15–19 · Pilot, ROI, scope, communication and handover.",
  "第 22–26 天": "Days 22–26",
  "工程可靠性": "Reliability",
  "20–22；安全门禁、回归测试、部署和回滚设计。": "20–22 · Release checks, regression, deployment and rollback.",
  "第 27–30 天": "Days 27–30",
  "面试与毕业项目": "Interview and capstone",
  "23–24；准备证据包与 12 周项目计划。": "23–24 · Assemble a portfolio and a 12-week plan.",
  "证据与参考资料": "Evidence and references",
  "原始伙伴课程页面无法公开访问，本项目未复制受限课件。课程结构仅依据第三方公开报道，公开官方资源与岗位说明用于交叉验证。第三方来源与官方来源已分开标注。": "The original partner course was restricted. This independent guide uses public sources only.",
  "Claude Partner FDE learning path（原始入口，访问可能受限）": "Claude Partner FDE learning path",
  "Claude Academy 课程目录（官方公开目录）": "Claude Academy catalog",
  "Claude Platform 101（官方）": "Claude Platform 101",
  "Claude Code 101（官方）": "Claude Code 101",
  "Claude 平台课程集合（API、MCP、评测）": "Claude courses · APIs, MCP and evaluation",
  "Build with Claude（Code、Skills、子智能体）": "Build with Claude",
  "Claude Frontier Academy（独立官方培养项目，非本项目证书）": "Claude Frontier Academy",
  "FDE learning path 课程结构报道（第三方，非官方教材）": "FDE curriculum overview · Third party",
  "Anthropic · FDE 招聘要求（官方）": "Anthropic · FDE listing",
  "OpenAI · Forward Deployed Engineering（官方）": "OpenAI · Forward deployed engineering",
  "Palantir · Forward Deployed AI Engineer（官方招聘）": "Palantir · Forward deployed AI",
  "Accenture · Palantir FDE 岗位（官方招聘，历史样本）": "Accenture · Palantir FDE listing",
  "Anthropic · Building effective agents（官方）": "Anthropic · Building effective agents",
  "Anthropic · Effective context engineering（官方）": "Anthropic · Context engineering",
  "OpenAI · FDE 岗位（官方）": "OpenAI · FDE role",
  "Claude Academy · Agent Skills（官方）": "Claude Academy · Agent skills",
  "相关项目：": "Related project",
  "Claude Code 中文教程：Agent 实战手册": "Claude Code agent handbook",
  "（本项目新增客户交付、真实评测与职业路线，而非重复该教程）。": ". This guide adds client delivery, evaluation and career planning.",
  "AI酋长Andy · 微信 AIPMAndy ·": "Andy · WeChat AIPMAndy ·",
  "个人官网": "Personal site",
  "星觉科技": "Company site",
  "免费学习无需加微信；咨询与企业合作为自愿选择。独立原创学习项目，非 Anthropic、OpenAI 或 Palantir 官方教材，不提供官方证书；教学案例与模拟数据不是生产结果。": "Free independent learning guide. No official affiliation or certification. The simulated cases are for practice. Consulting is optional."
};
  const title = document.title;
  const fileLabels = {
  "Read PDF": "Chinese PDF",
  "Templates": "Templates (ZH)",
  "Get all editable templates": "Get editable templates in Chinese"
};
  const texts = [], attrs = [];
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node = walker.currentNode, el = node.parentElement, cn = node.data.trim();
    if(!cn || el.closest('script,style,[data-source-text]')) continue;
    const label = el.dataset.en || lexicon[cn];
    const value = Object.hasOwn(fileLabels,label) ? fileLabels[label] : label;
    if(value) texts.push([node,node.data,node.data.replace(cn,()=>value)]);
  }
  for(const el of all('[aria-label],[placeholder],[title]')){
    for(const name of ['aria-label','placeholder','title']){
      const cn = el.getAttribute(name);
      if(cn && lexicon[cn]) attrs.push([el,name,cn,lexicon[cn]]);
    }
  }
  function translate(){
    document.documentElement.lang = t('zh-CN','en');
    try { sessionStorage.setItem(key+':visit', t('zh','en')); } catch {}
    if($('.front')) document.title=t(title,'FDE Fieldbook · Andy');
    for(const [node,zh,english] of texts) node.data=t(zh,english);
    for(const [el,name,zh,english] of attrs) el.setAttribute(name,t(zh,english));
    locale.textContent=t('EN','中文');
    locale.lang=t('en','zh-CN');
    locale.setAttribute('aria-label',t('EN · English','中文'));
    nav.setAttribute('aria-label',t('主导航','Navigation'));
    drawer.setAttribute('aria-label',nav.classList.contains('shown')?t('关闭菜单','Close menu'):t('菜单','Menu'));
    for(const el of all('.wechat[data-id]')) el.setAttribute('aria-label',t('微信 AIPMAndy，点击复制','WeChat AIPMAndy, copy ID'));
    document.dispatchEvent(new Event('guide-language'));
  }
  function toggle(open){
    nav.classList.toggle('shown',open);
    drawer.setAttribute('aria-expanded',String(open));
    drawer.setAttribute('aria-label',open?t('关闭菜单','Close menu'):t('菜单','Menu'));
    drawer.querySelector('path').setAttribute('d',open?'M3 3L17 17M17 3L3 17':'M1 6h18M1 14h18');
  }
  // Keep the drawer and its links adjacent in the keyboard order on small screens.
  const smallScreen=matchMedia('(max-width:1080px)');
  const controls=drawer.parentElement;
  function menuPosition(){
    const inMenu=nav.contains(document.activeElement);
    if(smallScreen.matches) controls.after(nav);
    else controls.before(nav);
    toggle(false);
    if(inMenu)(smallScreen.matches ? drawer : nav.querySelector('a')).focus();
  }
  smallScreen.addEventListener('change',menuPosition);
  menuPosition();
  drawer.addEventListener('click',()=>toggle(!nav.classList.contains('shown')));
  nav.addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('shown')){toggle(false);drawer.focus();}
  });
  for(const evt of ['focusin','pointerdown']) document.addEventListener(evt,e=>{
    if(!bar.contains(e.target)) toggle(false);
  });
  locale.addEventListener('click',()=>{
    en=!en;
    try { localStorage.setItem(key,t('zh','en')); } catch {}
    if(params.has('lang')){
      const url=new URL(location.href);
      url.searchParams.delete('lang');
      try { history.replaceState(null,'',url); } catch {}
    }
    translate();
  });
  let timeout;
  async function copy(value,message){
    try {
      await navigator.clipboard.writeText(value);
      const line=$('#notice-line');
      line.textContent=message;
      clearTimeout(timeout);
      timeout=setTimeout(()=>{line.textContent='';},2700);
    } catch {
      const modal=$('#manual'), input=modal.querySelector('input');
      modal.querySelector('span').textContent=t('请长按或选中后手动复制','Select the text and copy it manually');
      input.value=value;
      modal.showModal(); input.focus(); input.select();
    }
  }
  for(const btn of all('[data-id]')) btn.addEventListener('click',()=>copy('AIPMAndy',t('已复制微信号 AIPMAndy','Copied WeChat ID AIPMAndy')));
  const shareState = {};
  for(const btn of all('[data-pass]')) btn.addEventListener('click',()=>{
    const url=new URL('fde-handbook/', 'https://aipmandy.github.io/');
    for(const [k,v] of Object.entries(shareState)) if(v) url.searchParams.set(k,v);
    url.searchParams.set('lang',t('zh','en'));
    url.searchParams.set('via','example');
    copy(url.href,t('已复制当前选择的链接','Link to this selection copied'));
  });
  translate();

  const timer=$('#pilot-time');
  if(params.has('minutes')) timer.value=params.get('minutes');
  function evaluate(){
    const minutes=timer.valueAsNumber;
    $('#time').textContent=minutes.toFixed(1);
    $('#saved').textContent=Math.abs((6-minutes)*100)+' min';
    $('#saved-label').textContent=minutes<=6?t('共节省','Time saved'):t('多用了','Time added');
    $('#verdict').textContent=minutes<=4?t('用时达标','Time target met'):t('未达目标','Target missed');
    $('.decision').dataset.late=String(minutes>4);
    shareState.minutes=timer.value;
  }
  timer.addEventListener('input',evaluate);
  document.addEventListener('guide-language',evaluate);
  evaluate();
  function showLesson(){
    if(!/^#chapter-\d{2}$/.test(location.hash)) return;
    const lesson=document.getElementById(location.hash.slice(1));
    if(!lesson)return;
    if(lesson.hidden){$('#search').value='';$('[data-filter="全部"]').click();}
    lesson.open=true;
    lesson.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',showLesson);
  $('.lesson-jump').addEventListener('click',()=>{if(location.hash==='#chapter-15')showLesson();});
  showLesson();


  // The exercise uses only the built-in demo settings. Drafts stay in the dialog.
  if (!$('#rehearsal')) return;
  const [englishTitle, englishDesc, topic, siteName] = ["FDE pilot review", "Change the timing of a support pilot, separate speed from service quality and save a review. Full lessons are in Chinese.", ["在面试中说明 AI 交付与验收标准", "Explaining delivery and acceptance criteria in an FDE interview"], "fde-handbook"];
  const entry=$('#rehearsal');
  const choices=all('[data-answer]');
  const sheet=$('#coaching');
  const draft=$('#brief-question');
  const preview=$('#brief-preview');
  const goal=$('#brief-goal');
  const initialMeta=all('meta[name=description],meta[property="og:description"],meta[name="twitter:description"],meta[property="og:title"],meta[name="twitter:title"],meta[property="og:locale"]').map(el=>[el,el.content]);
  const channel=['exercise','example'].includes(params.get('via'))?'shared':params.has('utm_source')?'campaign':document.referrer?'referral':'direct';
  // Non-identifying, per-tab counts only. No network calls, raw query strings, answers or text.
  const brokenLink=channel==='shared' && Object.entries(shareState).some(([k,v])=>
    (params.get(k)||'')!==String(v??'') || params.getAll(k).length>1);
  const counted=new Set();
  function observe(kind,once=false){
    if(once && counted.has(kind))return;
    counted.add(kind);
    const detail={event:kind,site:siteName,source:channel,language:en?'en':'zh'};
    try {
      const key=siteName+':practice:'+channel+':'+kind;
      sessionStorage.setItem(key,String(1+Number(sessionStorage.getItem(key)||0)));
    }catch{}
    document.dispatchEvent(new CustomEvent('freekit:activity',{detail}));
  }
  const anchor=$('.practice-jump');
  const caseInput=$('#case-context');
  const cue=$('#case-cue');
  const promptZh='选一项查看理由，免费保存复盘。';
  let exercise, selected=-1;
  function getExercise(){
    
    const v=Number(shareState.minutes);
    const delta=Math.round((6-v)*100);
    return [t('每单 '+v.toFixed(1)+' 分钟 · 100 单',v.toFixed(1)+' min per ticket · 100 tickets'),
      v<=4?t('时间达标，可以宣布整个试点成功吗？','The time target was met. Did the pilot succeed?'):t('时间没达标，先复盘哪一项？','The pilot missed its time target. What comes first?'),
      v<=4?t('还要复核质量和人工接管','Review quality and handoff cases first'):t('分开看处理、复核和返工用时','Separate handling, review and rework time'),
      v<=4?t('时间达标就宣布成功','Call it a success on time alone'):t('统计时扣掉人工复核时间','Exclude human review time'),0,
      t('以每单 6 分钟为基线，100 单合计'+(delta===0?'用时不变':(delta>0?'节省':'增加')+Math.abs(delta)+' 分钟')+'。这只衡量时间，不能替代质量判断。','Against a six-minute baseline, the batch '+(delta===0?'took the same time':delta>0?'saved '+delta+' minutes':'took '+(-delta)+' extra minutes')+'. Time alone cannot establish quality.'),
      t('给试点记录补上复核后的正确数、人工接管原因和返工用时。','Add reviewed correct replies, reasons for handoff and rework time to the pilot log.')];

  }
  function meta(){
    for(const [el,original] of initialMeta){
      const name=el.name||el.getAttribute('property')||'';
      el.content=!en?original:name.includes('description')?englishDesc:name.includes('locale')?'en_US':englishTitle+' · Andy';
    }
    $('#case-received').hidden=channel!=='shared'||brokenLink;
    $('#case-invalid').hidden=!brokenLink;
  }
  function renderFeedback(){
    const right=selected===exercise[4];
    const good=exercise[2+exercise[4]];
    $('#case-mark').textContent=right?t('判断正确','Correct'):t('再看一眼依据','Check the evidence');
    $('#case-why').textContent=(right?'':good+'。 ').replace('。 ',en?'. ':'。 ')+exercise[5];
    $('#case-next').textContent=exercise[6];
    $('#case-outcome').hidden=false;
    $('#case-outcome').dataset.state=right?'pass':'revise';
    cue.hidden=true;
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(selected===j)));
  }
  function renderTask(translateOnly=false){
    const next=getExercise();
    if(!translateOnly && exercise && JSON.stringify(next)===JSON.stringify(exercise))return;
    exercise=next;
    if(!translateOnly||!exercise)selected=-1;
    $('#case-outcome').hidden=true;
    $('#case-choices').hidden=!exercise;
    $('#case-status').textContent='';
    cue.hidden=false;
    cue.textContent=exercise?t(promptZh,'Pick an answer for an explanation and a free debrief.'):t('请先输入 0 至 999999 的金额，最多两位小数。','Enter a subtotal from 0 to 999999 with up to two decimals first.');
    caseInput.textContent=exercise?exercise[0]:t('金额待修正','Check the subtotal');
    $('#case-question').textContent=exercise?exercise[1]:t('输入有效金额后继续','Correct the amount to continue');
    if(!exercise)return;
    choices.forEach((b,j)=>{
      b.setAttribute('aria-pressed',String(selected===j));
      b.querySelector('span').textContent=exercise[2+j];
    });
    if(selected>=0)renderFeedback();
  }
  function actionURL(){
    // Never pass along an incoming query, employer name, answer or coaching note.
    if(location.protocol==='file:')return '';
    const url=new URL('./',location.href);
    for(const [key,val] of Object.entries(shareState))if(val)url.searchParams.set(key,val);
    url.searchParams.set('lang',en?'en':'zh');
    url.searchParams.set('via','exercise');
    url.hash='rehearsal';
    return url.href;
  }
  choices.forEach((button,j)=>button.addEventListener('click',()=>{
    if(!exercise)return;
    selected=j;
    renderFeedback();
    observe('exercise_completed',true);
    if(channel==='shared' && !brokenLink)observe('shared_activation',true);
    $('#review-detail').focus({preventScroll:true});
    if($('#review-detail').getBoundingClientRect().bottom>innerHeight-16)$('#review-detail').scrollIntoView({block:'center'});
  }));
  $('#save-review').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    const note=[
      t('求职练习复盘 · Andy','Career practice notes · Andy'),exercise[0],exercise[1],
      t('我的选择','My choice')+' — '+exercise[selected+2],
      t('参考判断','Suggested answer')+' — '+exercise[exercise[4]+2],
      exercise[5],t('下一步','Next step')+' — '+exercise[6],
      t('教学练习，请用自己的真实材料替换示例。','Practice example. Use your own evidence in applications.'),
      actionURL()
    ].join('\n\n');
    const blob=URL.createObjectURL(new Blob(['\ufeff',note],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=blob;a.download=siteName+'-practice.txt';
    entry.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(blob),3000);
    $('#case-status').textContent=t('已请求下载。请查看浏览器的下载记录。','Download requested. Check your browser’s downloads.');
    observe('notes_requested');
  });
  $('#send-review').addEventListener('click',async()=>{
    if(!exercise||selected<0)return;
    const url=actionURL();
    if(!url){
      $('#case-status').textContent=t('本地文件不能生成分享链接，请打开网站版练习。','Open the web version to share. Local files cannot be shared by link.');
      return;
    }
    try{
      await navigator.clipboard.writeText(url);
      $('#case-status').textContent=t('已复制练习链接，对方可独立作答。','Exercise link copied. Anyone with it can try independently.');
      observe('exercise_link_copied');
    }catch{
      const manual=$('#manual'),input=manual.querySelector('input');
      manual.querySelector('span').textContent=t('请选择下方链接并手动复制。','Select and copy this link manually.');
      input.value=url;manual.showModal();input.focus();input.select();
      observe('manual_share_shown');
    }
  });
  function invalidate(){
    preview.value='';
    $('#brief-output').hidden=true;
    $('#brief-error').textContent='';
    $('#brief-update').textContent='';
    draft.removeAttribute('aria-invalid');
  }
  $('#open-brief').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    sheet.showModal();goal.focus({preventScroll:true});observe('brief_opened');
  });
  $('#close-brief').addEventListener('click',()=>sheet.close());
  sheet.addEventListener('close',()=>{
    invalidate();
    $('#brief-form').reset();
    goal.selectedIndex=0;
    sheet.scrollTop=0;
  });
  window.addEventListener('pagehide',()=>{
    if(sheet.open)sheet.close();
    invalidate();
    $('#brief-form').reset();
  });
  draft.addEventListener('input',invalidate);
  goal.addEventListener('change',invalidate);
  $('#brief-form').addEventListener('submit',event=>{
    event.preventDefault();
    const question=draft.value.trim();
    if(!exercise||question.length<6||question.length>180){
      draft.setAttribute('aria-invalid','true');
      $('#brief-error').textContent=t('请用 6 至 180 个字符写下目标岗位和具体问题。','Enter a target role and one question in 6–180 characters.');
      draft.focus();return;
    }
    preview.value=[
      t('Andy 你好，我想了解求职陪跑。','Hi Andy, I would like to ask about career coaching.'),
      topic[en?1:0],t('练习背景','Practice context')+' — '+exercise[0],
      goal.selectedOptions[0].textContent.trim(),question
    ].join('\n');
    $('#brief-output').hidden=false;
    preview.focus();preview.scrollIntoView({block:'center'});
    observe('brief_prepared',true);
  });
  async function handoff(contact){
    const value=contact?'AIPMAndy':preview.value;
    if(!value)return;
    const status=$('#brief-update');
    try{
      await navigator.clipboard.writeText(value);
      status.textContent=contact?t('已复制微信号。','WeChat ID copied.'):t('提纲已复制，请自行发送。','Brief copied. Send it yourself when ready.');
      observe(contact?'coaching_contact_copied':'brief_copied');
    }catch{
      if(contact){
        const range=document.createRange();
        range.selectNodeContents($('#brief-contact b'));
        const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      }else{preview.focus();preview.select();}
      status.textContent=t('无法自动复制，请长按或手动复制选中内容。','Automatic copy is unavailable. Copy the selection manually.');
    }
    status.scrollIntoView({block:'nearest'});
  }
  $('#copy-brief').addEventListener('click',()=>handoff(false));
  $('#brief-contact').addEventListener('click',()=>handoff(true));
  $('.brief-reach a').addEventListener('click',()=>observe('coaching_info_requested'));
  for(const name of ['click','input','change']){
    $('.front').addEventListener(name,e=>{
      if(e.target.closest('[data-pick],[data-background],input,select,[data-amount],#reset-rate,#build-plan')){
        queueMicrotask(()=>renderTask());
      }
    });
  }
  document.addEventListener('guide-language',()=>{meta();queueMicrotask(()=>renderTask(true));});
  anchor.addEventListener('click',()=>observe('exercise_opened',true));
  if (channel==='shared' && location.hash==='#rehearsal'){
    if(document.activeElement===document.body){
      entry.focus({preventScroll:true});
      entry.scrollIntoView({block:'start'});
    }
  }
  meta();renderTask();observe('visit',true);
  if(brokenLink)observe('invalid_share',true);

})();

// Reading companion
(() => {
  const exercises=[
  "Compare the responsibilities of an engineer, a product lead and the customer. Identify one outcome that needs an owner.",
  "Use a small example project to check that a teammate can reproduce your setup from the written instructions.",
  "Choose a workflow and separate predictable steps, judgment calls and decisions that need human review.",
  "Write acceptance criteria before asking for an implementation. Review each change against the criteria.",
  "Describe what the model can see, what it should return and how an incomplete answer will be handled.",
  "Compare two candidates on the same examples. Report quality, cost per request and response time together.",
  "Define one input and one expected output. Record an ordinary case and an invalid case for a reviewer.",
  "Agree on the scope of a change and document the project conventions and tests before editing.",
  "Break a long task into reviewable milestones. Keep a short note on what succeeded and what remains open.",
  "Document the purpose, minimum access and approval owner for each integration. Use a fictional workflow.",
  "Trace a sample answer to the document that supports it. Flag unsupported claims and missing citations.",
  "Specify which steps follow fixed rules and where the model may exercise judgment. Define a handoff to a person.",
  "Write the expected outcome for repeated requests, unavailable services and interrupted work.",
  "Turn a repeated task into a short procedure with inputs, steps, an example output and a review checklist.",
  "The sample team handles 100 tickets at six minutes each. A four-minute target saves 200 minutes per batch. Interview the operator and owner, agree on comparable tickets and choose a stop condition before the pilot. Keep refund approval out of scope.",
  "Compare manual time and pilot time for the same workload. Subtract review effort and running costs. Use the calculator below to test how a slower batch changes the decision.",
  "Write down what will be delivered, what is excluded and which evidence the customer will use to accept the work.",
  "Prepare an update covering the observed issue, its impact, the action owner and the next point of contact.",
  "Choose a team to own the handover. Agree on training materials, support responsibilities and a follow-up date.",
  "Choose a reference set, observable success criteria and a reason to hold a release. Record who reviews exceptions.",
  "Document the data a task needs and the person responsible for reviewing privacy questions. Use fictional records.",
  "Name the release owner and define how the team will recognize an unhealthy rollout and decide to revert it.",
  "Build a short case study around a real decision. Explain your role, alternatives and limits of the evidence.",
  "Combine your scope, pilot evidence and handover plan. Present a launch recommendation and the conditions that would change it."
];
  const notes=[];
  for (const lesson of document.querySelectorAll('details.lesson')){
    const id=Number(lesson.id.slice(8));
    const body=lesson.querySelector('.chapterbody');
    if(!body || !exercises[id-1]) continue;
    const panel=document.createElement('div');
    panel.className='reading-task';
    panel.lang='en';
    const title=document.createElement('div');
    title.className='reading-title';
    title.textContent='Try this';
    const text=document.createElement('p');
    text.textContent=exercises[id-1];
    const link=document.createElement('a');
    link.href='#learn';
    link.className='reading-next';
    link.textContent='← All lessons';
    const hint=document.createElement('span');
    hint.className='reading-source';
    hint.textContent='Full lesson and sample prompt in Chinese';
    panel.append(title,text,link,hint);
    body.prepend(panel);
    notes.push(panel);
  }
  const show=()=>{
    for(const note of notes) note.hidden=document.documentElement.lang!=='en';
  };
  show();
  document.addEventListener('guide-language',show);
})();
