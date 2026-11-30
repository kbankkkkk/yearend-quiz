/* ============================================================
   2026 케이뱅크 전략실 연말회식 퀴즈 - 공통 설정
   ★ DB 테이블/SQL 필요 없음 ★  (Supabase 실시간 메시지 기능만 사용)
   문제를 바꿀 때는 이 파일만 수정하면 3개 화면에 모두 반영됩니다.
   ============================================================ */
const CONFIG = {
  SUPABASE_URL: 'https://bgsxsrxebgdvxxjjgdze.supabase.co',
  SUPABASE_KEY: 'sb_publishable_wTMk3Ae3FcKgilaDVKQVvg_UF-GWb8q',
  ROOM: 'kbank-strategy-yearend-2026',   // 방 이름 (다른 행사와 겹치지 않게)
  HOST_PIN: '1225',                      // 사회자 화면 비밀번호
  TIME_LIMIT: 15,                        // 문항당 제한시간(초)
  BONUS_COUNTS: true,                    // 보너스 문제도 점수에 포함
  TITLE: '2026 케이뱅크 전략실 연말회식',
  SUBTITLE: 'YEAR-END PARTY QUIZ',
  /* QR에 넣을 참가자 접속 주소. 비워 두면 GitHub Pages 주소를 자동 사용.
     예) 'https://아이디.github.io/저장소이름/'  */
  JOIN_URL: ''
};

