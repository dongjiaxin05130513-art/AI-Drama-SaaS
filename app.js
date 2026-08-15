const landing = document.querySelector('#landing');
const app = document.querySelector('#app');
const screen = document.querySelector('#screen');
const crumb = document.querySelector('#crumb');
const nav = document.querySelector('#app-nav');
const toast = document.querySelector('#toast');

const pageMeta = {
  dashboard: ['AI短剧出海驾驶舱', '汇总项目、市场、合规、平台与商业价值信号，掌握企业出海经营全局。'],
  projects: ['项目管理', '让每一个项目沿着同一条全球发行决策链推进。'],
  market: ['市场与选题中心', '连接全球短剧市场雷达与爆款案例库，回答企业下一部应该做什么题材。'],
  'hit-lab': ['AI爆款短剧拆解实验室', '从全球高表现案例中提炼可迁移的内容结构、情绪机制与商业传播公式。'],
  localization: ['内容出海适配中心', '从文化、台词、人物与内容节奏出发，把中国故事改造成海外用户愿意看的内容。'],
  risk: ['出海风险合规中心', '在上传平台之前，对版权、AI内容与平台规则进行一次发行前体检。'],
  investment: ['发行与投放决策', '在真正花掉推广预算之前，先模拟不同发行方案。'],
  distribution: ['发行增长中心', '统一完成平台匹配、投放策略规划与上线后的海外运营增长分析。'],
  valuation: ['AI项目投决中心', 'AI Project Investment Decision Center · 汇总全流程数据，回答项目是否值得出海与继续投入。'],
  'valuation-report': ['AI出海价值评估报告', '企业投资终审演示报告。'],
  growth: ['海外运营驾驶舱', '把第一部剧的数据，变成下一部剧的决策依据。'],
  ai: ['AI决策中心', '串联市场、内容、风险与经营数据，明确下一步应该怎么做。']
};

// 模拟评估数据层：未来可由 AI 模型接口、项目数据库或用户上传数据替换。
const valuationModel = {
  project: '亿万总裁的秘密新娘',
  reportProject: '亿万总裁的秘密新娘',
  source: '中国制作',
  targetMarket: '美国',
  score: 82,
  grade: 'A级项目',
  verdict: '建议进入小规模测试发行',
  dimensions: [
    { name: '市场潜力', weight: 20, score: 88, analysis: '目标市场需求较高，女性情感题材仍具增长空间。' },
    { name: '内容竞争力', weight: 20, score: 84, analysis: '前三集冲突密度较高，但身份反转仍可进一步前置。' },
    { name: '本土化适配度', weight: 15, score: 78, analysis: '核心情感可跨文化传播，部分角色关系与台词需要重写。' },
    { name: '合规安全度', weight: 15, score: 72, analysis: '需补充AI合成内容标识，并确认人物肖像与素材授权链。' },
    { name: '平台匹配度', weight: 15, score: 86, analysis: '适合短剧平台承接付费，TikTok用于素材测试与获客。' },
    { name: '商业变现潜力', weight: 15, score: 81, analysis: '均衡投放情景具备正向回报空间，建议先验证再扩大预算。' }
  ],
  platforms: [
    { name: 'ReelShort', score: 91, role: '正片首发', color: '#377cf0' },
    { name: 'TikTok', score: 78, role: '素材测试与获客', color: '#7766e9' },
    { name: 'YouTube Shorts', score: 67, role: '长尾触达', color: '#31b499' }
  ]
};

const countryAssessments = {
  '美国': { opportunity: 88, risk: 62, level: '中等风险', language: 38, culture: 55, channel: 82, languageTip: '英语表达需避免中式直译，建议强化年轻化语感。', advice: '商业化能力强，但霸总赛道竞争激烈，建议增加家庭冲突与身份反转。' },
  '俄罗斯': { opportunity: 85, risk: 58, level: '中等风险', language: 72, culture: 58, channel: 64, languageTip: '当前为英语适配方案，与俄语市场不匹配，建议切换俄语本土化。', advice: '家庭悬疑与强冲突叙事具备测试空间，需重点适配俄语台词、文化语境与发行渠道。' },
  '菲律宾': { opportunity: 82, risk: 35, level: '较低风险', language: 32, culture: 30, channel: 73, languageTip: '英语内容基础适配度较高，可进一步优化当地社交媒体表达。', advice: '家庭情感内容接受度高，适合以较低本土化成本验证增量题材。' },
  '日本': { opportunity: 74, risk: 67, level: '中高风险', language: 78, culture: 69, channel: 61, languageTip: '需要日语重写而非直译，并调整人物关系中的礼貌层级。', advice: '都市复仇具备受众基础，但文化表达与叙事节奏需要精细适配。' }
};

const title = (id, actions = '') => `<div class="page-title"><div><h1>${pageMeta[id][0]}</h1><p>${pageMeta[id][1]}</p></div><div class="page-actions">${actions}</div></div>`;
const metrics = (items) => `<div class="metrics">${items.map(([name,value,note,icon='◈'])=>`<div class="metric"><div class="metric-head"><span>${name}</span><i class="metric-icon">${icon}</i></div><strong>${value}</strong><small class="${note?.startsWith('+')?'positive':''}">${note||'&nbsp;'}</small></div>`).join('')}</div>`;
const executiveSummary = () => `<div class="executive-summary">${[['当前项目','亿万总裁的秘密新娘','中国制作 → 全球发行','▣'],['AI出海综合评分','82 / 100','A级项目','✦'],['推荐市场','美国','机会指数 88','⌖'],['合规状态','修改后发行','安全度 68 / 100','◇'],['平台推荐','ReelShort','匹配度 91%','▶'],['商业价值预测','小规模测试','均衡方案 ROI 30%','¥']].map(([name,value,note,icon],i)=>`<article class="executive-card" style="--delay:${i*55}ms"><div><span>${name}</span><i>${icon}</i></div><strong>${value}</strong><small>${note}</small></article>`).join('')}</div>`;
const flow = (active=0) => `<div class="panel loop-progress"><div class="panel-head"><h2>企业决策链 · 《亿万总裁的秘密新娘》</h2><span>市场 → 内容 → 合规 → 增长 → 投决</span></div><div class="steps">${['选题分析','内容优化','合规审核','发行增长','商业决策'].map((s,i)=>`${i?'<i></i>':''}<div class="step ${i<active?'done':i===active?'active':''}"><b>${i<active?'✓':i+1}</b><span>${s}</span></div>`).join('')}</div></div>`;

