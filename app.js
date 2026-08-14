const landing = document.querySelector('#landing');
const app = document.querySelector('#app');
const screen = document.querySelector('#screen');
const crumb = document.querySelector('#crumb');
const nav = document.querySelector('#app-nav');
const toast = document.querySelector('#toast');

const pageMeta = {
  dashboard: ['出海决策工作台', '从项目立项到海外增长，一站完成AI短剧全球发行决策。'],
  projects: ['项目管理', '让每一个项目沿着同一条全球发行决策链推进。'],
  market: ['市场机会雷达', '在投入制作成本之前，找到更值得进入的市场与题材组合。'],
  risk: ['出海风险闸门', '在上传平台之前，对内容进行一次“出海体检”。'],
  localization: ['内容本土化实验室', '不是把中文翻译成英文，而是把中国故事转换成当地观众愿意看的内容。'],
  investment: ['发行与投放决策', '在真正花掉推广预算之前，先模拟不同发行方案。'],
  growth: ['海外运营驾驶舱', '把第一部剧的数据，变成下一部剧的决策依据。'],
  ai: ['AI决策中心', '串联市场、内容、风险与经营数据，明确下一步应该怎么做。']
};

const countryAssessments = {
  '美国': { opportunity: 88, risk: 62, level: '中等风险', language: 38, culture: 55, channel: 82, languageTip: '英语表达需避免中式直译，建议强化年轻化语感。', advice: '商业化能力强，但霸总赛道竞争激烈，建议增加家庭冲突与身份反转。' },
  '俄罗斯': { opportunity: 85, risk: 58, level: '中等风险', language: 72, culture: 58, channel: 64, languageTip: '当前为英语适配方案，与俄语市场不匹配，建议切换俄语本土化。', advice: '家庭悬疑与强冲突叙事具备测试空间，需重点适配俄语台词、文化语境与发行渠道。' },
  '菲律宾': { opportunity: 82, risk: 35, level: '较低风险', language: 32, culture: 30, channel: 73, languageTip: '英语内容基础适配度较高，可进一步优化当地社交媒体表达。', advice: '家庭情感内容接受度高，适合以较低本土化成本验证增量题材。' },
  '日本': { opportunity: 74, risk: 67, level: '中高风险', language: 78, culture: 69, channel: 61, languageTip: '需要日语重写而非直译，并调整人物关系中的礼貌层级。', advice: '都市复仇具备受众基础，但文化表达与叙事节奏需要精细适配。' }
};

const title = (id, actions = '') => `<div class="page-title"><div><h1>${pageMeta[id][0]}</h1><p>${pageMeta[id][1]}</p></div><div class="page-actions">${actions}</div></div>`;
const metrics = (items) => `<div class="metrics">${items.map(([name,value,note,icon='◈'])=>`<div class="metric"><div class="metric-head"><span>${name}</span><i class="metric-icon">${icon}</i></div><strong>${value}</strong><small class="${note?.startsWith('+')?'positive':''}">${note||'&nbsp;'}</small></div>`).join('')}</div>`;
const flow = (active=0) => `<div class="panel loop-progress"><div class="panel-head"><h2>项目决策链 · 《亿万总裁的秘密新娘》</h2><span>第一部的数据将沉淀为下一部的决策依据</span></div><div class="steps">${['选市场','查风险','做适配','算投入','看结果','再决策'].map((s,i)=>`${i?'<i></i>':''}<div class="step ${i<active?'done':i===active?'active':''}"><b>${i<active?'✓':i+1}</b><span>${s}</span></div>`).join('')}</div></div>`;