const QUESTIONS = [
  {no:1, label:'Q1', area:'신상품', question:"케이뱅크는 '26.10월 대학생·사회초년생·청년 사업자의 학업, 취업 준비, 창업 초기 자금을 지원하는 정책서민금융상품 '햇살론유스'를 출시했는데요. 이 상품의 1인당 최대 대출 한도는?",
   answers:{1:'500만원',2:'900만원',3:'1,200만원',4:'2,000만원'}, correct:'3', explain:'③ 1,200만원'},
  {no:2, label:'Q2', area:'개인사업자', question:"케이뱅크는 '26년 3분기까지 개인사업자대출을 2.1조원 공급하며 시장에서 존재감을 키웠는데요. 같은 기간 국내 은행권 전체 개인사업자대출 '순증액' 중 케이뱅크가 차지한 비중은?",
   answers:{1:'13.1%',2:'23.1%',3:'33.1%',4:'43.1%'}, correct:'3', explain:'③ 33.1%'},
  {no:3, label:'Q3', area:'실적', question:"케이뱅크는 '26년 3분기 순이익 421억원(전년 동기 대비 +119%)을 기록하고, 여신잔액도 처음으로 20조원을 넘어섰는데요. 3분기 말 기준 케이뱅크의 고객 수는?",
   answers:{1:'1,488만명',2:'1,588만명',3:'1,688만명',4:'1,788만명'}, correct:'3', explain:'③ 1,688만명'},
  {no:4, label:'Q4', area:'제휴', question:"케이뱅크는 '26.6월 중저신용자·씬파일러를 위한 공동 금융상품 개발을 위해 한 지방은행과 '전략적 마케팅 제휴' 업무협약을 체결했는데요. 양 은행의 신용평가모형(CSS)을 함께 활용할 이 지방은행은?",
   answers:{1:'부산은행',2:'경남은행',3:'광주은행',4:'전북은행'}, correct:'3', explain:'③ 광주은행'},
  {no:5, label:'Q5', area:'글로벌', question:"케이뱅크는 스테이블코인 기반 해외송금·결제 인프라 구축을 위해 글로벌 파트너십을 연이어 체결했는데요. 다음 중 '26년 케이뱅크와 업무협약(MOU)을 체결한 파트너가 아닌 곳은?",
   answers:{1:'리플(Ripple)',2:'해시키그룹(HashKey, 홍콩)',3:'체인저(Changer, UAE)',4:'서클(Circle, 미국)'}, correct:'4', explain:'④ 서클(Circle)'},
  {no:6, label:'Q6', area:'수신상품', question:"'26.9월 출시된 '내맘대로 이자받는 정기예금'은 이자를 가입 즉시 받을지 만기에 받을지 고를 수 있고, 추가 입금·부분 인출도 각 2회까지 가능한데요. 출시 약 한 달 만(10월 말)에 달성한 신규취급액은?",
   answers:{1:'3,000억원',2:'5,500억원',3:'1.1조원',4:'2.2조원'}, correct:'3', explain:'③ 1.1조원'},
  {no:7, label:'Q7', area:'캠페인', question:"'사장님 유급휴가 보내기' 캠페인이 '26.11월 시즌2로 돌아왔습니다. 휴가비(최대 200만원)에 더해 올해 새롭게 추가된 지원 항목과 최대 금액은?",
   answers:{1:'교통비 50만원',2:'매장 재정비 비용 100만원',3:'숙박비 100만원',4:'대체인력 인건비 150만원'}, correct:'2', explain:'② 매장 재정비 비용 최대 100만원'},
  {no:8, label:'Q8', area:'카드', question:"케이뱅크는 '26.7월 사장님통장을 결제계좌로 연결해 사업 입출금과 카드대금을 한 계좌에서 관리하는 첫 개인사업자 특화 신용카드 'BUSINESS ○○카드'를 출시했는데요. 함께 출시한 카드사는?",
   answers:{1:'신한카드',2:'삼성카드',3:'현대카드',4:'BC카드'}, correct:'3', explain:'③ 현대카드 (케이뱅크 BUSINESS 현대카드)'},
  {no:9, label:'Q9', area:'앱테크', question:"'26.11.18 출시된 앱테크 '뚜벅뚜벅 만보기'는 걸음 수에 따라 현금으로 바꿀 수 있는 포인트를 줘요. '챌린지 모드'에서 7일간 매일 출석하고 누적 몇 보를 걸어야 300포인트를 받을까요?",
   answers:{1:'35,000보',2:'49,000보',3:'56,000보',4:'70,000보'}, correct:'3', explain:'③ 56,000보 (하루 8,000보 × 7일)'},
  {no:10, label:'Q10', area:'보안·AI', question:"케이뱅크·카카오뱅크·토스뱅크와 금융보안원이 공동 개발해 '26.7월부터 운영 중인 '보이스피싱 탐지 AI 공동모델'은 원본 데이터는 공유하지 않고 학습된 모델 가중치만 공유·병합해요. 이 기술의 명칭은?",
   answers:{1:'전이학습(Transfer Learning)',2:'연합학습(Federated Learning)',3:'강화학습(Reinforcement Learning)',4:'앙상블학습(Ensemble Learning)'}, correct:'2', explain:'② 연합학습(Federated Learning)'},
  {no:11, label:'BONUS 1', bonus:true, area:'AI 거버넌스', question:"케이뱅크는 'AI 윤리원칙'을 수립하고 전사 AI 거버넌스를 구축해, '26.9월 AI 기획·개발·운영 전 과정의 위험관리 체계를 인정받는 AI 경영시스템 국제표준 인증을 획득했는데요. 이 국제표준은?",
   answers:{1:'ISO/IEC 27001',2:'ISO/IEC 42001',3:'ISO 9001',4:'ISO 22301'}, correct:'2', explain:'② ISO/IEC 42001 (AI 경영시스템)'},
  {no:12, label:'BONUS 2', bonus:true, area:'AI 이체', question:"케이뱅크는 '26.7월 문장 입력이나 음성 명령만으로 송금하는 'AI 이체'를 출시했는데요, 안드로이드·iOS 모두에서 음성 송금을 지원하는 건 금융권 최초였어요. 다음 중 'AI 이체'의 기능이 아닌 것은?",
   answers:{1:'별명·계좌번호 일부만으로 수취 계좌 추천',2:'축의금 등 목적·관계에 맞는 송금액 제안',3:'송금 이력 기반 수취인 자동 찾기',4:'해외 수취인에게 스테이블코인 즉시 송금'}, correct:'4', explain:'④ 해외 수취인에게 스테이블코인 즉시 송금'}
];

const SCORED = QUESTIONS.filter(q => CONFIG.BONUS_COUNTS || !q.bonus);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stepsHTML = i => QUESTIONS.map((x,k)=>`<span class="${k===i?'on':k<i?'done':''} ${x.bonus?'b':''}">${x.bonus?'B'+(k-QUESTIONS.filter(y=>!y.bonus).length+1):k+1}</span>`).join('');
const recText = p => `${p.correct}/${SCORED.length} · ${(p.ms/1000).toFixed(2)}초`;

