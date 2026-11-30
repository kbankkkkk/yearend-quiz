# 2026 케이뱅크 전략실 연말회식 퀴즈  (SQL·DB 설정 필요 없음)

| 파일 | 역할 |
|---|---|
| stadium.html | 스크린 화면 (QR 자동 표시 → 참가자 입장) |
| master.html | 사회자 화면 (PIN 1225) · **진행 서버 역할, 끝날 때까지 탭 유지** |
| index.html | 참가자 화면 (QR로 접속) |
| config.js | 문제·정답·제한시간·PIN·제목 설정 |
| net.js / qr.js / fx.js / party.css | 실시간 통신 / QR 생성 / 장식 효과 / 디자인 |

## 준비
1. 이 폴더의 파일 전부를 GitHub 저장소 최상단에 업로드
2. Settings > Pages > Branch: main / (root) > Save

## 당일 (브라우저만 있으면 됨, 설치 없음)
1. 탭1: https://아이디.github.io/저장소/master.html  (PIN 입력)
2. 탭2: https://아이디.github.io/저장소/stadium.html (프로젝터에 띄우기)
3. 참가자: 스크린 QR 스캔 → 이름 입력
4. 사회자 화면의 [▶] 버튼으로 순서대로 진행
   로비 → Q1~Q10 → 보너스 안내 → BONUS 1·2 → 종료 → 시상
- 리허설 후 [전체 초기화] 누르면 참가자 폰도 다시 입장 화면으로 돌아갑니다.