const pages = {
dashboard: () => `${title('dashboard','<button class="small-btn">导出决策简报</button><button class="small-btn blue" data-page-jump="market">＋ 新建出海分析</button>')}
${metrics([['进行中项目','5','+2 本月','▣'],['已分析市场','12','覆盖5个区域','◎'],['待处理高风险','8','其中2项紧急','!'],['项目平均预测ROI','31.8%','+4.2% 较上月','↗']])}
<div class="dashboard-grid">
  <section class="panel"><div class="panel-head"><h2>我的短剧项目</h2><button data-page-jump="projects">查看全部 →</button></div>
    ${project('亿万总裁的秘密新娘','中国制作 → 美国 · 霸总爱情','发行前','88','68','30%','us-billionaire.png')}
    ${project('极夜列车','中国制作 → 俄罗斯 · 家庭悬疑','本土化中','85','39','34%','russia-night-train.png')}
    ${project('消失的第七码头','中国制作 → 法国 / 德国 · 艺术犯罪','项目策划','79','46','—','europe-art-crime.png')}
  </section>
  <section class="panel"><div class="panel-head"><h2>AI决策动态</h2><span>持续更新</span></div><div class="activity-list">
    ${activity('↗','美国女性向情感短剧近期竞争热度持续较高。','市场机会雷达 · 12分钟前')}
    ${activity('!','《亿万总裁的秘密新娘》检测到2项高风险AI合成内容问题。','出海风险闸门 · 28分钟前')}
    ${activity('4','第4集用户留存出现明显下降，建议复核冲突推进节奏。','海外运营驾驶舱 · 1小时前')}
    ${activity('¥','TikTok当前投放效率优于YouTube，建议下一轮调整20%预算。','发行与投放决策 · 2小时前')}
  </div></section>
  ${flow(0)}
</div>`,

projects: () => `${title('projects','<button class="small-btn blue" data-page-jump="market">＋ 创建项目</button>')}
${flow(1)}<div class="panel"><div class="panel-head"><h2>项目组合</h2><span>共 5 个项目 · 以下均为比赛演示数据</span></div>
${project('亿万总裁的秘密新娘','中国制作 → 美国 · 霸总爱情','发行前','88','68','30%','us-billionaire.png')}
${project('极夜列车','中国制作 → 俄罗斯 · 家庭悬疑','本土化中','85','39','34%','russia-night-train.png')}
${project('消失的第七码头','中国制作 → 法国 / 德国 · 艺术犯罪','项目策划','79','46','—','europe-art-crime.png')}
${project('母亲，请别再伤害我','中国制作 → 菲律宾 · 家庭复仇','风险复核','82','24','28%','philippines-family.png')}
${project('她从火光中归来','中国制作 → 日本 · 都市复仇','投放中','76','42','25%','japan-rebirth.png',true)}
</div>`,

market: () => `${title('market','<button class="small-btn">保存草稿</button><button class="small-btn blue" id="market-analyze">开始全球市场分析</button>')}
${flow(0)}<div class="split"><section class="panel"><div class="panel-head"><h2>项目分析条件</h2><span>基础信息</span></div><div class="form-grid">
${field('项目名称','亿万总裁的秘密新娘')}${field('内容来源国','中国','readonly')}${select('短剧题材',['霸总爱情','狼人爱情','家庭复仇'])}${select('目标用户',['女性 25–34岁','女性 18–24岁','泛用户'])}${field('预计制作成本','¥120,000')}${field('预计推广预算','¥80,000')}${select('内容语言',['中文原版 / 英语适配','中文原版 / 俄语适配','中文原版 / 多语言适配'],'content-language')}${field('集数','100 集')}${select('计划出海国家',['美国','俄罗斯','菲律宾','日本'],'target-country')}</div><div class="action-panel"><p>中国团队制作，面向全球发行；选择国家后生成该市场专项适配风险。</p><button class="scan-btn" id="market-run">生成所选国家评估</button></div></section>
<section class="panel"><div class="panel-head"><h2>推荐市场排名</h2><span>综合机会指数</span></div><div class="ranking">
${market('01','美国',88,88,91,62,true)}${market('02','俄罗斯',85,84,78,58)}${market('03','菲律宾',82,85,66,35)}</div></section></div>
<section class="panel country-assessment" id="country-assessment" style="margin-top:16px">${countryAssessment('美国')}</section>
<section class="panel" style="margin-top:16px"><div class="panel-head"><h2>题材趋势与差异化机会</h2><span>近90天模拟趋势</span></div><div class="ranking">${trend('家庭复仇','↑ 31%','中','相比传统霸总题材，具备更高增长潜力与差异化空间。')}${trend('狼人爱情','↑ 18%','高','需求稳定，但头部内容集中，需要强化世界观设定。')}${trend('霸总爱情','↑ 6%','很高','商业化成熟但竞争拥挤，建议叠加身份反转与家庭冲突。')}</div></section>`,

risk: () => `${title('risk','<button class="small-btn">查看规则依据</button><button class="small-btn blue" id="scan-start">开始风险扫描</button>')}
${flow(1)}<div class="notice"><strong>关键判断：</strong>“合法”不等于“平台允许发布或允许变现”。系统同时评估法律与知识产权风险、AI透明度义务和平台生存风险。</div>
<div class="split"><section class="panel" style="position:relative"><div class="panel-head"><h2>待扫描素材</h2><span>已上传 4/5</span></div><div class="form-grid">${upload('剧本','全100集剧本.pdf','✓')}${upload('成片视频','第01–10集.mp4','✓')}${upload('宣传海报','美国版海报.png','✓')}${upload('英文配音','英语配音.wav','✓')}${upload('AI素材说明','尚未补充','＋')}</div><div class="action-panel"><p>目标市场：美国 · 发布平台：TikTok / YouTube / 短剧平台</p><button class="scan-btn" id="scan-run">开始风险扫描</button></div></section>
<section class="panel"><div class="panel-head"><h2>综合出海风险</h2><span>扫描完成 · 模拟结果</span></div><div class="risk-score"><div class="big-ring"><div><strong>68</strong><small>中高风险</small></div></div><div><h3>建议整改后发布</h3><p>共识别 11 个风险点<br>高风险 2 · 中风险 4 · 低风险 5</p><button class="small-btn blue" data-page-jump="localization">进入整改与适配 →</button></div></div></section></div>
<div class="split" style="margin-top:16px"><section class="panel risk-list"><div class="panel-head"><h2>法律与知识产权</h2><span>Legal & IP</span></div>${riskItem('AI人物肖像授权链不完整','第7集出现高度逼真的合成人物，缺少训练与授权说明。','高风险')}${riskItem('剧本改编权范围待确认','原著授权附件未覆盖海外多语言改编。','中风险')}${riskItem('背景音乐版权','已匹配商业授权记录。','低风险')}</section>
<section class="panel risk-list"><div class="panel-head"><h2>AI透明度与平台生存</h2><span>Platform Survival</span></div>${riskItem('AI合成内容标识缺失','TikTok / YouTube 发布时建议添加合成媒体标识。','高风险')}${riskItem('YouTube变现风险','重复镜头比例偏高，可能影响商业化审核。','中风险')}${riskItem('短剧平台发布风险','内容尺度处于可接受范围。','低风险')}</section></div>`,

localization: () => `${title('localization','<button class="small-btn">上传新剧本</button><button class="small-btn blue" data-page-jump="investment">完成适配并继续 →</button>')}
${flow(2)}<div class="split"><section class="panel"><div class="panel-head"><h2>文化适配检测</h2><span>美国 · 女性25–34岁</span></div>${metrics([['综合适配度','84','良好'],['文化敏感项','3','需要复核'],['台词待改','12','已定位'],['结构匹配度','76','可提升']])}<div class="risk-list">${riskItem('阶层表达过度脸谱化','“豪门/平民”冲突可保留，但建议弱化身份羞辱。','中风险')}${riskItem('恋爱关系边界','第12集强制壁咚情节可能引发负面反馈。','中风险')}${riskItem('家庭伦理','母女关系线具备跨文化共鸣潜力。','低风险')}</div></section>
<section class="panel"><div class="panel-head"><h2>台词本土化</h2><span>第 8 集 · 场景 14</span></div><div class="quote-box">原台词：“你这个绿茶，装什么无辜？”</div><div class="translation-card bad"><small>直译 · 不建议 ✕</small><p>You green tea, why are you pretending to be innocent?</p></div><div class="translation-card good"><small>美国自然表达 · 推荐 ✓</small><p>Stop playing innocent. We both know what you're doing.</p></div><div class="translation-card social"><small>TikTok年轻化表达 · 社交媒体语感 ⚡</small><p>Girl, drop the innocent act. Nobody's buying it.</p></div></section></div>
<section class="panel" style="margin-top:16px"><div class="panel-head"><h2>爆款结构拆解</h2><span>与美国女性向高表现样本模拟对比</span></div><div class="advice-grid"><div><small>开场钩子</small><strong>当前 28 秒<br><span class="negative">建议压缩至15秒内</span></strong></div><div><small>第一次情绪高潮</small><strong>第 3 集<br><span class="positive">符合高表现结构</span></strong></div><div><small>身份反转</small><strong>第 8 集<br><span class="negative">建议提前至前3集</span></strong></div><div><small>付费卡点</small><strong>第 10 集<br><span class="positive">冲突强度良好</span></strong></div></div><div class="insight"><strong>你的作品和爆款相比缺什么？</strong> 核心身份反转出现偏晚；第1集的主要冲突建立慢于同类高表现内容。建议前置家庭矛盾，并在前三集完成第一次身份反转。</div></section>`,

investment: () => `${title('investment','<button class="small-btn">调整参数</button><button class="small-btn blue" data-page-jump="growth">确认方案并模拟上线 →</button>')}
${flow(3)}<div class="notice info"><strong>情景模拟：</strong>以下结果基于模拟行业参数和案例数据，仅用于经营决策情景分析，不构成实际收益承诺。</div>
${metrics([['制作成本','¥120,000','固定投入'],['推广预算','¥80,000','可配置'],['总投入','¥200,000','100集'],['目标市场','美国','霸总爱情']])}
<div class="budget-options">${plan('保守方案','12.5%','低',25,12.5,62.5,'¥225,000','¥25,000')}${plan('均衡方案','30%','中',37.5,25,37.5,'¥260,000','¥60,000',true)}${plan('激进方案','55%','高',55,25,20,'¥310,000','¥110,000')}</div>
<section class="panel" style="margin-top:16px"><div class="panel-head"><h2>AI为什么推荐均衡方案？</h2><span>经营解释</span></div><div class="advice-grid"><div><small>TikTok · ¥30,000</small><strong>适合快速验证女性向素材与低成本获客</strong></div><div><small>YouTube · ¥20,000</small><strong>兼顾长尾播放与商业化观察</strong></div><div><small>短剧平台 · ¥30,000</small><strong>承接深度用户与付费转化</strong></div><div><small>风险缓冲</small><strong>保留跨平台验证空间，降低单一渠道依赖</strong></div></div></section>`,

growth: () => `${title('growth','<button class="small-btn">导入运营数据</button><button class="small-btn blue" data-page-jump="ai">生成下一部建议 →</button>')}
${flow(4)}${metrics([['总播放量','1,284万','+18.2%','▶'],['3秒留存','88%','高于基准6.4%'],['付费转化率','4.8%','+0.7%','¥'],['整体ROI','196%','模拟运营数据','↗']])}
<div class="split"><section class="panel"><div class="panel-head"><h2>渠道经营表现</h2><span>投放后第14天</span></div><div class="advice-grid" style="grid-template-columns:1fr 1fr"><div><small>TikTok</small><strong style="font-size:23px">ROI 238%</strong><p class="positive" style="font-size:9px">获客效率最优</p></div><div><small>YouTube</small><strong style="font-size:23px">ROI 142%</strong><p style="font-size:9px;color:#7c899b">长尾稳定，冷启动偏慢</p></div></div><div class="insight"><strong>AI提示：</strong>TikTok当前获客效率明显高于YouTube，建议下一轮将20% YouTube冷启动预算转向TikTok素材测试。</div></section>
<section class="panel"><div class="panel-head"><h2>剧集留存</h2><span>前 8 集</span></div><div class="chart">${[88,76,70,49,57,55,52,51].map((v,i)=>`<div class="${i===3?'abnormal':''}" style="height:${v}%"><span>${v}%</span></div>`).join('')}</div><div class="chart-labels">${[1,2,3,4,5,6,7,8].map(i=>`<span>第${i}集</span>`).join('')}</div><div class="notice"><strong>第4集异常流失：</strong>第3集建立的核心冲突在第4集没有及时推进，用户情绪期待未得到满足。</div></section></div>
<section class="panel next-project" style="margin-top:16px"><div class="panel-head"><h2>下一部项目建议</h2><span>基于本项目市场、内容与运营结果生成</span></div><div class="advice-grid"><div><small>目标市场与用户</small><strong>美国<br>女性 25–34岁</strong></div><div><small>题材建议</small><strong>家庭复仇<br>＋ 情感关系</strong></div><div><small>内容建议</small><strong>15秒内建立冲突<br>前三集完成反转</strong></div><div><small>投放建议</small><strong>提高TikTok比例<br>降低YouTube冷启动</strong></div></div></section>`,

ai: () => `${title('ai','<button class="small-btn">导出完整决策报告</button><button class="small-btn blue" id="new-project">基于建议创建下一部 →</button>')}
${flow(5)}<section class="panel next-project"><div class="panel-head"><h2>AI全球发行决策简报</h2><span>基于 5 个环节 · 27 项关键信号</span></div><h2 style="font-size:24px;margin:5px 0 10px">第一部剧的数据，正在指导第二部剧。</h2><p style="font-size:11px;color:#aabbd5;line-height:1.8;max-width:760px">《亿万总裁的秘密新娘》验证了美国女性向市场的商业潜力，同时暴露出传统霸总赛道竞争拥挤、AI标识缺失、第4集冲突断档和YouTube冷启动效率偏低等问题。</p><div class="advice-grid" style="margin-top:22px"><div><small>继续做什么</small><strong>继续美国市场<br>锁定女性25–34岁</strong></div><div><small>内容怎么变</small><strong>减少传统霸总套路<br>增加家庭复仇元素</strong></div><div><small>结构怎么调</small><strong>提前情绪高潮<br>前三集完成身份反转</strong></div><div><small>预算怎么投</small><strong>提高TikTok预算<br>降低YouTube冷启动</strong></div></div></section>
<div class="split" style="margin-top:16px"><section class="panel"><div class="panel-head"><h2>决策依据追溯</h2><span>可解释AI</span></div><div class="activity-list">${activity('01','市场雷达：美国机会指数88，但霸总题材竞争强度高。','建议叠加家庭复仇')}${activity('02','风险闸门：发现AI人物肖像授权与合成内容标识问题。','发布前完成整改')}${activity('03','本土化实验室：身份反转过晚，部分台词存在文化折损。','前置冲突并重写表达')}${activity('04','运营驾驶舱：TikTok ROI 238%，第4集留存降至49%。','调整预算与剧情结构')}</div></section><section class="panel"><div class="panel-head"><h2>下一部项目草案</h2><span>AI已预填</span></div><div class="form-grid">${field('项目代号','重生后，我夺回了一切')}${select('目标市场',['美国 · 女性25–34岁'])}${select('核心题材',['家庭复仇 + 情感关系'])}${field('建议集数','80–100 集')}</div><div class="action-panel"><p>创建后将重新进入“市场 → 内容 → 风险 → 发行 → 数据”闭环。</p><button class="scan-btn" id="create-next">创建下一部项目</button></div></section></div>`
};

