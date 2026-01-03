import React, { useState, useEffect, useMemo } from 'react';

const DEFAULT_BIRTH_DATE = '2025-10-18';

const getScheduleTemplate = (months) => {
  if (months < 3) return { wakeWindow: '60-90分钟', napCount: '4-5次', templates: [
    { offset: 0, duration: 70, phase: '起床清醒', activity: '喂奶＋换尿布＋轻互动', activities: ['🎴 看黑白卡', '💬 说话互动'], outdoor: '窗边见光', tips: '醒着就亮', type: 'awake', icon: '🌅', hasFeed: true },
    { offset: 70, duration: 60, phase: '小睡1', activity: '暗下来＋白噪音', activities: null, outdoor: null, tips: '醒窗60-75分钟', type: 'sleep', icon: '😴' },
    { offset: 130, duration: 70, phase: '清醒1', activity: '喂奶＋玩', activities: ['🎴 追视练习', '🤱 俯趴1-2分钟'], outdoor: null, tips: '竖抱拍嗝', type: 'awake', icon: '🍼', hasFeed: true },
    { offset: 200, duration: 60, phase: '小睡2', activity: '同上', activities: null, outdoor: null, tips: '短觉也正常', type: 'sleep', icon: '💤' },
    { offset: 260, duration: 70, phase: '清醒2', activity: '喂奶＋玩', activities: ['🏒 练习抬头', '🎵 听音乐'], outdoor: '户外10-20分钟', tips: '最佳出门时段', type: 'awake', badge: '最佳出门', icon: '🌳', hasFeed: true },
    { offset: 330, duration: 90, phase: '小睡3', activity: '争取长觉', activities: null, outdoor: null, tips: '白天主觉', type: 'sleep', badge: '主觉', icon: '🌙' },
    { offset: 420, duration: 75, phase: '清醒3', activity: '喂奶＋玩', activities: ['✋ 抓握练习'], outdoor: '户外10-20分钟', tips: '别过度刺激', type: 'awake', badge: '次优出门', icon: '🎈', hasFeed: true },
    { offset: 495, duration: 45, phase: '小睡4', activity: '小睡', activities: null, outdoor: null, tips: '不困过头', type: 'sleep', icon: '😪' },
    { offset: 540, duration: 75, phase: '清醒4', activity: '喂奶＋轻互动', activities: ['🛁 洗澡/抚触'], outdoor: null, tips: '为傍晚做准备', type: 'awake', icon: '🧸', hasFeed: true },
    { offset: 615, duration: 30, phase: '小睡5', activity: '猫觉', activities: null, outdoor: null, tips: '防黄昏闹', type: 'sleep', badge: '猫觉', icon: '🐱' },
    { offset: 645, duration: 45, phase: '清醒5', activity: '加餐＋安抚', activities: null, outdoor: '慢走5-15分钟', tips: '这顿很关键', type: 'awake', badge: '降躁', icon: '🌆', hasFeed: true },
    { offset: 705, duration: 25, phase: '睡前', activity: '睡前主餐', activities: null, outdoor: null, tips: '喂扎实', type: 'bedtime', icon: '🍼', hasFeed: true },
    { offset: 730, duration: 15, phase: '睡前缓冲', activity: '竖抱＋拍嗝', activities: null, outdoor: null, tips: '必做！', type: 'bedtime', icon: '🤱' },
    { offset: 750, duration: 0, phase: '夜间入睡', activity: '入睡', activities: null, outdoor: null, tips: '房间暗、白噪音', type: 'night', icon: '🌟' }
  ]};
  if (months < 6) return { wakeWindow: '1.5-2.5小时', napCount: '3-4次', templates: [
    { offset: 0, duration: 90, phase: '起床', activity: '喂奶＋互动', activities: ['🔄 翻身练习'], outdoor: '见光10分钟', tips: '早起固定', type: 'awake', icon: '🌅', hasFeed: true },
    { offset: 90, duration: 90, phase: '上午觉', activity: '小睡', activities: null, outdoor: null, tips: '60-90分钟', type: 'sleep', icon: '😴' },
    { offset: 180, duration: 120, phase: '清醒1', activity: '喂奶＋玩', activities: ['🎯 抓取玩具'], outdoor: '户外20-30分钟', tips: '规律喂养', type: 'awake', badge: '出门', icon: '🌳', hasFeed: true },
    { offset: 300, duration: 120, phase: '午觉', activity: '主觉', activities: null, outdoor: null, tips: '争取2小时', type: 'sleep', badge: '主觉', icon: '🌙' },
    { offset: 420, duration: 120, phase: '清醒2', activity: '喂奶＋玩', activities: ['🎤 发声游戏'], outdoor: '户外15分钟', tips: '引入规律', type: 'awake', icon: '🎈', hasFeed: true },
    { offset: 540, duration: 45, phase: '傍晚觉', activity: '小睡', activities: null, outdoor: null, tips: '不要太晚', type: 'sleep', icon: '😪' },
    { offset: 585, duration: 90, phase: '清醒3', activity: '喂奶＋轻互动', activities: ['🛁 洗澡'], outdoor: null, tips: '降低强度', type: 'awake', icon: '🧸', hasFeed: true },
    { offset: 675, duration: 30, phase: '睡前', activity: '睡前喂奶', activities: null, outdoor: null, tips: '睡前仪式', type: 'bedtime', icon: '🍼', hasFeed: true },
    { offset: 705, duration: 0, phase: '入睡', activity: '入睡', activities: null, outdoor: null, tips: '可能睡整觉', type: 'night', icon: '🌟' }
  ]};
  if (months < 12) return { wakeWindow: '2.5-3.5小时', napCount: '2次', templates: [
    { offset: 0, duration: 150, phase: '起床', activity: '奶＋早餐＋玩', activities: ['🚶 扶站练习'], outdoor: '见光', tips: '自主进食', type: 'awake', icon: '🌅', hasFeed: true },
    { offset: 150, duration: 90, phase: '上午觉', activity: '小睡', activities: null, outdoor: null, tips: '1-1.5小时', type: 'sleep', icon: '😴' },
    { offset: 240, duration: 180, phase: '清醒1', activity: '奶＋午餐＋玩', activities: ['🐛 爬行探索'], outdoor: '户外40分钟', tips: '大运动关键期', type: 'awake', badge: '出门', icon: '🌳', hasFeed: true },
    { offset: 420, duration: 120, phase: '午觉', activity: '主觉', activities: null, outdoor: null, tips: '1.5-2小时', type: 'sleep', badge: '主觉', icon: '🌙' },
    { offset: 540, duration: 180, phase: '清醒2', activity: '奶＋点心＋玩', activities: ['🎤 语言互动'], outdoor: '户外30分钟', tips: '多说话', type: 'awake', icon: '🎈', hasFeed: true },
    { offset: 720, duration: 60, phase: '睡前', activity: '晚餐＋睡前程序', activities: ['🛁 洗澡', '📖 故事'], outdoor: null, tips: '固定仪式', type: 'bedtime', icon: '🧸', hasFeed: true },
    { offset: 780, duration: 0, phase: '入睡', activity: '入睡', activities: null, outdoor: null, tips: '能睡整觉', type: 'night', icon: '🌟' }
  ]};
  return { wakeWindow: '4-6小时', napCount: '1次', templates: [
    { offset: 0, duration: 240, phase: '上午', activity: '早餐＋活动', activities: ['🏃 户外运动'], outdoor: '户外1-2小时', tips: '充分活动', type: 'awake', icon: '🌅', hasFeed: true },
    { offset: 240, duration: 60, phase: '午餐', activity: '午餐', activities: null, outdoor: null, tips: '规律进餐', type: 'awake', icon: '🍽️', hasFeed: true },
    { offset: 300, duration: 120, phase: '午觉', activity: '午睡', activities: null, outdoor: null, tips: '1.5-2.5小时', type: 'sleep', badge: '午觉', icon: '🌙' },
    { offset: 420, duration: 240, phase: '下午', activity: '下午活动', activities: ['📖 阅读'], outdoor: '户外1小时', tips: '户外活动', type: 'awake', icon: '🎈', hasFeed: true },
    { offset: 660, duration: 60, phase: '晚餐', activity: '晚餐', activities: null, outdoor: null, tips: '家庭共餐', type: 'awake', icon: '🍽️', hasFeed: true },
    { offset: 720, duration: 60, phase: '睡前', activity: '睡前程序', activities: ['🛁 洗澡', '📖 故事'], outdoor: null, tips: '固定程序', type: 'bedtime', icon: '🧸' },
    { offset: 780, duration: 0, phase: '入睡', activity: '入睡', activities: null, outdoor: null, tips: '19:30-20:30', type: 'night', icon: '🌟' }
  ]};
};