const pages = {
dashboard: () => `${title('dashboard','<button class="small-btn">导出经营简报</button><button class="small-btn blue" data-page-jump="market">＋ 新建出海项目</button>')}
${executiveSummary()}
<div class="dashboard-grid">
  <section class="panel"><div class="panel-head"><h2>我的短剧项目</h2><button data-page-jump="projects">查看全部 →</button></div>
    ${project('亿万总裁的秘密新娘','中国制作 → 美国 · 霸总爱情','发行前','88','68','30%','us-billionaire.png')}
    ${project('极夜列车','中国制作 → 俄罗斯 · 家庭悬疑','本土化中','85','39','34%','russia-night-train.png')}
    ${project('消失的第七码头','中国制作 → 法国 / 德国 · 艺术犯罪','项目策划','79','46','—','europe-art-crime.png')}
  </section>
  <section class="panel"><div class="panel-head"><h2>AI决策动态</h2><span>持续更新</span></div><div class="activity-list">
    ${activity('↗','美国女性向情感短剧近期竞争热度持续较高。','市场与选题中心 · 12分钟前')}
    ${activity('!','《亿万总裁的秘密新娘》检测到2项高风险AI合成内容问题。','出海风险合规中心 · 28分钟前')}
    ${activity('4','第4集用户留存出现明显下降，建议复核冲突推进节奏。','发行增长中心 · 1小时前')}
    ${activity('¥','TikTok当前投放效率优于YouTube，建议下一轮调整20%预算。','发行增长中心 · 2小时前')}
  </div></section>
  ${flow(0)}
</div>`,

projects: () => `${title('projects','<button class="small-btn blue" data-page-jump="market">＋ 创建项目</button>')}
${flow(0)}<div class="panel"><div class="panel-head"><h2>项目组合</h2><span>共 5 个项目 · 以下均为比赛演示数据</span></div>
${project('亿万总裁的秘密新娘','中国制作 → 美国 · 霸总爱情','发行前','88','68','30%','us-billionaire.png')}
${project('极夜列车','中国制作 → 俄罗斯 · 家庭悬疑','本土化中','85','39','34%','russia-night-train.png')}
${project('消失的第七码头','中国制作 → 法国 / 德国 · 艺术犯罪','项目策划','79','46','—','europe-art-crime.png')}
${project('母亲，请别再伤害我','中国制作 → 菲律宾 · 家庭复仇','风险复核','82','24','28%','philippines-family.png')}
${project('她从火光中归来','中国制作 → 日本 · 都市复仇','投放中','76','42','25%','japan-rebirth.png',true)}
</div>`,

market: () => `${title('market','<button class="small-btn" data-page-jump="hit-lab">进入爆款拆解实验室</button><button class="small-btn blue" id="market-analyze">开始全球市场分析</button>')}
${flow(0)}<div class="split"><section class="panel"><div class="panel-head"><h2>项目分析条件</h2><span>基础信息</span></div><div class="form-grid">
${field('项目名称','亿万总裁的秘密新娘')}${field('内容来源国','中国','readonly')}${select('短剧题材',['霸总爱情','狼人爱情','家庭复仇'])}${select('目标用户',['女性 25–34岁','女性 18–24岁','泛用户'])}${field('预计制作成本','¥120,000')}${field('预计推广预算','¥80,000')}${select('内容语言',['中文原版 / 英语适配','中文原版 / 俄语适配','中文原版 / 多语言适配'],'content-language')}${field('集数','100 集')}${select('计划出海国家',['美国','俄罗斯','菲律宾','日本'],'target-country')}</div><div class="action-panel"><p>中国团队制作，面向全球发行；选择国家后生成该市场专项适配风险。</p><button class="scan-btn" id="market-run">生成所选国家评估</button></div></section>
<section class="panel"><div class="panel-head"><h2>推荐市场排名</h2><span>综合机会指数</span></div><div class="ranking">
${market('01','美国',88,88,91,62,true)}${market('02','俄罗斯',85,84,78,58)}${market('03','菲律宾',82,85,66,35)}</div></section></div>
<section class="panel country-assessment" id="country-assessment" style="margin-top:16px">${countryAssessment('美国')}</section>
<section class="panel market-snapshot" style="margin-top:16px"><div class="panel-head"><div><h2>美国女性向短剧市场快照</h2><p>目标用户：女性25–34岁 · 模拟市场信号</p></div><span>MARKET SIGNAL</span></div><div class="market-signal-grid"><div><small>市场需求</small><strong>★★★★★</strong><p>强情绪关系内容需求旺盛</p></div><div><small>竞争强度</small><strong>★★★★<i>★</i></strong><p>霸总爱情进入高竞争区间</p></div><div><small>增长趋势</small><strong>★★★★★</strong><p>家庭复仇细分方向增长明显</p></div><div><small>用户偏好</small><b>身份反转 + 强冲突</b><p>前三集需要完成第一爽点</p></div><div><small>推荐题材</small><b>家庭复仇 × 女性成长</b><p>减少传统霸总同质化</p></div></div></section>
<section class="panel" style="margin-top:16px"><div class="panel-head"><h2>题材趋势与差异化机会</h2><span>近90天模拟趋势</span></div><div class="ranking">${trend('家庭复仇','↑ 31%','中','相比传统霸总题材，具备更高增长潜力与差异化空间。')}${trend('狼人爱情','↑ 18%','高','需求稳定，但头部内容集中，需要强化世界观设定。')}${trend('霸总爱情','↑ 6%','很高','商业化成熟但竞争拥挤，建议叠加身份反转与家庭冲突。')}</div></section>
<section class="panel hit-library" style="margin-top:16px"><div class="panel-head"><div><h2>AI爆款短剧拆解实验室</h2><p>全球爆款案例库 · 模拟案例数据</p></div><button data-page-jump="hit-lab">查看深度拆解 →</button></div><div class="hit-case-grid">${hitCase('亿万新娘的双面人生','美国','ReelShort','女性情感 / 身份反转',94,'us-billionaire.png')}${hitCase('极夜失踪者','俄罗斯','DramaBox','家庭悬疑 / 复仇',89,'russia-night-train.png')}${hitCase('第七码头谜案','法国 / 德国','YouTube Shorts','艺术犯罪 / 悬疑',86,'europe-art-crime.png')}</div></section>`,

'hit-lab': () => `${title('hit-lab','<button class="small-btn" data-page-jump="market">← 返回市场与选题</button><button class="small-btn blue" id="generate-topic">生成AI选题建议</button>')}
${flow(0)}<section class="panel hit-detail-hero"><img src="assets/covers/us-billionaire.png" alt="亿万新娘的双面人生案例封面"><div><span class="case-badge">全球爆款案例 · 模拟数据</span><h2>《亿万新娘的双面人生》</h2><p>美国 · ReelShort · 女性情感 / 身份反转</p><div class="case-meta"><span>爆款指数 <b>94</b></span><span>前三集留存 <b>81%</b></span><span>付费转化 <b>5.6%</b></span><span>传播效率 <b>92</b></span></div></div><div class="case-conclusion"><small>AI一句话拆解</small><strong>用身份落差制造第一钩子，用连续反转维持追剧动力。</strong></div></section>
<div class="hit-analysis-grid"><section class="panel"><div class="panel-head"><div><h2>爆款基因分析</h2><p>六维内容传播模型</p></div><span>综合 91</span></div>${hitRadar()}</section><section class="panel"><div class="panel-head"><div><h2>AI提炼爆款公式</h2><p>可迁移的内容结构，不复制具体剧情</p></div><span>Formula 01</span></div><div class="hit-formula"><span>身份差异</span><i>＋</i><span>情感冲突</span><i>＋</i><span>连续反转</span><i>＋</i><span>阶段性爽点</span><b>＝</b><strong>高传播短剧模型</strong></div><div class="insight"><strong>专业判断：</strong>核心并非“霸总”标签本身，而是人物权力关系每隔2–3集发生一次可感知变化。</div></section></div>
<section class="panel story-structure"><div class="panel-head"><div><h2>剧情结构与用户留存分析</h2><p>黄金前三集 · 情绪曲线 · 高潮节点</p></div><span>前12集模拟</span></div><div class="story-chart"><svg viewBox="0 0 800 210" role="img" aria-label="前12集情绪与留存曲线"><defs><linearGradient id="emotionArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#397cf0" stop-opacity=".3"/><stop offset="1" stop-color="#397cf0" stop-opacity="0"/></linearGradient></defs><path class="area" d="M20 174 L80 135 L140 92 L200 128 L260 70 L320 112 L380 48 L440 96 L500 60 L560 105 L620 40 L680 76 L740 28 L740 190 L20 190 Z"/><path class="line" d="M20 174 L80 135 L140 92 L200 128 L260 70 L320 112 L380 48 L440 96 L500 60 L560 105 L620 40 L680 76 L740 28"/>${[1,2,3,4,5,6,7,8,9,10,11,12].map((n,i)=>`<circle cx="${20+i*60}" cy="${[174,135,92,128,70,112,48,96,60,105,40,76][i]}" r="4"/><text x="${20+i*60}" y="205">${n}</text>`).join('')}</svg><div class="story-nodes"><div><b>第1集</b><span>婚礼背叛<br>建立核心冲突</span></div><div><b>第3集</b><span>身份首次反转<br>形成追剧钩子</span></div><div><b>第7集</b><span>关系破裂<br>情绪峰值</span></div><div><b>第11集</b><span>真相揭晓<br>付费关键点</span></div></div></div></section>
<section class="panel topic-recommend"><div class="panel-head"><div><h2>AI选题推荐</h2><p>基于美国市场 · 女性25–34岁 · 制作预算20万元</p></div><span>下一部方向</span></div><div class="topic-result"><div><small>推荐方向</small><h3>家庭复仇 × 隐藏身份 × 女性成长</h3><p>避开传统霸总同质化，以家庭利益冲突推动身份反转；前三集完成第一次权力关系逆转。</p></div><div class="topic-score"><span>市场空间 <b>89</b></span><span>差异化程度 <b>86</b></span><span>预算适配度 <b>92</b></span></div><button class="scan-btn" data-page-jump="localization">使用该方向进入内容适配 →</button></div></section>`,

risk: () => `${title('risk','<button class="small-btn">查看规则依据</button><button class="small-btn blue" id="scan-start">开始风险扫描</button>')}
${flow(2)}<div class="notice"><strong>关键判断：</strong>“合法”不等于“平台允许发布或允许变现”。系统同时评估法律与知识产权风险、AI透明度义务和平台生存风险。</div>
<div class="split"><section class="panel" style="position:relative"><div class="panel-head"><h2>待扫描素材</h2><span>已上传 4/5</span></div><div class="form-grid">${upload('剧本','全100集剧本.pdf','✓')}${upload('成片视频','第01–10集.mp4','✓')}${upload('宣传海报','美国版海报.png','✓')}${upload('英文配音','英语配音.wav','✓')}${upload('AI素材说明','尚未补充','＋')}</div><div class="action-panel"><p>目标市场：美国 · 发布平台：TikTok / YouTube / 短剧平台</p><button class="scan-btn" id="scan-run">开始风险扫描</button></div></section>
<section class="panel"><div class="panel-head"><h2>合规安全度</h2><span>扫描完成 · 模拟结果</span></div><div class="risk-score"><div class="big-ring"><div><strong>68</strong><small>安全度 / 100</small></div></div><div><span class="compliance-status warning">黄色 · 修改后发行</span><h3>建议完成重点整改后发布</h3><p>共识别 11 个风险点<br>高风险 2 · 中风险 4 · 低风险 5</p><button class="small-btn blue" data-page-jump="distribution">完成整改，进入发行规划 →</button></div></div></section></div>
<div class="split" style="margin-top:16px"><section class="panel risk-list"><div class="panel-head"><h2>法律与知识产权</h2><span>Legal & IP</span></div>${riskItem('AI人物肖像授权链不完整','第7集出现高度逼真的合成人物，缺少训练与授权说明。','高风险')}${riskItem('剧本改编权范围待确认','原著授权附件未覆盖海外多语言改编。','中风险')}${riskItem('背景音乐版权','已匹配商业授权记录。','低风险')}</section>
<section class="panel risk-list"><div class="panel-head"><h2>AI透明度与平台生存</h2><span>Platform Survival</span></div>${riskItem('AI合成内容标识缺失','TikTok / YouTube 发布时建议添加合成媒体标识。','高风险')}${riskItem('YouTube变现风险','重复镜头比例偏高，可能影响商业化审核。','中风险')}${riskItem('短剧平台发布风险','内容尺度处于可接受范围。','低风险')}</section></div>`,

localization: () => `${title('localization','<button class="small-btn">上传新剧本</button><button class="small-btn blue" data-page-jump="risk">完成内容适配，进入合规审核 →</button>')}
${flow(1)}<div class="split"><section class="panel"><div class="panel-head"><h2>AI剧本文化分析</h2><span>美国 · 女性25–34岁</span></div>${metrics([['综合适配度','84','良好'],['文化敏感项','3','需要复核'],['台词待改','12','已定位'],['结构匹配度','76','可提升']])}<div class="risk-list">${riskItem('阶层表达过度脸谱化','“豪门/平民”冲突可保留，但建议弱化身份羞辱。','中风险')}${riskItem('恋爱关系边界','第12集强制壁咚情节可能引发负面反馈。','中风险')}${riskItem('宗教与价值观','未发现明显宗教冲突；个人选择表达符合目标市场主流接受区间。','低风险')}${riskItem('家庭伦理','母女关系线具备跨文化共鸣潜力。','低风险')}</div></section>
<section class="panel"><div class="panel-head"><h2>台词本土化</h2><span>第 8 集 · 场景 14</span></div><div class="quote-box">原台词：“你这个绿茶，装什么无辜？”</div><div class="translation-card bad"><small>直译 · 不建议 ✕</small><p>You green tea, why are you pretending to be innocent?</p></div><div class="translation-card good"><small>美国自然表达 · 推荐 ✓</small><p>Stop playing innocent. We both know what you're doing.</p></div><div class="translation-card social"><small>TikTok年轻化表达 · 社交媒体语感 ⚡</small><p>Girl, drop the innocent act. Nobody's buying it.</p></div></section></div>
<section class="panel localization-actions" style="margin-top:16px"><div class="panel-head"><h2>AI本地化优化清单</h2><span>从翻译升级为内容改造</span></div><div class="localization-action-grid"><div><i>台</i><small>台词优化</small><strong>12处表达已生成自然口语版本</strong></div><div><i>名</i><small>人名调整</small><strong>主角姓名与称谓层级建议本地化</strong></div><div><i>景</i><small>场景调整</small><strong>婚礼与家庭聚会场景需弱化中式礼俗说明</strong></div><div><i>宣</i><small>营销文案</small><strong>生成3组 TikTok 钩子文案与海报短句</strong></div></div></section>
<section class="panel" style="margin-top:16px"><div class="panel-head"><h2>内容爆款优化</h2><span>与美国女性向高表现样本模拟对比</span></div><div class="advice-grid"><div><small>开场钩子</small><strong>当前 28 秒<br><span class="negative">建议压缩至15秒内</span></strong></div><div><small>第一次情绪高潮</small><strong>第 3 集<br><span class="positive">符合高表现结构</span></strong></div><div><small>身份反转</small><strong>第 8 集<br><span class="negative">建议提前至前3集</span></strong></div><div><small>付费卡点</small><strong>第 10 集<br><span class="positive">冲突强度良好</span></strong></div></div><div class="insight"><strong>你的作品和爆款相比缺什么？</strong> 核心身份反转出现偏晚；第1集的主要冲突建立慢于同类高表现内容。建议前置家庭矛盾，并在前三集完成第一次身份反转。</div></section>`,

investment: () => `${title('investment','<button class="small-btn">调整参数</button><button class="small-btn blue" data-page-jump="valuation">确认方案并进入价值终审 →</button>')}
${flow(3)}<div class="notice info"><strong>情景模拟：</strong>以下结果基于模拟行业参数和案例数据，仅用于经营决策情景分析，不构成实际收益承诺。</div>
${metrics([['制作成本','¥120,000','固定投入'],['推广预算','¥80,000','可配置'],['总投入','¥200,000','100集'],['目标市场','美国','霸总爱情']])}
<div class="budget-options">${plan('保守方案','12.5%','低',25,12.5,62.5,'¥225,000','¥25,000')}${plan('均衡方案','30%','中',37.5,25,37.5,'¥260,000','¥60,000',true)}${plan('激进方案','55%','高',55,25,20,'¥310,000','¥110,000')}</div>
<section class="panel" style="margin-top:16px"><div class="panel-head"><h2>AI为什么推荐均衡方案？</h2><span>经营解释</span></div><div class="advice-grid"><div><small>TikTok · ¥30,000</small><strong>适合快速验证女性向素材与低成本获客</strong></div><div><small>YouTube · ¥20,000</small><strong>兼顾长尾播放与商业化观察</strong></div><div><small>短剧平台 · ¥30,000</small><strong>承接深度用户与付费转化</strong></div><div><small>风险缓冲</small><strong>保留跨平台验证空间，降低单一渠道依赖</strong></div></div></section>`,

distribution: () => `${title('distribution','<button class="small-btn">调整发行参数</button><button class="small-btn blue" data-page-jump="valuation">进入AI项目投决 →</button>')}
${flow(3)}<div class="center-tabs"><button data-section-target="platform-match" class="active"><span>01</span>平台匹配分析</button><button data-section-target="budget-strategy"><span>02</span>投放策略规划</button><button data-section-target="operations-analysis"><span>03</span>海外运营分析</button></div>
<section class="panel distribution-section" id="platform-match"><div class="panel-head"><div><h2>平台匹配分析</h2><p>基于内容结构、用户画像、商业模式与合规结果综合判断</p></div><span>四平台模拟对比</span></div><div class="channel-match-grid">${channelMatch('ReelShort',91,'正片首发','女性情感付费链路成熟','#377cf0')}${channelMatch('TikTok',85,'素材测试 / 获客','适合快速验证钩子与人群','#7766e9')}${channelMatch('DramaBox',82,'补充发行','适合短剧付费用户承接','#31b499')}${channelMatch('YouTube Shorts',67,'长尾触达','商业化稳定但冷启动较慢','#e2a63b')}</div><div class="distribution-callout"><div><small>AI平台组合建议</small><strong>ReelShort 承接正片付费 + TikTok 完成素材测试与低成本获客</strong></div><button class="small-btn" data-section-target="budget-strategy">查看预算方案 ↓</button></div></section>
<section class="distribution-section" id="budget-strategy"><div class="section-inline-title"><div><span>02 / INVESTMENT PLAN</span><h2>投放策略规划</h2><p>输入预算后生成测试投入、平台分配与素材策略。</p></div>${metrics([['推广预算','¥80,000','可配置'],['测试周期','14天','首轮验证'],['素材组合','3 × 4','3个钩子 / 4种包装'],['目标市场','美国','女性25–34岁']])}</div><div class="notice info"><strong>情景模拟：</strong>以下结果基于模拟行业参数和案例数据，仅用于经营决策情景分析，不构成实际收益承诺。</div><div class="budget-options">${plan('保守方案','12.5%','低',25,12.5,62.5,'¥225,000','¥25,000')}${plan('均衡方案','30%','中',37.5,25,37.5,'¥260,000','¥60,000',true)}${plan('激进方案','55%','高',55,25,20,'¥310,000','¥110,000')}</div><section class="panel material-strategy"><div class="panel-head"><h2>AI素材测试策略</h2><span>首轮14天</span></div><div class="advice-grid"><div><small>钩子A · 身份揭露</small><strong>15秒内完成第一次身份落差</strong></div><div><small>钩子B · 婚礼冲突</small><strong>强化背叛与反击的情绪对比</strong></div><div><small>钩子C · 家庭秘密</small><strong>面向25–34岁女性测试共鸣</strong></div><div><small>止损阈值</small><strong>CTR低于1.2%时暂停并替换素材</strong></div></div></section></section>
<section class="distribution-section" id="operations-analysis"><div class="section-inline-title"><div><span>03 / GROWTH ANALYTICS</span><h2>海外运营分析</h2><p>上线数据反向指导预算、素材与剧情优化。</p></div>${metrics([['总播放量','1,284万','+18.2%','▶'],['完播率','52%','高于基准4.1%'],['付费转化率','4.8%','+0.7%','¥'],['整体ROI','196%','模拟运营数据','↗']])}</div><div class="split"><section class="panel"><div class="panel-head"><h2>平台经营表现</h2><span>投放后第14天</span></div><div class="growth-channel-list"><div><span>TikTok<small>获客效率最优</small></span><strong>ROI 238%</strong><i><i style="width:92%"></i></i></div><div><span>ReelShort<small>付费转化最优</small></span><strong>ROI 204%</strong><i><i style="width:84%"></i></i></div><div><span>YouTube Shorts<small>长尾稳定</small></span><strong>ROI 142%</strong><i><i style="width:61%"></i></i></div></div><div class="insight"><strong>AI增长建议：</strong>下一轮将20% YouTube冷启动预算转向 TikTok 钩子素材测试，同时保留 ReelShort 作为付费承接主阵地。</div></section><section class="panel"><div class="panel-head"><h2>剧集留存</h2><span>前 8 集</span></div><div class="chart">${[88,76,70,49,57,55,52,51].map((v,i)=>`<div class="${i===3?'abnormal':''}" style="height:${v}%"><span>${v}%</span></div>`).join('')}</div><div class="chart-labels">${[1,2,3,4,5,6,7,8].map(i=>`<span>第${i}集</span>`).join('')}</div><div class="notice"><strong>第4集异常流失：</strong>核心冲突没有及时推进，建议在第4集前半段兑现上一集情绪期待。</div></section></div></section>
<section class="panel distribution-decision"><div><small>发行增长阶段结论</small><h2>平台路径与预算方案已具备测试条件</h2><p>下一步由AI项目投决中心综合市场、内容、合规与增长信号，给出是否继续投入的终审建议。</p></div><button class="scan-btn" data-page-jump="valuation">进入AI项目投决中心 →</button></section>`,

valuation: () => `${title('valuation','<button class="small-btn">查看评分依据</button><button class="small-btn blue" id="generate-value-report">生成AI出海价值评估报告</button>')}
${flow(4)}<div class="notice info"><strong>评估口径：</strong>以下结论综合前序市场、风险、本土化与发行模拟结果，使用比赛演示数据，不构成投资或收益承诺。</div>
<section class="valuation-hero panel reveal-card">
  <div class="value-ring" style="--score:${valuationModel.score}"><div><small>AI出海价值指数</small><strong>${valuationModel.score}</strong><em>/ 100</em></div></div>
  <div class="value-summary"><span class="value-kicker">AI PROJECT INVESTMENT DECISION</span><h2>项目综合价值达到测试发行门槛</h2><div class="value-meta"><span>项目评级 <b>${valuationModel.grade}</b></span><span>目标市场 <b>${valuationModel.targetMarket}</b></span><span>数据来源 <b>前四阶段分析</b></span></div><div class="value-verdict"><i></i><div><small>AI投资委员会建议</small><strong>${valuationModel.verdict}</strong></div></div></div>
  <div class="decision-question"><small>本页回答</small><p>这部AI短剧是否值得出海？<br>适合哪个市场？<br>是否值得继续投入？</p><button class="small-btn blue" data-page-jump="valuation-report">查看AI项目终审报告 →</button></div>
</section>
<div class="valuation-grid">
  <section class="panel radar-panel reveal-card"><div class="panel-head"><div><h2>六维价值分析雷达图</h2><p>权重合计 100%</p></div><span>综合加权评分</span></div>${valuationRadar()}<div class="radar-legend">${valuationModel.dimensions.map(d=>`<span><i></i>${d.name} <b>${d.score}</b></span>`).join('')}</div></section>
  <section class="panel dimension-panel reveal-card"><div class="panel-head"><div><h2>六维评分解释</h2><p>每项结论均可回溯至前序模块</p></div><span>可解释AI</span></div><div class="dimension-list">${valuationModel.dimensions.map((d,i)=>dimensionRow(d,i)).join('')}</div></section>
</div>
<section class="panel platform-section reveal-card"><div class="panel-head"><div><h2>平台发行建议</h2><p>短剧平台承接付费，社交平台负责低成本验证</p></div><span>平台匹配模拟</span></div><div class="platform-value-grid">${valuationModel.platforms.map((p,i)=>platformCard(p,i)).join('')}<div class="platform-strategy"><small>推荐发行组合</small><h3>正片 × 获客双路径</h3><div><span>正片发行</span><strong>优先投放 ReelShort</strong></div><div><span>营销素材</span><strong>通过 TikTok 测试用户反馈与获取流量</strong></div><p>YouTube Shorts 作为长尾触达渠道，控制冷启动投入。</p></div></div></section>
<section class="panel committee-report reveal-card"><div class="committee-head"><div><span>AI INVESTMENT COMMITTEE</span><h2>AI项目终审意见</h2></div><b>终审编号 · HJ-2026-0082</b></div><div class="committee-grid"><div class="committee-project"><small>终审项目</small><h3>《${valuationModel.reportProject}》</h3><span>综合评分 <b>${valuationModel.score}分</b> · ${valuationModel.grade}</span><p>中国制作 → 美国发行 · 女性25–34岁 · 情感 / 家庭冲突</p></div><div><h4>核心优势</h4><ul><li>女性情感题材符合目标市场需求</li><li>剧情冲突强，具备短剧传播特点</li><li>短剧平台与TikTok组合适配度较高</li></ul></div><div><h4>关键风险</h4><ul><li>同类型竞争激烈，需强化差异化</li><li>部分角色关系表达存在文化差异</li><li>AI标识及版权素材需进一步确认</li></ul></div><div class="final-recommend"><small>最终建议</small><strong>小规模测试发行</strong><ol><li>测试前3集用户反馈</li><li>根据数据优化投放素材</li><li>达到阈值后再扩大营销预算</li></ol></div></div><div class="committee-actions"><p>结论来自模拟行业参数与案例数据，仅用于比赛情景演示。</p><button class="scan-btn" id="generate-value-report-bottom">生成AI出海价值评估报告</button></div></section>`,

'valuation-report': () => `${reportToolbar()}<article class="report-document">
  <header class="report-cover"><div class="report-brand"><img src="assets/brand-mark.svg" alt=""><span>海剧智航<small>AI短剧全球发行决策SaaS</small></span></div><span class="report-chip">模拟评估报告</span><p>AI PROJECT INVESTMENT DECISION CENTER</p><h1>AI短剧出海<br>商业价值评估报告</h1><h2>《${valuationModel.reportProject}》</h2><div class="report-cover-meta"><span>评估市场：${valuationModel.targetMarket}</span><span>报告编号：HJ-2026-0082</span><span>生成日期：2026.08.14</span></div></header>
  <section class="report-section"><div class="report-section-title"><span>01</span><h2>项目终审摘要</h2></div><div class="report-score-row"><div class="report-score"><small>AI出海价值指数</small><strong>${valuationModel.score}<em>/100</em></strong></div><div><small>项目评级</small><strong>${valuationModel.grade}</strong></div><div><small>终审建议</small><strong class="positive">小规模测试发行</strong></div><div><small>优先市场</small><strong>${valuationModel.targetMarket}</strong></div></div><p class="report-lead">本项目具备进入美国女性向短剧市场的小规模验证条件。建议先完成AI标识、肖像授权与关键台词适配，再通过 ReelShort 正片发行与 TikTok 素材测试组合验证商业潜力。</p></section>
  <section class="report-section"><div class="report-section-title"><span>02</span><h2>六维价值评分</h2></div><div class="report-dimensions">${valuationModel.dimensions.map(d=>`<div><span>${d.name}<small>权重 ${d.weight}%</small></span><i><i style="width:${d.score}%"></i></i><strong>${d.score}</strong><p>${d.analysis}</p></div>`).join('')}</div></section>
  <section class="report-section report-two-col"><div><div class="report-section-title"><span>03</span><h2>市场与平台建议</h2></div><p><b>优先市场：</b>美国，女性25–34岁。家庭冲突与身份反转可作为霸总题材的差异化抓手。</p><p><b>正片发行：</b>ReelShort，匹配度91%。</p><p><b>营销获客：</b>TikTok，匹配度78%。</p><p><b>补充渠道：</b>YouTube Shorts，控制冷启动预算。</p></div><div><div class="report-section-title"><span>04</span><h2>风险与优化建议</h2></div><ul><li>补充AI合成内容标识与人物肖像授权材料。</li><li>弱化阶层羞辱表达，重写部分角色关系台词。</li><li>将身份反转提前至前三集，15秒内建立冲突。</li><li>先测试前三集及三组营销素材，再扩大预算。</li></ul></div></section>
  <footer class="report-footer"><p><strong>重要说明：</strong>本报告基于模拟行业参数和案例数据，仅用于经营决策情景分析与比赛演示，不构成投资建议或实际收益承诺。</p><span>海剧智航 · 让每一部AI短剧，在出海之前先做一次全球决策。</span></footer>
</article>`,

growth: () => `${title('growth','<button class="small-btn">导入运营数据</button><button class="small-btn blue" data-page-jump="ai">生成下一部建议 →</button>')}
${flow(5)}${metrics([['总播放量','1,284万','+18.2%','▶'],['3秒留存','88%','高于基准6.4%'],['付费转化率','4.8%','+0.7%','¥'],['整体ROI','196%','模拟运营数据','↗']])}
<div class="split"><section class="panel"><div class="panel-head"><h2>渠道经营表现</h2><span>投放后第14天</span></div><div class="advice-grid" style="grid-template-columns:1fr 1fr"><div><small>TikTok</small><strong style="font-size:23px">ROI 238%</strong><p class="positive" style="font-size:9px">获客效率最优</p></div><div><small>YouTube</small><strong style="font-size:23px">ROI 142%</strong><p style="font-size:9px;color:#7c899b">长尾稳定，冷启动偏慢</p></div></div><div class="insight"><strong>AI提示：</strong>TikTok当前获客效率明显高于YouTube，建议下一轮将20% YouTube冷启动预算转向TikTok素材测试。</div></section>
<section class="panel"><div class="panel-head"><h2>剧集留存</h2><span>前 8 集</span></div><div class="chart">${[88,76,70,49,57,55,52,51].map((v,i)=>`<div class="${i===3?'abnormal':''}" style="height:${v}%"><span>${v}%</span></div>`).join('')}</div><div class="chart-labels">${[1,2,3,4,5,6,7,8].map(i=>`<span>第${i}集</span>`).join('')}</div><div class="notice"><strong>第4集异常流失：</strong>第3集建立的核心冲突在第4集没有及时推进，用户情绪期待未得到满足。</div></section></div>
<section class="panel next-project" style="margin-top:16px"><div class="panel-head"><h2>下一部项目建议</h2><span>基于本项目市场、内容与运营结果生成</span></div><div class="advice-grid"><div><small>目标市场与用户</small><strong>美国<br>女性 25–34岁</strong></div><div><small>题材建议</small><strong>家庭复仇<br>＋ 情感关系</strong></div><div><small>内容建议</small><strong>15秒内建立冲突<br>前三集完成反转</strong></div><div><small>投放建议</small><strong>提高TikTok比例<br>降低YouTube冷启动</strong></div></div></section>`,

ai: () => `${title('ai','<button class="small-btn">导出完整决策报告</button><button class="small-btn blue" id="new-project">基于建议创建下一部 →</button>')}
${flow(6)}<section class="panel next-project"><div class="panel-head"><h2>AI全球发行决策简报</h2><span>基于 6 个环节 · 33 项关键信号</span></div><h2 style="font-size:24px;margin:5px 0 10px">第一部剧的数据，正在指导第二部剧。</h2><p style="font-size:11px;color:#aabbd5;line-height:1.8;max-width:760px">《亿万总裁的秘密新娘》验证了美国女性向市场的商业潜力，同时暴露出传统霸总赛道竞争拥挤、AI标识缺失、第4集冲突断档和YouTube冷启动效率偏低等问题。</p><div class="advice-grid" style="margin-top:22px"><div><small>继续做什么</small><strong>继续美国市场<br>锁定女性25–34岁</strong></div><div><small>内容怎么变</small><strong>减少传统霸总套路<br>增加家庭复仇元素</strong></div><div><small>结构怎么调</small><strong>提前情绪高潮<br>前三集完成身份反转</strong></div><div><small>预算怎么投</small><strong>提高TikTok预算<br>降低YouTube冷启动</strong></div></div></section>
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
function hitCase(name,marketName,platform,genre,score,cover){return `<article class="hit-case" data-page-jump="hit-lab" role="button" tabindex="0"><img src="assets/covers/${cover}" alt="《${name}》案例封面"><div><span>${marketName} · ${platform}</span><h3>《${name}》</h3><p>${genre}</p><small>爆款指数 <b>${score}</b></small></div><i>→</i></article>`}
function radarPoint(value,index,total=6,radius=88,center=110){const angle=(-Math.PI/2)+(Math.PI*2*index/total);const r=radius*value/100;return `${center+Math.cos(angle)*r},${center+Math.sin(angle)*r}`}
function radarPolygon(value,radius=88){return Array.from({length:6},(_,i)=>radarPoint(value,i,6,radius)).join(' ')}
function hitRadar(){const dimensions=[['前三集吸引力',96],['冲突强度',93],['人物爽点',88],['情绪价值',92],['反转设计',90],['商业传播能力',89]];const points=dimensions.map((d,i)=>radarPoint(d[1],i)).join(' ');const axes=dimensions.map((_,i)=>`<line x1="110" y1="110" x2="${radarPoint(100,i)}"/>`).join('');return `<div class="hit-radar-layout"><svg class="value-radar" viewBox="0 0 220 220" role="img" aria-label="爆款基因六维雷达图"><g class="radar-grid"><polygon points="${radarPolygon(100)}"/><polygon points="${radarPolygon(75)}"/><polygon points="${radarPolygon(50)}"/>${axes}</g><polygon class="radar-data" points="${points}"/>${dimensions.map((d,i)=>{const [cx,cy]=radarPoint(d[1],i).split(',');return `<circle cx="${cx}" cy="${cy}" r="3.5"><title>${d[0]} ${d[1]}</title></circle>`}).join('')}</svg><div class="hit-radar-legend">${dimensions.map(d=>`<span>${d[0]}<b>${d[1]}</b></span>`).join('')}</div></div>`}
function channelMatch(name,score,role,desc,color){return `<article class="channel-match" style="--channel:${color}"><div><small>${role}</small><h3>${name}</h3><p>${desc}</p></div><strong>${score}<span>%</span></strong><i><i style="--width:${score}%"></i></i></article>`}
function valuationRadar(){const dataPoints=valuationModel.dimensions.map((d,i)=>radarPoint(d.score,i)).join(' ');const axes=valuationModel.dimensions.map((_,i)=>`<line x1="110" y1="110" x2="${radarPoint(100,i)}" />`).join('');const dots=valuationModel.dimensions.map((d,i)=>{const [cx,cy]=radarPoint(d.score,i).split(',');return `<circle cx="${cx}" cy="${cy}" r="3.5"><title>${d.name} ${d.score}分</title></circle>`}).join('');return `<div class="radar-wrap"><svg class="value-radar" viewBox="0 0 220 220" role="img" aria-label="六维价值分析雷达图"><g class="radar-grid"><polygon points="${radarPolygon(100)}"/><polygon points="${radarPolygon(75)}"/><polygon points="${radarPolygon(50)}"/><polygon points="${radarPolygon(25)}"/>${axes}</g><polygon class="radar-data" points="${dataPoints}"/>${dots}</svg><div class="radar-total"><small>加权综合</small><strong>${valuationModel.score}</strong></div></div>`}
function dimensionRow(d,index){return `<div class="dimension-row" style="--delay:${index*70}ms"><span class="dimension-index">0${index+1}</span><div><div class="dimension-name"><strong>${d.name}</strong><small>权重 ${d.weight}%</small><b>${d.score}</b></div><i class="dimension-bar"><i style="--width:${d.score}%"></i></i><p>${d.analysis}</p></div></div>`}
function platformCard(platform,index){return `<div class="platform-value-card" style="--platform:${platform.color};--delay:${index*90}ms"><div><small>${platform.role}</small><h3>${platform.name}</h3></div><div class="platform-score"><strong>${platform.score}</strong><span>%<small>匹配度</small></span></div><i><i style="--width:${platform.score}%"></i></i></div>`}
function reportToolbar(){return `<div class="report-toolbar"><div><button class="small-btn" data-page-jump="valuation">← 返回评估中心</button><span>报告预览 · 可通过打印另存为PDF</span></div><button class="small-btn blue" id="print-value-report">打印 / 另存为PDF</button></div>`}

function render(id='dashboard'){
  const page = pages[id] ? id : 'dashboard';
  screen.innerHTML = pages[page]();
  crumb.textContent = pageMeta[page][0];
  const navPage = page==='hit-lab' ? 'market' : page==='valuation-report' ? 'valuation' : ['investment','growth'].includes(page) ? 'distribution' : page==='ai' ? 'valuation' : page;
  nav.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.page===navPage));
  location.hash = `app/${page}`;
  document.querySelector('.sidebar').classList.remove('open');
  bindActions();
  window.scrollTo(0,0);
}
function enterApp(page='dashboard') { landing.hidden=true; app.hidden=false; render(page); }
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200)}
function bindActions(){
  screen.querySelectorAll('[data-page-jump]').forEach(b=>{b.onclick=()=>render(b.dataset.pageJump);if(b.getAttribute('role')==='button')b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}}});
  const countrySelect=document.querySelector('#target-country');
  if(countrySelect){
    const refreshSelection=()=>{screen.querySelectorAll('.market-card[data-country]').forEach(card=>card.classList.toggle('selected-market',card.dataset.country===countrySelect.value));const run=document.querySelector('#market-run');if(run&&!run.disabled)run.textContent=`生成${countrySelect.value}专项评估`};
    countrySelect.onchange=refreshSelection;
    refreshSelection();
    ['market-run','market-analyze'].forEach(id=>{const b=document.querySelector(`#${id}`);if(b)b.onclick=()=>runMarketAssessment(b,countrySelect.value)});
    screen.querySelectorAll('.market-card[data-country]').forEach(card=>{card.onclick=()=>{countrySelect.value=card.dataset.country;refreshSelection();runMarketAssessment(document.querySelector('#market-run'),card.dataset.country)};card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click()}}});
  }
  ['scan-run','scan-start'].forEach(id=>{const b=document.querySelector(`#${id}`);if(b)b.onclick=()=>runScan(b)});
  screen.querySelectorAll('[data-section-target]').forEach(b=>b.onclick=()=>{const target=document.querySelector(`#${b.dataset.sectionTarget}`);screen.querySelectorAll('.center-tabs [data-section-target]').forEach(tab=>tab.classList.toggle('active',tab.dataset.sectionTarget===b.dataset.sectionTarget));if(target)target.scrollIntoView({behavior:'smooth',block:'start'})});
  const topic=document.querySelector('#generate-topic');if(topic)topic.onclick=()=>showToast('AI选题建议已生成：家庭复仇 × 隐藏身份 × 女性成长');
  ['generate-value-report','generate-value-report-bottom'].forEach(id=>{const b=document.querySelector(`#${id}`);if(b)b.onclick=()=>generateValueReport(b)});
  const printReport=document.querySelector('#print-value-report');if(printReport)printReport.onclick=()=>window.print();
  const create=document.querySelector('#create-next')||document.querySelector('#new-project'); if(create)create.onclick=()=>showToast('已基于上一部数据创建新项目草案');
}
function generateValueReport(button){
  if(!button)return;button.disabled=true;button.textContent='AI正在汇总六维评估…';
  setTimeout(()=>{showToast('价值评估报告已生成');render('valuation-report')},720)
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