function project(name,meta,status,opp,risk,roi,cover,live=false){return `<div class="project-card"><img class="project-poster" src="assets/covers/${cover}" alt="《${name}》封面"><div><h3>《${name}》</h3><p>${meta}</p></div><div class="project-stat"><span>项目阶段</span><b class="status ${live?'live':''}">${status}</b></div><div class="project-stat hide-tablet"><span>机会指数</span><strong>${opp}</strong></div><div class="project-stat hide-tablet"><span>风险指数</span><strong>${risk}</strong></div><div class="project-stat"><span>${live?'当前':'预测'}ROI</span><strong>${roi}</strong></div><button class="enter-link" data-page-jump="market">进入项目 →</button></div>`}
function activity(icon,text,time){return `<div class="activity"><i>${icon}</i><div><p>${text}</p><small>${time}</small></div></div>`}
function field(label,value,mode=''){return `<div class="field"><label>${label}</label><input value="${value}" ${mode==='readonly'?'readonly aria-readonly="true"':''}></div>`}
function select(label,opts,id=''){return `<div class="field"><label>${label}</label><select ${id?`id="${id}"`:''}>${opts.map(o=>`<option>${o}</option>`).join('')}</select></div>`}
function upload(label,name,state){return `<div class="field"><label>${label}</label><div style="border:1px dashed #ccd6e4;border-radius:9px;padding:13px;font-size:10px;display:flex;justify-content:space-between"><span>${name}</span><b class="${state==='✓'?'positive':''}">${state}</b></div></div>`}
function market(rank,name,score,demand,commerce,difficulty,recommended=false){return `<div class="market-card ${recommended?'recommended':''}" data-country="${name}" role="button" tabindex="0" title="点击生成${name}专项评估"><span class="rank">${rank} ${recommended?'· AI优先推荐':''}</span><h3>${name}<strong>${score}</strong></h3><div class="market-bars">${[['市场需求',demand],['商业化潜力',commerce],['本土化难度',difficulty]].map(([n,v])=>`<div><span>${n}</span><i class="bar"><i style="width:${v}%"></i></i><b>${v}</b></div>`).join('')}</div><div class="insight">${name==='美国'?'女性情感需求旺盛、商业化能力强；传统霸总竞争激烈，建议增加身份反转与家庭冲突。':name==='俄罗斯'?'情感伦理、身份反转与强冲突叙事具备测试空间；建议重点进行俄语台词、文化语境与发行渠道适配。':name==='菲律宾'?'家庭情感内容接受度高，本土化难度较低，适合验证增量题材。':'付费能力较好，但语言与文化表达需要精细适配。'}</div></div>`}
function countryAssessment(country){const d=countryAssessments[country]||countryAssessments['美国'];return `<div class="panel-head"><div><h2>${country}专项适配评估</h2><p>按当前选择国家生成 · 不改变全球推荐排名</p></div><span class="assessment-badge">已生成模拟评估</span></div><div class="assessment-grid"><div class="assessment-score"><small>市场机会指数</small><strong>${d.opportunity}<em>/100</em></strong><span>${country==='美国'?'全球推荐第1':'当前国家专项结果'}</span></div><div class="assessment-score risk"><small>适配风险指数</small><strong>${d.risk}<em>/100</em></strong><span>${d.level}</span></div><div class="assessment-factor"><div><span>语言适配风险</span><b>${d.language}</b></div><i><i style="width:${d.language}%"></i></i><p>${d.languageTip}</p></div><div class="assessment-factor"><div><span>文化语境风险</span><b>${d.culture}</b></div><i><i style="width:${d.culture}%"></i></i><p>${d.advice}</p></div><div class="assessment-factor"><div><span>渠道适配度</span><b>${d.channel}</b></div><i class="safe-bar"><i style="width:${d.channel}%"></i></i><p>指数基于比赛模拟参数，仅用于方案比较。</p></div></div>`}
function trend(name,growth,level,text){return `<div class="market-card"><span class="rank">潜力题材</span><h3>${name}<strong>${growth}</strong></h3><p style="font-size:9px;color:#7f8b9d">竞争程度：${level}</p><div class="insight">${text}</div></div>`}
function riskItem(name,desc,level){const cls=level==='高风险'?'high':level==='中风险'?'mid':'low';return `<div class="risk-item"><div><h4>${name}</h4><p>${desc}</p></div><span class="tag ${cls}">${level}</span></div>`}
function plan(name,roi,risk,tiktok,youtube,platform,revenue,profit,recommended=false){return `<div class="plan-card ${recommended?'recommended':''}">${recommended?'<span class="ai-recommend">AI推荐</span>':''}<h3>${name}</h3><p style="font-size:9px;color:#7d899b">风险：<b>${risk}</b></p><div class="allocation"><i style="width:${tiktok}%"></i><i style="width:${youtube}%"></i><i style="width:${platform}%"></i></div><div class="allocation-legend"><span><i class="tk"></i>TikTok</span><span><i class="yt"></i>YouTube</span><span><i class="short"></i>短剧平台</span></div><div class="money-row"><span>TikTok</span><b>¥${tiktok*800}</b></div><div class="money-row"><span>YouTube</span><b>¥${youtube*800}</b></div><div class="money-row platform-row"><span>短剧平台<small>如 DramaWave、ReelShort</small></span><b>¥${platform*800}</b></div><div class="plan-kpi"><div><small>预测ROI</small><strong>${roi}</strong></div><div><small>预计利润</small><strong>${profit}</strong></div></div><p style="font-size:8px;color:#929dae">预计收入 ${revenue} · 总成本 ¥200,000</p></div>`}