const getDevelopmentTips = (months) => {
  if (months < 3) return { title: '1-3个月', focus: ['练习追视', '加强颈部力量', '建立作息规律'], activities: [{ icon: '🎴', name: '黑白卡追视', desc: '缓慢移动训练眼球', important: true }, { icon: '🏒', name: '抬头练习', desc: '趴着鼓励抬头', important: true }], milestones: ['能追视', '趴着抬头', '社会性微笑'], feedingTips: '白天3-4小时一次，夜间1-2次' };
  if (months < 6) return { title: '3-6个月', focus: ['翻身练习', '手眼协调', '准备添加辅食'], activities: [{ icon: '🔄', name: '翻身练习', desc: '帮助体验侧翻', important: true }, { icon: '🎯', name: '抓取练习', desc: '悬挂玩具抓取', important: true }], milestones: ['能抬头90度', '开始翻身', '能主动抓取'], feedingTips: '6个月可开始添加辅食' };
  if (months < 12) return { title: '6-12个月', focus: ['爬行探索', '扶站练习', '语言萌芽'], activities: [{ icon: '🐛', name: '爬行游戏', desc: '创造爬行机会', important: true }, { icon: '🚶', name: '扶站练习', desc: '扶着家具站立', important: true }], milestones: ['爬行熟练', '扶站稳定', '会叫爸妈'], feedingTips: '每天3次辅食+2-3次奶' };
  return { title: '1岁以上', focus: ['独立行走', '语言发展', '自主进食'], activities: [{ icon: '🚶', name: '学步练习', desc: '安全行走环境', important: true }, { icon: '📖', name: '绘本阅读', desc: '每天固定阅读', important: true }], milestones: ['独立行走', '能说词语', '自己吃饭'], feedingTips: '以固体食物为主' };
};

const getNightTips = (months) => months < 6 ? [{ title: '先低干预', content: '手压胸口＋白噪音＋轻拍30-60秒' }, { title: '真饿再喂', content: '灯暗、少说话；喂后竖抱再放下' }, { title: '哼唧像气', content: '先竖抱拍嗝，再决定是否喂' }] : [{ title: '等待观察', content: '大部分夜醒会自己睡回去' }, { title: '保持安静', content: '不开灯、不说话、不互动' }];

const calculateAge = (birthDateStr) => {
  const today = new Date(), birth = new Date(birthDateStr);
  let months = (today.getFullYear() - birth.getFullYear()) * 12 + today.getMonth() - birth.getMonth();
  const dayDiff = today.getDate() - birth.getDate();
  if (dayDiff < 0) months--;
  const days = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
  if (months < 1) return { text: `${Math.floor(days/7)}周${days%7}天`, months: 0, days };
  if (months < 24) return { text: `${months}个月`, months, days };
  return { text: `${Math.floor(months/12)}岁${months%12}个月`, months, days };
};