function render(id='dashboard'){
  const page = pages[id] ? id : 'dashboard';
  screen.innerHTML = pages[page]();
  crumb.textContent = pageMeta[page][0];
  nav.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  location.hash = `app/${page}`;
  document.querySelector('.sidebar').classList.remove('open');
  bindActions();
  window.scrollTo(0,0);
}
function enterApp(page='dashboard') { landing.hidden=true; app.hidden=false; render(page); }
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200)}
function bindActions(){
  screen.querySelectorAll('[data-page-jump]').forEach(b=>b.onclick=()=>render(b.dataset.pageJump));
  const countrySelect=document.querySelector('#target-country');
  if(countrySelect){
    const refreshSelection=()=>{screen.querySelectorAll('.market-card[data-country]').forEach(card=>card.classList.toggle('selected-market',card.dataset.country===countrySelect.value));const run=document.querySelector('#market-run');if(run&&!run.disabled)run.textContent=`生成${countrySelect.value}专项评估`};
    countrySelect.onchange=refreshSelection;
    refreshSelection();
    ['market-run','market-analyze'].forEach(id=>{const b=document.querySelector(`#${id}`);if(b)b.onclick=()=>runMarketAssessment(b,countrySelect.value)});
    screen.querySelectorAll('.market-card[data-country]').forEach(card=>{card.onclick=()=>{countrySelect.value=card.dataset.country;refreshSelection();runMarketAssessment(document.querySelector('#market-run'),card.dataset.country)};card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click()}}});
  }
  ['scan-run','scan-start'].forEach(id=>{const b=document.querySelector(`#${id}`);if(b)b.onclick=()=>runScan(b)});
  const create=document.querySelector('#create-next')||document.querySelector('#new-project'); if(create)create.onclick=()=>showToast('已基于上一部数据创建新项目草案');
}
function runMarketAssessment(button,country){
  if(!button)return;button.disabled=true;const oldText=button.textContent;button.textContent=`AI 正在生成${country}评估…`;
  setTimeout(()=>{const target=document.querySelector('#country-assessment');if(target)target.innerHTML=countryAssessment(country);screen.querySelectorAll('.market-card[data-country]').forEach(card=>card.classList.toggle('selected-market',card.dataset.country===country));button.disabled=false;button.textContent=button.id==='market-analyze'?'重新分析全球市场':`已生成${country}评估 ✓`;showToast(`${country}专项评估完成：适配风险指数 ${countryAssessments[country].risk}`)},900)
}
function runScan(button){
  button.disabled=true;const panel=screen.querySelector('.split .panel');const overlay=document.createElement('div');overlay.className='scan-overlay';overlay.innerHTML='<div><div class="scanner"></div><p id="scan-status">正在识别AI生成内容……</p></div>';panel.append(overlay);
  const states=['正在检测版权与肖像风险……','正在匹配美国市场规则……','正在匹配TikTok平台政策……','正在匹配YouTube商业化政策……'];let i=0;const timer=setInterval(()=>{if(i<states.length){overlay.querySelector('p').textContent=states[i++]}else{clearInterval(timer);overlay.remove();button.textContent='扫描完成 ✓';showToast('风险扫描完成：发现2项高风险问题')}},520)
}

document.querySelectorAll('[data-enter]').forEach(b=>b.addEventListener('click',()=>enterApp('dashboard')));
nav.addEventListener('click',e=>{const b=e.target.closest('button[data-page]');if(b)render(b.dataset.page)});
document.querySelector('#sidebar-toggle').onclick=()=>document.querySelector('.sidebar').classList.toggle('open');
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#app/')){landing.hidden=true;app.hidden=false;render(location.hash.split('/')[1])}});
if(location.hash.startsWith('#app/')) enterApp(location.hash.split('/')[1]);