const formatTime = (m) => `${Math.floor(m/60%24).toString().padStart(2,'0')}:${(m%60).toString().padStart(2,'0')}`;
const parseTime = (t) => { const [h,m] = t.split(':').map(Number); return h*60+m; };
const formatDate = (d) => `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2,'0')}-${d.getDate().toString().padStart(2,'0')}`;
const getTodayStr = () => formatDate(new Date());

export default function BabyScheduleApp() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('schedule');
  const [completedItems, setCompletedItems] = useState({});
  const [wakeUpTime, setWakeUpTime] = useState('07:00');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [tempWakeTime, setTempWakeTime] = useState('07:00');
  const [birthDate, setBirthDate] = useState(DEFAULT_BIRTH_DATE);
  const [showBirthDatePicker, setShowBirthDatePicker] = useState(false);
  const [tempBirthDate, setTempBirthDate] = useState(DEFAULT_BIRTH_DATE);
  const [showSummary, setShowSummary] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [dailyStats, setDailyStats] = useState({ feedCount: 0, feedTimes: [], sleepMinutes: 0, cryCount: 0, diaperCount: 0, outdoorMinutes: 0, notes: '' });
  const [history, setHistory] = useState({});

  const babyAge = calculateAge(birthDate);
  const developmentTips = getDevelopmentTips(babyAge.months);
  const scheduleTemplate = getScheduleTemplate(babyAge.months);
  const nightTips = getNightTips(babyAge.months);

  useEffect(() => { const t = setInterval(() => setCurrentTime(new Date()), 60000); return () => clearInterval(t); }, []);

  const scheduleData = useMemo(() => {
    const wake = parseTime(wakeUpTime);
    return scheduleTemplate.templates.map(item => ({ ...item, time: formatTime(item.offset + wake), endTime: item.duration > 0 ? formatTime(item.offset + wake + item.duration) : null }));
  }, [wakeUpTime, scheduleTemplate]);

  const expectedSleepMinutes = useMemo(() => scheduleTemplate.templates.filter(i => i.type === 'sleep').reduce((s, i) => s + i.duration, 0), [scheduleTemplate]);
  const expectedFeedCount = useMemo(() => scheduleTemplate.templates.filter(i => i.hasFeed).length, [scheduleTemplate]);

  const currentIndex = useMemo(() => {
    const now = currentTime.getHours() * 60 + currentTime.getMinutes();
    for (let i = scheduleData.length - 1; i >= 0; i--) if (now >= parseTime(scheduleData[i].time)) return i;
    return 0;
  }, [currentTime, scheduleData]);

  const sortedScheduleData = useMemo(() => {
    const current = scheduleData[currentIndex];
    const before = scheduleData.slice(0, currentIndex);
    const after = scheduleData.slice(currentIndex + 1);
    return [{ ...current, originalIndex: currentIndex, isCurrent: true }, ...after.map((item, i) => ({ ...item, originalIndex: currentIndex + 1 + i })), ...before.map((item, i) => ({ ...item, originalIndex: i, isPast: true }))];
  }, [scheduleData, currentIndex]);

  const toggleComplete = (idx) => {
    const item = scheduleTemplate.templates[idx]; if (!item) return;
    const was = completedItems[idx];
    setCompletedItems(p => ({ ...p, [idx]: !p[idx] }));
    if (!was) {
      if (item.type === 'sleep') setDailyStats(p => ({ ...p, sleepMinutes: p.sleepMinutes + item.duration }));
      if (item.hasFeed) setDailyStats(p => ({ ...p, feedCount: p.feedCount + 1, feedTimes: [...p.feedTimes, formatTime(currentTime.getHours()*60+currentTime.getMinutes())] }));
    } else {
      if (item.type === 'sleep') setDailyStats(p => ({ ...p, sleepMinutes: Math.max(0, p.sleepMinutes - item.duration) }));
      if (item.hasFeed) setDailyStats(p => ({ ...p, feedCount: Math.max(0, p.feedCount - 1), feedTimes: p.feedTimes.slice(0, -1) }));
    }
  };

  const handleQuickLog = (type) => {
    const now = formatTime(currentTime.getHours()*60+currentTime.getMinutes());
    if (type === 'feed') setDailyStats(p => ({ ...p, feedCount: p.feedCount + 1, feedTimes: [...p.feedTimes, now] }));
    else if (type === 'cry') setDailyStats(p => ({ ...p, cryCount: p.cryCount + 1 }));
    else if (type === 'diaper') setDailyStats(p => ({ ...p, diaperCount: p.diaperCount + 1 }));
    else if (type === 'outdoor') setDailyStats(p => ({ ...p, outdoorMinutes: p.outdoorMinutes + 15 }));
  };

  const doReset = () => { setDailyStats({ feedCount: 0, feedTimes: [], sleepMinutes: 0, cryCount: 0, diaperCount: 0, outdoorMinutes: 0, notes: '' }); setCompletedItems({}); setShowResetConfirm(false); };

  const generateSummary = () => {
    const sh = Math.floor(dailyStats.sleepMinutes / 60), sm = dailyStats.sleepMinutes % 60;
    const cc = Object.values(completedItems).filter(Boolean).length;
    const cr = scheduleData.length > 0 ? Math.round((cc / scheduleData.length) * 100) : 0;
    let evals = [];
    if (dailyStats.feedCount >= expectedFeedCount) evals.push('✅ 喂养达标'); else evals.push('⚠️ 喂养偏少');
    if (dailyStats.sleepMinutes >= expectedSleepMinutes * 0.8) evals.push('✅ 睡眠充足'); else evals.push('⚠️ 睡眠不足');
    if (dailyStats.outdoorMinutes >= 30) evals.push('✅ 户外充足'); else evals.push('⚠️ 增加户外');
    return { date: getTodayStr(), babyAge: babyAge.text, wakeUpTime, stats: { feedCount: dailyStats.feedCount, expectedFeed: expectedFeedCount, sleepTime: `${sh}时${sm}分`, cryCount: dailyStats.cryCount, outdoorMinutes: dailyStats.outdoorMinutes }, completionRate: cr, evaluation: evals };
  };

  const getTypeColor = (type) => {
    if (type === 'sleep') return { bg: 'linear-gradient(135deg, #E8D5F2, #F5E6FA)', border: '#C9A8E0', text: '#7B4FA0' };
    if (type === 'awake') return { bg: 'linear-gradient(135deg, #FFF3E0, #FFFBF5)', border: '#FFB74D', text: '#E65100' };
    if (type === 'bedtime') return { bg: 'linear-gradient(135deg, #E3F2FD, #F5FAFF)', border: '#64B5F6', text: '#1565C0' };
    if (type === 'night') return { bg: 'linear-gradient(135deg, #1A237E, #283593)', border: '#3949AB', text: '#FFF' };
    return { bg: '#FFF', border: '#DDD', text: '#333' };
  };

  const displayTime = (d) => d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  const completedCount = Object.values(completedItems).filter(Boolean).length;
  const progressPercent = scheduleData.length > 0 ? Math.round((completedCount / scheduleData.length) * 100) : 0;
  const summary = generateSummary();

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #FFF9E6, #FFF0F5, #F0F8FF)', fontFamily: 'system-ui, sans-serif', paddingBottom: 100 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #FFB6C1, #FFC0CB, #FFD1DC)', padding: '20px 20px 28px', borderRadius: '0 0 32px 32px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 36 }}>👶</span>
            <div><h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: '#8B4560' }}>澄宝作息表</h1><p style={{ margin: '2px 0 0', fontSize: 13, color: '#A0606D' }}>{developmentTips.title} · 纯母乳喂养</p></div>
          </div>
          <div onClick={() => { setTempBirthDate(birthDate); setShowBirthDatePicker(true); }} style={{ background: 'rgba(255,255,255,0.9)', borderRadius: 16, padding: '10px 14px', textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontSize: 11, color: '#999' }}>宝宝月龄 ✏️</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#E91E63' }}>{babyAge.text}</div>
            <div style={{ fontSize: 10, color: '#999' }}>出生 {babyAge.days} 天</div>
          </div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 16, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div><div style={{ fontSize: 12, color: '#999' }}>当前时间</div><div style={{ fontSize: 22, fontWeight: 600, color: '#333' }}>{displayTime(currentTime)}</div></div>
          <div style={{ height: 40, width: 1, background: 'rgba(0,0,0,0.1)' }} />
          <div onClick={() => { setTempWakeTime(wakeUpTime); setShowTimePicker(true); }} style={{ cursor: 'pointer', textAlign: 'center' }}><div style={{ fontSize: 12, color: '#999' }}>今日起床 ✏️</div><div style={{ fontSize: 18, fontWeight: 600, color: '#4CAF50' }}>{wakeUpTime}</div></div>
          <div style={{ height: 40, width: 1, background: 'rgba(0,0,0,0.1)' }} />
          <div style={{ textAlign: 'right' }}><div style={{ fontSize: 12, color: '#999' }}>当前阶段</div><div style={{ fontSize: 15, fontWeight: 600, color: '#333' }}>{scheduleData[currentIndex]?.icon} {scheduleData[currentIndex]?.phase}</div></div>
        </div>
        <div style={{ marginTop: 12 }}><div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span style={{ fontSize: 11, color: '#8B4560' }}>今日进度</span><span style={{ fontSize: 11, color: '#8B4560' }}>{completedCount}/{scheduleData.length} ({progressPercent}%)</span></div><div style={{ height: 6, background: 'rgba(255,255,255,0.5)', borderRadius: 3, overflow: 'hidden' }}><div style={{ height: '100%', width: `${progressPercent}%`, background: 'linear-gradient(90deg, #4CAF50, #81C784)', borderRadius: 3 }} /></div></div>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'flex', gap: 8, padding: '12px 16px', overflowX: 'auto' }}>
        {[{ type: 'feed', icon: '🍼', label: '喂奶', color: '#FF9800' }, { type: 'diaper', icon: '🧷', label: '换尿布', color: '#2196F3' }, { type: 'cry', icon: '😢', label: '哭闹', color: '#F44336' }, { type: 'outdoor', icon: '🌳', label: '+15分户外', color: '#4CAF50' }, { type: 'summary', icon: '📊', label: '今日总结', color: '#9C27B0' }].map(item => (
          <button key={item.type} onClick={() => item.type === 'summary' ? setShowSummary(true) : handleQuickLog(item.type)} style={{ padding: '10px 14px', border: `2px solid ${item.color}`, borderRadius: 20, background: '#FFF', color: item.color, fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap', flexShrink: 0 }}><span>{item.icon}</span>{item.label}</button>
        ))}
      </div>

      {/* Modals */}
      {showTimePicker && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#FFF', borderRadius: 24, padding: 24, width: '85%', maxWidth: 320 }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 18, textAlign: 'center' }}>⏰ 设置起床时间</h3>
            <p style={{ margin: '0 0 20px', fontSize: 13, color: '#999', textAlign: 'center' }}>全天作息自动对齐</p>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}><input type="time" value={tempWakeTime} onChange={(e) => setTempWakeTime(e.target.value)} style={{ fontSize: 32, fontWeight: 600, border: '2px solid #E0E0E0', borderRadius: 12, padding: '12px 20px' }} /></div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 20 }}>{['06:00', '06:30', '07:00', '07:30', '08:00'].map(t => (<button key={t} onClick={() => setTempWakeTime(t)} style={{ padding: '8px 16px', border: tempWakeTime === t ? '2px solid #FF6B6B' : '2px solid #E0E0E0', borderRadius: 20, background: tempWakeTime === t ? '#FFF0F0' : '#FFF', color: tempWakeTime === t ? '#FF6B6B' : '#666', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>{t}</button>))}</div>
            <div style={{ display: 'flex', gap: 12 }}><button onClick={() => setShowTimePicker(false)} style={{ flex: 1, padding: 14, border: '2px solid #E0E0E0', borderRadius: 12, background: '#FFF', color: '#666', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>取消</button><button onClick={() => { setWakeUpTime(tempWakeTime); setShowTimePicker(false); }} style={{ flex: 1, padding: 14, border: 'none', borderRadius: 12, background: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)', color: '#FFF', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>确认</button></div>
          </div>
        </div>
      )}

      {showBirthDatePicker && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#FFF', borderRadius: 24, padding: 24, width: '85%', maxWidth: 320 }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 18, textAlign: 'center' }}>🎂 修改出生日期</h3>
            <p style={{ margin: '0 0 20px', fontSize: 13, color: '#999', textAlign: 'center' }}>作息表根据月龄自动调整</p>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}><input type="date" value={tempBirthDate} onChange={(e) => setTempBirthDate(e.target.value)} max={formatDate(new Date())} style={{ fontSize: 18, fontWeight: 600, border: '2px solid #E0E0E0', borderRadius: 12, padding: '12px 20px', width: '100%' }} /></div>
            <div style={{ background: '#F5F5F5', borderRadius: 12, padding: 12, marginBottom: 20, textAlign: 'center' }}><div style={{ fontSize: 12, color: '#999' }}>预览月龄</div><div style={{ fontSize: 20, fontWeight: 700, color: '#E91E63' }}>{calculateAge(tempBirthDate).text}</div></div>
            <div style={{ display: 'flex', gap: 12 }}><button onClick={() => setShowBirthDatePicker(false)} style={{ flex: 1, padding: 14, border: '2px solid #E0E0E0', borderRadius: 12, background: '#FFF', color: '#666', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>取消</button><button onClick={() => { setBirthDate(tempBirthDate); setShowBirthDatePicker(false); setCompletedItems({}); }} style={{ flex: 1, padding: 14, border: 'none', borderRadius: 12, background: 'linear-gradient(135deg, #E91E63, #F48FB1)', color: '#FFF', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>确认</button></div>
          </div>
        </div>
      )}

      {showResetConfirm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#FFF', borderRadius: 24, padding: 24, width: '85%', maxWidth: 320 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 18, textAlign: 'center' }}>🔄 确认重置</h3>
            <p style={{ margin: '0 0 24px', fontSize: 14, color: '#666', textAlign: 'center' }}>确定要重置今日所有数据吗？</p>
            <div style={{ display: 'flex', gap: 12 }}><button onClick={() => setShowResetConfirm(false)} style={{ flex: 1, padding: 14, border: '2px solid #E0E0E0', borderRadius: 12, background: '#FFF', color: '#666', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>取消</button><button onClick={doReset} style={{ flex: 1, padding: 14, border: 'none', borderRadius: 12, background: '#F44336', color: '#FFF', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>确认重置</button></div>
          </div>
        </div>
      )}

      {showSummary && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: '#FFF', borderRadius: 24, padding: 24, width: '100%', maxWidth: 360, maxHeight: '80vh', overflow: 'auto' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 20, textAlign: 'center' }}>📊 今日总结</h3>
            <div style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: 16, padding: 16, color: '#FFF', marginBottom: 16 }}><div style={{ fontSize: 14, opacity: 0.9 }}>{summary.date}</div><div style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>{summary.babyAge} · 起床 {summary.wakeUpTime}</div></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div style={{ background: '#FFF3E0', borderRadius: 12, padding: 12, textAlign: 'center' }}><div style={{ fontSize: 24, fontWeight: 700, color: '#FF9800' }}>{summary.stats.feedCount}</div><div style={{ fontSize: 11, color: '#999' }}>喂奶(目标{summary.stats.expectedFeed})</div></div>
              <div style={{ background: '#F3E5F5', borderRadius: 12, padding: 12, textAlign: 'center' }}><div style={{ fontSize: 24, fontWeight: 700, color: '#9C27B0' }}>{summary.stats.sleepTime}</div><div style={{ fontSize: 11, color: '#999' }}>睡眠</div></div>
              <div style={{ background: '#FFEBEE', borderRadius: 12, padding: 12, textAlign: 'center' }}><div style={{ fontSize: 24, fontWeight: 700, color: '#F44336' }}>{summary.stats.cryCount}</div><div style={{ fontSize: 11, color: '#999' }}>哭闹</div></div>
              <div style={{ background: '#E8F5E9', borderRadius: 12, padding: 12, textAlign: 'center' }}><div style={{ fontSize: 24, fontWeight: 700, color: '#4CAF50' }}>{summary.stats.outdoorMinutes}分</div><div style={{ fontSize: 11, color: '#999' }}>户外</div></div>
            </div>
            <div style={{ background: '#F5F5F5', borderRadius: 12, padding: 12, marginBottom: 16 }}><div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>📈 完成度 {summary.completionRate}%</div><div style={{ height: 8, background: '#E0E0E0', borderRadius: 4, overflow: 'hidden' }}><div style={{ height: '100%', width: `${summary.completionRate}%`, background: summary.completionRate >= 80 ? '#4CAF50' : '#FF9800', borderRadius: 4 }} /></div></div>
            <div style={{ background: '#E3F2FD', borderRadius: 12, padding: 12, marginBottom: 16 }}><div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>💡 评价</div>{summary.evaluation.map((e, i) => <div key={i} style={{ fontSize: 13, marginBottom: 4 }}>{e}</div>)}</div>
            <div style={{ display: 'flex', gap: 12 }}><button onClick={() => setShowSummary(false)} style={{ flex: 1, padding: 14, border: '2px solid #E0E0E0', borderRadius: 12, background: '#FFF', color: '#666', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>关闭</button><button onClick={() => { setHistory(p => ({ ...p, [getTodayStr()]: { stats: { ...dailyStats }, wakeUpTime, babyAge: babyAge.text } })); setShowSummary(false); }} style={{ flex: 1, padding: 14, border: 'none', borderRadius: 12, background: 'linear-gradient(135deg, #4CAF50, #81C784)', color: '#FFF', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>保存</button></div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, padding: '8px 16px', overflowX: 'auto' }}>
        {[{ id: 'schedule', label: '作息', icon: '📅' }, { id: 'stats', label: '统计', icon: '📊' }, { id: 'plan', label: '计划', icon: '🎯' }, { id: 'night', label: '夜间', icon: '🌙' }, { id: 'history', label: '历史', icon: '📜' }].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ padding: '10px 14px', border: 'none', borderRadius: 12, background: activeTab === tab.id ? 'linear-gradient(135deg, #FF9A9E, #FECFEF)' : 'rgba(255,255,255,0.8)', color: activeTab === tab.id ? '#FFF' : '#666', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap', flexShrink: 0 }}><span>{tab.icon}</span>{tab.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: '0 16px' }}>
        {activeTab === 'schedule' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ background: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)', borderRadius: 16, padding: 14, border: '2px solid #81C784' }}><div style={{ fontSize: 13, fontWeight: 600, color: '#2E7D32' }}>{developmentTips.title} 作息模式</div><div style={{ fontSize: 11, color: '#4CAF50', marginTop: 2 }}>醒窗: {scheduleTemplate.wakeWindow} · 小睡: {scheduleTemplate.napCount}</div></div>
            {sortedScheduleData.map((item) => {
              const colors = getTypeColor(item.type), isCurrent = item.isCurrent, isPast = item.isPast, isCompleted = completedItems[item.originalIndex];
              return (
                <div key={item.originalIndex} onClick={() => toggleComplete(item.originalIndex)} style={{ background: colors.bg, border: `2px solid ${isCurrent ? '#FF6B6B' : colors.border}`, borderRadius: 20, padding: 16, position: 'relative', cursor: 'pointer', opacity: isCompleted ? 0.5 : isPast ? 0.6 : 1, transform: isCurrent ? 'scale(1.02)' : 'scale(1)', boxShadow: isCurrent ? '0 8px 25px rgba(255,107,107,0.3)' : '0 2px 10px rgba(0,0,0,0.05)' }}>
                  {isCurrent && <div style={{ position: 'absolute', top: -10, right: 16, background: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)', color: '#FFF', fontSize: 11, fontWeight: 600, padding: '4px 12px', borderRadius: 20 }}>⏰ 进行中</div>}
                  {isPast && !isCurrent && <div style={{ position: 'absolute', top: -10, right: 16, background: '#9E9E9E', color: '#FFF', fontSize: 11, fontWeight: 600, padding: '4px 12px', borderRadius: 20 }}>已过</div>}
                  {item.badge && !isPast && <div style={{ position: 'absolute', top: -10, left: 16, background: item.type === 'awake' ? '#4CAF50' : '#9C27B0', color: '#FFF', fontSize: 11, fontWeight: 600, padding: '4px 12px', borderRadius: 20 }}>⭐ {item.badge}</div>}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0 }}>{item.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}><span style={{ fontSize: 14, fontWeight: 700, color: item.type === 'night' ? '#FFF' : colors.text }}>{item.time}{item.endTime ? ` – ${item.endTime}` : ''}</span><span style={{ background: 'rgba(255,255,255,0.6)', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, color: item.type === 'night' ? '#1A237E' : colors.text }}>{item.phase}</span>{item.hasFeed && <span style={{ background: '#FF9800', padding: '2px 8px', borderRadius: 10, fontSize: 10, fontWeight: 600, color: '#FFF' }}>🍼</span>}</div>
                      <p style={{ margin: '0 0 8px', fontSize: 13, color: item.type === 'night' ? 'rgba(255,255,255,0.9)' : '#555', lineHeight: 1.5 }}>{item.activity}</p>
                      {item.activities && <div style={{ background: 'rgba(103,58,183,0.1)', borderLeft: '3px solid #673AB7', padding: '8px 12px', borderRadius: '0 10px 10px 0', marginBottom: 8 }}><div style={{ fontSize: 11, color: '#673AB7', fontWeight: 600, marginBottom: 4 }}>🎯 推荐活动</div>{item.activities.map((a, i) => <div key={i} style={{ fontSize: 12, color: '#5E35B1', marginTop: 2 }}>{a}</div>)}</div>}
                      {item.outdoor && <div style={{ background: 'rgba(76,175,80,0.15)', borderLeft: '3px solid #4CAF50', padding: '8px 12px', borderRadius: '0 10px 10px 0', marginBottom: 8 }}><span style={{ fontSize: 12, color: '#2E7D32' }}>🌿 {item.outdoor}</span></div>}
                      <div style={{ background: 'rgba(255,193,7,0.15)', borderLeft: '3px solid #FFC107', padding: '8px 12px', borderRadius: '0 10px 10px 0' }}><span style={{ fontSize: 12, color: '#F57F17' }}>💡 {item.tips}</span></div>
                    </div>
                    <div style={{ width: 26, height: 26, borderRadius: '50%', border: `2px solid ${isCompleted ? '#4CAF50' : '#DDD'}`, background: isCompleted ? '#4CAF50' : '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{isCompleted && <span style={{ color: '#FFF', fontSize: 14 }}>✓</span>}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'stats' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ background: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)', borderRadius: 20, padding: 16, border: '2px solid #FFB74D' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}><span style={{ fontSize: 24 }}>🍼</span><span style={{ fontSize: 14, fontWeight: 600, color: '#E65100' }}>喂奶</span></div><div style={{ fontSize: 36, fontWeight: 700, color: '#FF9800' }}>{dailyStats.feedCount}<span style={{ fontSize: 14, color: '#999' }}> / {expectedFeedCount}</span></div></div>
              <div style={{ background: 'linear-gradient(135deg, #E8D5F2, #F5E6FA)', borderRadius: 20, padding: 16, border: '2px solid #CE93D8' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}><span style={{ fontSize: 24 }}>😴</span><span style={{ fontSize: 14, fontWeight: 600, color: '#7B1FA2' }}>睡眠</span></div><div style={{ fontSize: 36, fontWeight: 700, color: '#9C27B0' }}>{Math.floor(dailyStats.sleepMinutes/60)}<span style={{ fontSize: 16 }}>时</span>{dailyStats.sleepMinutes%60}<span style={{ fontSize: 16 }}>分</span></div></div>
              <div style={{ background: 'linear-gradient(135deg, #FFEBEE, #FFCDD2)', borderRadius: 20, padding: 16, border: '2px solid #EF9A9A' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}><span style={{ fontSize: 24 }}>😢</span><span style={{ fontSize: 14, fontWeight: 600, color: '#C62828' }}>哭闹</span></div><div style={{ fontSize: 36, fontWeight: 700, color: '#F44336' }}>{dailyStats.cryCount}</div></div>
              <div style={{ background: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)', borderRadius: 20, padding: 16, border: '2px solid #64B5F6' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}><span style={{ fontSize: 24 }}>🧷</span><span style={{ fontSize: 14, fontWeight: 600, color: '#1565C0' }}>换尿布</span></div><div style={{ fontSize: 36, fontWeight: 700, color: '#2196F3' }}>{dailyStats.diaperCount}</div></div>
            </div>
            <div style={{ background: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)', borderRadius: 20, padding: 20, border: '2px solid #81C784' }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ fontSize: 28 }}>🌳</span><div><div style={{ fontSize: 14, fontWeight: 600, color: '#2E7D32' }}>户外时间</div><div style={{ fontSize: 11, color: '#666' }}>建议30-60分钟</div></div></div><div style={{ fontSize: 32, fontWeight: 700, color: '#4CAF50' }}>{dailyStats.outdoorMinutes}<span style={{ fontSize: 14 }}>分钟</span></div></div><div style={{ height: 8, background: 'rgba(255,255,255,0.6)', borderRadius: 4, marginTop: 12, overflow: 'hidden' }}><div style={{ height: '100%', width: `${Math.min(100, dailyStats.outdoorMinutes/60*100)}%`, background: 'linear-gradient(90deg, #4CAF50, #81C784)', borderRadius: 4 }} /></div></div>
            <div style={{ background: '#FFF', borderRadius: 20, padding: 16, border: '2px solid #E0E0E0' }}><div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>📝 今日备注</div><textarea value={dailyStats.notes} onChange={(e) => setDailyStats(p => ({ ...p, notes: e.target.value }))} placeholder="记录特殊情况..." style={{ width: '100%', minHeight: 80, border: 'none', background: '#F5F5F5', borderRadius: 12, padding: 12, fontSize: 14, resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }} /></div>
            <button onClick={() => setShowResetConfirm(true)} style={{ padding: 14, border: '2px solid #EF5350', borderRadius: 12, background: '#FFF', color: '#EF5350', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>🔄 重置今日数据</button>
          </div>
        )}

        {activeTab === 'plan' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: 24, padding: 20, color: '#FFF' }}><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ fontSize: 28 }}>🎯</span><div><h3 style={{ margin: 0, fontSize: 18 }}>今日计划</h3><p style={{ margin: '4px 0 0', fontSize: 12, opacity: 0.9 }}>{babyAge.text} · {developmentTips.title}</p></div></div><div style={{ fontSize: 13, opacity: 0.9, marginTop: 8 }}>{developmentTips.feedingTips}</div></div>
            <div style={{ background: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)', borderRadius: 20, padding: 20, border: '2px solid #FFB74D' }}><h4 style={{ margin: '0 0 12px', fontSize: 15, color: '#E65100' }}>⭐ 发育重点</h4><div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{developmentTips.focus.map((f, i) => <div key={i} style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 10, padding: '10px 12px', fontSize: 13, color: '#795548', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ width: 20, height: 20, borderRadius: '50%', background: '#FF9800', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, flexShrink: 0 }}>{i + 1}</span>{f}</div>)}</div></div>
            <div style={{ background: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)', borderRadius: 20, padding: 20, border: '2px solid #81C784' }}><h4 style={{ margin: '0 0 12px', fontSize: 15, color: '#2E7D32' }}>🎮 推荐活动</h4><div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{developmentTips.activities.map((a, i) => <div key={i} style={{ background: 'rgba(255,255,255,0.9)', borderRadius: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 12, border: a.important ? '2px solid #4CAF50' : '1px solid #E0E0E0' }}><span style={{ fontSize: 28 }}>{a.icon}</span><div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600, color: '#333' }}>{a.name}{a.important && <span style={{ background: '#4CAF50', color: '#FFF', fontSize: 10, padding: '2px 6px', borderRadius: 8, marginLeft: 6 }}>重点</span>}</div><div style={{ fontSize: 12, color: '#666', marginTop: 2 }}>{a.desc}</div></div></div>)}</div></div>
            <div style={{ background: 'linear-gradient(135deg, #F3E5F5, #E1BEE7)', borderRadius: 20, padding: 20, border: '2px solid #CE93D8' }}><h4 style={{ margin: '0 0 12px', fontSize: 15, color: '#7B1FA2' }}>🏆 里程碑观察</h4><div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{developmentTips.milestones.map((m, i) => <span key={i} style={{ background: 'rgba(255,255,255,0.8)', padding: '8px 14px', borderRadius: 20, fontSize: 13, color: '#6A1B9A' }}>✓ {m}</span>)}</div></div>
          </div>
        )}

        {activeTab === 'night' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'linear-gradient(135deg, #1A237E, #283593)', borderRadius: 24, padding: 24, color: '#FFF' }}><h3 style={{ margin: '0 0 8px', fontSize: 20 }}>🌙 夜间处理指南</h3><p style={{ margin: 0, fontSize: 13, opacity: 0.8 }}>夜里尽量少互动</p></div>
            {nightTips.map((tip, i) => <div key={i} style={{ background: 'linear-gradient(135deg, #E8EAF6, #C5CAE9)', borderRadius: 20, padding: 20, border: '2px solid #7986CB' }}><div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}><div style={{ width: 36, height: 36, borderRadius: '50%', background: '#3F51B5', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16 }}>{i + 1}</div><h4 style={{ margin: 0, fontSize: 16, color: '#283593' }}>{tip.title}</h4></div><p style={{ margin: 0, fontSize: 14, color: '#3F51B5', lineHeight: 1.6, paddingLeft: 48 }}>{tip.content}</p></div>)}
            <div style={{ background: 'linear-gradient(135deg, #FFF8E1, #FFECB3)', borderRadius: 20, padding: 20, border: '2px solid #FFD54F' }}><h4 style={{ margin: '0 0 12px', color: '#F57F17', fontSize: 15 }}>💡 判断技巧</h4><div style={{ fontSize: 14, color: '#795548', lineHeight: 1.8 }}><p style={{ margin: '0 0 8px' }}><strong>扭动+哼唧</strong> → 可能胀气，竖抱拍嗝</p><p style={{ margin: '0 0 8px' }}><strong>持续哭闹</strong> → 大概率饿了，灯暗喂奶</p><p style={{ margin: 0 }}><strong>小声哼唧</strong> → 观察10-20秒，可能自己睡回去</p></div></div>
          </div>
        )}

        {activeTab === 'history' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'linear-gradient(135deg, #8E24AA, #AB47BC)', borderRadius: 24, padding: 20, color: '#FFF' }}><h3 style={{ margin: '0 0 8px', fontSize: 18 }}>📜 历史记录</h3><p style={{ margin: 0, fontSize: 13, opacity: 0.9 }}>每天的作息数据</p></div>
            {Object.keys(history).length === 0 ? (
              <div style={{ background: '#FFF', borderRadius: 20, padding: 40, textAlign: 'center', border: '2px dashed #E0E0E0' }}><span style={{ fontSize: 48 }}>📭</span><p style={{ margin: '16px 0 0', color: '#999', fontSize: 14 }}>暂无记录<br/>点击"今日总结"保存</p></div>
            ) : Object.entries(history).sort((a, b) => b[0].localeCompare(a[0])).map(([date, data]) => (
              <div key={date} style={{ background: '#FFF', borderRadius: 20, padding: 16, border: date === getTodayStr() ? '2px solid #4CAF50' : '2px solid #E0E0E0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><div><div style={{ fontSize: 16, fontWeight: 600 }}>{date}{date === getTodayStr() && <span style={{ background: '#4CAF50', color: '#FFF', fontSize: 10, padding: '2px 8px', borderRadius: 10, marginLeft: 8 }}>今天</span>}</div><div style={{ fontSize: 12, color: '#999' }}>{data.babyAge}</div></div><div style={{ fontSize: 12, color: '#999' }}>起床 {data.wakeUpTime}</div></div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                  <div style={{ textAlign: 'center', padding: 8, background: '#FFF3E0', borderRadius: 10 }}><div style={{ fontSize: 18, fontWeight: 600, color: '#FF9800' }}>{data.stats?.feedCount || 0}</div><div style={{ fontSize: 10, color: '#999' }}>喂奶</div></div>
                  <div style={{ textAlign: 'center', padding: 8, background: '#F3E5F5', borderRadius: 10 }}><div style={{ fontSize: 18, fontWeight: 600, color: '#9C27B0' }}>{Math.floor((data.stats?.sleepMinutes || 0) / 60)}h</div><div style={{ fontSize: 10, color: '#999' }}>睡眠</div></div>
                  <div style={{ textAlign: 'center', padding: 8, background: '#FFEBEE', borderRadius: 10 }}><div style={{ fontSize: 18, fontWeight: 600, color: '#F44336' }}>{data.stats?.cryCount || 0}</div><div style={{ fontSize: 10, color: '#999' }}>哭闹</div></div>
                  <div style={{ textAlign: 'center', padding: 8, background: '#E8F5E9', borderRadius: 10 }}><div style={{ fontSize: 18, fontWeight: 600, color: '#4CAF50' }}>{data.stats?.outdoorMinutes || 0}m</div><div style={{ fontSize: 10, color: '#999' }}>户外</div></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'linear-gradient(0deg, rgba(255,249,230,1), rgba(255,249,230,0))', padding: '40px 20px 20px', textAlign: 'center' }}><p style={{ margin: 0, fontSize: 12, color: '#999' }}>⏰ 时间可前后浮动30分钟 · 点击卡片标记完成</p></div>
    </div>
  );
}
