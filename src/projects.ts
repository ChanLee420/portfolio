import {Activity, Car, Factory, Radio, Monitor, Bot, Globe, Swords, Clapperboard, BookOpen, type LucideIcon} from 'lucide-react'
export const categories = [['전체','All'],['게임','Games'],['방송 도구','Streaming'],['행사 운영','Events'],['웹','Web'],['연구·시뮬레이션','Research & Simulation']] as const
export type Pair = [string,string]
export type Project = {
 name:string
 category:1|2|3|4|5
 icon:LucideIcon
 logo?:string
 screens?:{file:string, caption:Pair, alt:Pair, masked?:Pair}[]
 tags:string[]
 period:string|Pair
 status:Pair
 team:Pair
 role:Pair
 ai:Pair
 summary:Pair
 story:Pair[]
 outcome:Pair
 parts?:{name:string, date:string, body:Pair, repo?:string, release?:string}[]
 links?:[string|Pair,string][]
 stats?:[number,number]
}
const solo:Pair=['1인','Solo']
const manual:Pair=['직접 작성 · AI 미사용','Self-written without AI']
const ongoing:Pair=['유지보수 중','Maintained']
const github='https://github.com/'
export const projects:Project[]=[
{
 name:'Factory Space',icon:Factory,category:1,tags:['Unreal Engine','C++','WebSocket'],
 period:'2026.05 – 07',status:['교육과정 최종작','Capstone'],team:['6명 · 언리얼 4명, AI 2명','6 people · 4 Unreal, 2 AI'],
 role:['언리얼 파트장 · 메인 기획 · UI 디자인 · 개발 · QA · 발표','Unreal team lead, lead designer, UI design, development, QA and presentation'],
 ai:['직접 작성과 Codex 구현 병행 · 후반에는 코드 검토와 테스트 비중 확대','Shared implementation with Codex, shifting toward code review and testing late in development.'],
 summary:['공장 운영 게임에서 기계와 물류 시스템을 맡고 AI 에이전트가 공장 병목을 짚어 주도록 연결했습니다.','Led Unreal development on a factory game and connected its simulation to AI agents that identify bottlenecks.'],
 stats:[71,70],
 story:[
 ['원티드 최종 프로젝트에서 기계의 공통 동작, 물자와 전력 이동, 행성별 무작위 이벤트를 담당했습니다. 매니저 간 API로 퀘스트와 스토리 진행을 제어했습니다.','For our Wanted capstone I worked on shared machine behavior, material and power flow, planetary events and the APIs coordinating quests and story progression.'],
 ['공장 상태를 WebSocket으로 전송하고 최적화 에이전트가 지목한 기계를 게임 안에서 강조했습니다. 팀의 다른 에이전트는 신물질 생성, 내부 데이터 기반 안내, 공장 상태에 따른 일일 퀘스트를 지원합니다.','I sent factory state over WebSocket and highlighted machines flagged by the optimization agent. Other team-built agents generate materials, answer questions from internal data and tailor daily quests to the factory.'],
 ['생산 퀘스트의 집계 기준을 창고 입고에서 실제 생산으로 바꾸고 생산량이 두 번 잡히는 오류를 수정했습니다.','I moved quest tracking from warehouse arrival to production and fixed a double-counting bug.']],
 outcome:['작성한 PR 71건 중 70건이 병합됐습니다. 최종 발표를 맡아 팀의 작업을 소개했습니다.','The team merged 70 of my 71 pull requests. I presented the final project.'],
 links:[['WebSocket · PR #54',github+'PU3-Lab/factory-space/pull/54'],['QA · PR #525',github+'PU3-Lab/factory-space/pull/525']]
},
{
 name:'OBSChzzk',category:2,icon:Radio,logo:'./obschzzk/logo.png',tags:['OBS Studio','Windows'],
 screens:[
  {file:'./obschzzk/installer.png',caption:['통합 설치 프로그램 — 플러그인 선택 및 버전 확인','Unified installer — plugin selection and version checks'],alt:['세 플러그인의 설치 버전과 최신 버전을 비교하는 창','Installer comparing installed and latest versions of three plugins']},
  {file:'./obschzzk/live-editor.png',caption:['LiveEditor — OBS 도크에서 방송 정보 편집','LiveEditor — editing stream information in an OBS dock'],alt:['방송 제목, 카테고리, 태그를 수정하는 도크','Dock with stream title, category and tag controls']},
  {file:'./obschzzk/ping.png',masked:['치지직·Discord 채널 ID와 수동 웹훅 입력란을 가렸습니다.','CHZZK and Discord channel IDs and the manual webhook field are masked.'],caption:['Ping — Discord 및 X 방송 알림 설정','Ping — Discord and X notification settings'],alt:['Discord 메시지와 X 게시물 문구를 설정하는 창','Settings for Discord messages and X post templates']},
  {file:'./obschzzk/event-test.png',caption:['Event — 브라우저 확장 프로그램 연결 테스트','Event — browser extension connection test'],alt:['OBS 연결 상태와 테스트 알림 전송 버튼','OBS connection status and test notification button']},
  {file:'./obschzzk/event-alert.png',caption:['Event — OBS 팔로우 알림 표시','Event — follow alert displayed in OBS'],alt:['캐릭터와 팔로우 감사 문구가 표시된 알림','Follow notification showing a character and a thank-you message']}
 ],
 period:'2026.09 –',status:ongoing,team:solo,
 role:['문제 정의 · 제품 기획 · 검증 · 배포 · 유지보수','Product planning, testing, releases and maintenance'],
 ai:['Codex가 설치기와 플러그인 코드 구현','Codex wrote the installer and plugin code.'],
 summary:['치지직 방송을 위한 알림과 정보 편집 플러그인 3개를 한 설치기에서 선택하고 업데이트할 수 있습니다.','A single installer lets streamers select and update three OBS plugins for CHZZK.'],
 story:[
 ['스트리머들이 세 플러그인을 함께 쓰고 싶어 했지만 GitHub에서 각각 설치 파일을 찾기 어려워했습니다. 2026년 11월부터 설치와 업데이트 과정을 한 화면으로 모았습니다.','Streamers wanted all three plugins but struggled to find individual downloads on GitHub. In November 2026 I brought installation and updates into one place.'],
 ['설치기는 OBS 버전과 설치된 파일을 확인하고 정식 릴리스를 받아 SHA-256으로 검사합니다. 한 플러그인의 설치가 실패해도 나머지는 계속 진행하고 결과를 각각 표시합니다.','The installer checks OBS and installed versions, verifies stable downloads with SHA-256 and reports each result separately so one failure does not interrupt other installations.'],
 ['ChatGPT로 생성한 시안을 비교해 로고 형태와 색상 배치를 직접 결정했습니다. 민트색은 치지직, 흰색은 OBS Studio, 실버 그레이는 개발자 TereBin을 나타내며 세 갈래가 하나로 이어집니다. Codex로 로고를 ICO로 변환하고 설치기 실행 파일과 프로그램 창, README에 적용했습니다.','I compared concepts generated with ChatGPT and chose the shape and color layout. Three branches meet in one mark, with mint for CHZZK, white for OBS Studio and silver gray for me as the developer, TereBin. I used Codex to convert the logo to ICO and apply the design to the installer executable, application windows and README.']],
 outcome:['스트리머에게 배포한 뒤 사용 모습을 관찰하고 피드백을 받아 도크 크기, 알림음, 확장 프로그램 설치 방식을 개선했습니다.','After rollout, observation and streamer feedback led to changes in dock sizing, audio alerts and extension installation.'],
 parts:[
 {name:'Ping',date:'2026.09.28 –',repo:'OBSChzzkPing',release:'OBSChzzkPing-Release',body:['OBS 송출 후 치지직에서 실제 방송 시작을 확인합니다. 이전 방송 제목이 뜨던 문제는 최신 정보로 Discord 메시지를 직접 구성해 해결했습니다. X는 비용을 고려해 작성창만 채우고 게시 여부는 사용자가 결정합니다. TLA_Bot의 상시 서버 운영 부담을 줄이기 위해 Discord OAuth 승인과 웹훅 생성은 Cloudflare Workers가, 방송 확인과 알림 전송은 로컬 OBS가 맡습니다.','Ping checks that CHZZK is live after OBS starts. Building Discord embeds from current metadata avoids stale titles. To control API costs, it opens a prefilled X draft for the streamer to publish. To avoid maintaining an always-on server as I did for TLA_Bot, I split the work between Cloudflare Workers for Discord OAuth and webhook creation and local OBS for live checks and notifications.']},
 {name:'LiveEditor',date:'2026.09.28 –',repo:'OBSChzzkLiveEditor',release:'OBSChzzkLiveEditor-Releases',body:['전체 스튜디오 화면 대신 좁은 OBS 도크에서 제목·카테고리·태그를 바꿉니다. 저장 후 다시 조회해 반영 여부를 확인하고 인증이 만료되면 갱신 후 한 번 재시도합니다. 초기 Windows Defender 오탐은 Microsoft에 정상 파일 검토를 요청해 대응했습니다.','A compact OBS dock edits titles, categories and tags. It reads the values back after saving and retries once after refreshing expired credentials. I submitted a false-positive report to Microsoft after Windows Defender flagged an early build.']},
 {name:'Event',date:'2026.10.27 –',repo:'OBSChzzkEvent',release:'OBSChzzkEvent-Releases',body:['로그인된 스튜디오 리모컨에서 브라우저 확장이 팔로우 이벤트를 로컬 OBS로 전달합니다. 중복을 걸러 내고 다른 장면에 있는 동안 알림을 보관합니다. 요청을 받아 OBS 믹서에서 조절하는 알림음을 추가했습니다. 사용자가 개발자 모드 설치에 어려움을 겪는 모습을 보고 Chrome 웹 스토어로 배포 방식을 바꿨습니다.','A browser extension forwards follows from a signed-in studio remote to local OBS. It filters duplicates and queues alerts while the source is hidden. Streamer feedback led to audio controls in the OBS mixer. Watching users struggle with developer mode prompted me to distribute the extension via the Chrome Web Store.']}],
 links:[['OBSChzzk',github+'TereBin/OBSChzzk'],['Postype','https://www.postype.com/@terebin']]
},
{
 name:'달콤달콤 로먕스',category:1,icon:Clapperboard,tags:['Unity','C#','Twitch IRC'],
 period:'2023.11.04 – 2024.02.16',status:['외주 완료','Delivered'],team:['협업 · 개발 1명','Team · sole developer'],
 role:['개발 전담 · 기획과 스토리 일부 · 라이브 더빙','Sole developer, contributing writer, planner and live voice actor'],ai:manual,
 summary:['시청자 투표로 이야기가 갈리고 스트리머가 실시간으로 연기하는 밸런타인데이 방송용 라이브 노벨입니다.','A live visual novel for Valentine’s Day with audience voting and real-time performances by streamers.'],
 story:[
 ['첫 Unity 프로젝트에서 Twitch SDK 없이 C# TCP로 IRC 채팅을 읽었습니다. 닉네임별로 마지막 투표만 집계하고 남은 시간과 득표율을 표시한 뒤 결과에 따라 장면을 전환했습니다.','For my first Unity project, I parsed Twitch IRC over TCP in C# without a Twitch SDK. I counted the latest vote per viewer, displayed results and time remaining, then loaded the winning scene.'],
 ['VTube Studio의 합방 출력을 Klak Spout으로 Unity에 합성했습니다. 진행자가 모델 위치를 조절하고 대사를 넘기도록 만들고 장면별로 표정, 배경, 소리와 전환 효과를 연결했습니다.','I composited VTube Studio’s group feed in Unity via Klak Spout, gave the host model and dialogue controls, and coordinated expressions, backgrounds, sound and transitions.'],
 ['Twitch 채팅 파싱과 Klak Spout 설정에 어려움을 겪었습니다. 화면 색이 어둡게 보이는 문제를 해결한 뒤 다른 개발자가 올린 GitHub 이슈에 설정 방법을 공유했습니다.','Parsing Twitch chat and configuring Klak Spout were challenging. After resolving a color darkening issue, I shared the settings in another developer’s GitHub issue.']],
 outcome:['본편 38개와 DLC 1개로 총 39개의 Unity 장면을 제작했습니다. 본편 4개 에피소드에 투표 7회와 엔딩 2개를 구성했습니다. 약 90분 분량으로 한 차례 생방송을 마쳤습니다.','I built 39 Unity scenes, 38 for the main story and one for DLC. Four episodes, seven votes and two endings went live in a single broadcast with about 90 minutes of gameplay.'],
 links:[[['방송 영상','Broadcast'],'https://www.youtube.com/watch?v=DyWfz6hsELY'],[['설정 방법 공유','Setup discussion'],github+'keijiro/KlakSpout/issues/95']]
},
{
 name:'Potenup Traffic Simulation',icon:Car,category:5,tags:['Unreal Engine 5','C++','FSM'],
 period:['2026년 4월 초 – 5월 중순','Early April – mid-May 2026'],status:['교육 프로젝트','Course project'],team:['3명','3 people'],
 role:['차량 제어 · 주변 상황 인식 · 상태 머신 설계 및 구현','Vehicle control, perception and state machine design and implementation'],
 ai:['기본 상태 머신 직접 작성 · Codex로 검증, 계산 및 세부 조정','I wrote the core state machine and used Codex for validation, calculations and fine-tuning.'],
 summary:['여의도 도로망을 본뜬 시뮬레이션에서 차량이 주변 상황에 따라 주행 방식을 선택하는 상태 머신을 구현했습니다.','I built a state machine that selects driving behaviors based on nearby conditions in a simulation of Yeouido’s roads.'],
 story:[
 ['차량의 기본 상태를 정의하고 주변 상황에 따라 어떤 주행 행동을 선택할지 C++로 구현했습니다.','I defined the core vehicle states and implemented the logic for selecting driving behaviors in C++.'],
 ['복잡한 도로 구조에서 주변 차량을 인식하는 일이 가장 어려웠습니다. 주변 차량을 감지하는 범위와 앞차에 접근할 때의 감속률을 조정했습니다.','Detecting nearby vehicles on the complex road network was the main challenge. I tuned the detection range and the deceleration rate when approaching a vehicle ahead.']],
 outcome:['실제 지도를 바탕으로 차량 제어 로직을 개발하면서 직접 작성한 코드를 검증하는 데 Codex를 활용하기 시작했습니다.','While developing vehicle controls for a real road layout, I began using Codex to check my own code.'],
 links:[['GitHub',github+'ChanLee420/UE5-Potenup_TrafficSimulation']]
},
{
 name:'event_package',category:3,icon:Monitor,tags:['.NET 7','Windows'],period:'2026.09.21 –',status:ongoing,team:solo,
 screens:[
  {file:'./gallery/event-package-customer-admin.png',masked:['행사명과 이름·연락처 입력 예시를 가렸습니다. 주소창과 작업표시줄은 잘라냈습니다.','The event name and sample name and phone number are masked. The address bar and taskbar were cropped out.'],caption:['고객용 접수 화면과 스태프용 짐보관 관리 화면','Customer check-in and staff luggage management screens'],alt:['왼쪽에 이름과 연락처 입력 양식, 오른쪽에 보관 건수와 검색, 결번 관리 기능이 있는 빈 고객 목록','A check-in form on the left and an empty staff dashboard with storage counts, search and number exclusions on the right']}
 ],
 role:['현장 기획 · 요구사항 정의 · 기기 테스트 · 배포 및 운영','Field research, requirements, device testing, releases and operations'],
 ai:['AI가 코드 구현과 리팩터링 담당','AI handled coding and refactoring.'],
 summary:['행사 짐보관소의 종이 명부를 고객용 접수 화면과 직원용 보관·수령 화면으로 바꿨습니다.','Replaced paper logs at event storage counters with customer check-in and staff pickup screens.'],
 story:[
 ['종이 명부는 앞사람의 연락처가 보이고 손글씨를 읽기 어려웠습니다. 행사장 노트북을 로컬 서버로 쓰고 iPad에서 고객 입력 화면을 테스트했습니다.','Paper logs exposed previous entries and made handwriting difficult to read. I used the event laptop as a local server and tested customer check-in on an iPad.'],
 ['직원은 입금과 수령을 확인하고 이름이나 연락처로 짐을 찾습니다. 매번 입력하던 분실 카드 번호는 미리 등록해 자동으로 건너뛰고, 요청에 따라 목록 상단·하단으로 바로 이동하는 버튼과 하단에서 결번을 처리하는 버튼을 추가했습니다.','Staff can check payment and pickup status and search by name or contact. Saved exclusions skip lost card numbers automatically. Staff requests led to shortcuts to the top and bottom of long lists and a button to skip numbers at the bottom.']],
 outcome:['코스앤코믹페스티벌과 GT Cosplay Festival에서 사용했으며 한 행사에서 짐을 200개 이상 접수했습니다. 최대 50개 창구를 설정할 수 있으며 실제 현장에서는 한 창구로 운영했습니다.','Used at Cos & Comic Festival and GT Cosplay Festival, with at least 200 items checked in at one event. Both ran a single counter, while configuration supports up to 50.'],
 links:[['GitHub',github+'TereBin/event_package']]
},
{
 name:'TLA_Bot',category:2,icon:Bot,tags:['Python','Twitch API'],period:'2023.05.05 – 06.23',status:['운영 종료','Retired'],team:solo,
 role:['개발 · 홍보 · 사용자 등록 · 운영','Development, outreach, onboarding and operations'],ai:manual,
 summary:['Twitch 방송 시작을 Discord와 Twitter에 자동으로 알리는 서비스를 최소 26명에게 제공했습니다.','A Twitch notification service that sent Discord and Twitter announcements for at least 26 users.'],
 story:[
 ['방송을 시작할 때마다 여러 곳에 공지를 올리는 일이 번거로웠습니다. Raspberry Pi에서 Twitch 방송 상태를 주기적으로 확인하고 방송이 시작될 때만 두 플랫폼에 공지를 보냈습니다.','Posting the same announcement in several places delayed my streams. I polled Twitch from a Raspberry Pi and sent announcements only when a stream went live.'],
 ['도메인과 서버 운영비를 줄이기 위해 인증 링크를 직접 보내 사용자를 등록했습니다. 상시 가동과 점검 부담은 후속 제품 Ping의 방송 감지를 로컬 OBS에서 처리하는 계기가 됐습니다.','I manually sent authorization links to keep hosting costs down. Maintaining an always-on device later led me to run live detection locally in OBS for Ping.']],
 outcome:['전신을 포함해 2022년 7월부터 2024년 10월 24일까지 운영했습니다. 등록 스트리머들이 Twitch를 떠나면서 서비스를 종료했습니다.','Including its predecessor, the service ran from July 2022 to October 24, 2024. I retired it when registered streamers left Twitch.'],
 links:[['GitHub',github+'TereBin/TLA_Bot']]
},
{
 name:'NLS_Dishonored',category:1,icon:Swords,tags:['Unreal Engine','Blueprint'],period:'2026.01.14 – 02.05',
 status:['교육 프로젝트','Course project'],team:['팀 프로젝트','Team project'],role:['플레이어 블루프린트와 UI 수정','Player Blueprint and UI updates'],ai:manual,
 summary:['Dishonored의 Mystery Foe를 참고해 Blueprint로 제작한 1인칭 잠입 액션 실습입니다.','A first-person stealth exercise built in Blueprint and based on Dishonored’s Mystery Foe.'],
 story:[
 ['플레이어 조작 키와 체력 위젯, 점멸 위치 표시기, 메인 메뉴 위젯과 맵을 수정했습니다.','I updated input bindings, the health widget, the blink indicator, the main menu widget and its map.'],
 ['점멸로 벽을 통과하지 않도록 이동을 제한하는 문제와 1인칭 모델이 카메라를 가리지 않도록 움직임을 맞추는 문제를 다뤘습니다.','The project explored preventing blink movement through walls and synchronizing the first-person model with the camera to avoid clipping.']],
 outcome:['원티드 과정의 첫 팀 프로젝트입니다. Dishonored 원작의 지식재산권은 해당 권리자에게 있습니다.','This was our first Wanted team exercise. Dishonored belongs to its original rights holders.'],
 links:[['GitHub',github+'ChanLee420/NLS_Dishonored']]
},
{
 name:'Home Automation (2017 STEAM R&E)',icon:Activity,category:5,tags:['Excel','RStudio'],
 period:'2017.05 – 2017.11',status:['연구 완료','Completed research'],team:['김포고등학교 연구팀 5명','Gimpo High School · 5 researchers'],
 role:['데이터 분석 · 수면 판별 알고리즘 설계 · 회로 제작 지원','Data analysis, sleep detection algorithm design and circuit assembly support'],
 ai:['AI 미사용','No AI used'],
 summary:['웨어러블 센서로 수면 상태를 판별하고 그 결과에 따라 전자기기 전원을 제어하는 연구에 참여했습니다.','Our team used wearable sensor data to detect sleep and automatically control electrical devices.'],
 story:[
 ['교육부와 한국과학창의재단이 공동 공모한 STEAM R&E 연구에 참여했습니다. Excel과 RStudio로 데이터를 분석해 10분 단위 움직임 측정값의 분산으로 수면 상태를 판별하는 알고리즘을 설계했습니다.','Our team joined the STEAM R&E program organized by Korea’s Ministry of Education and the Korea Foundation for the Advancement of Science and Creativity. I used Excel and RStudio to design a sleep detection algorithm based on the variance of motion readings over ten-minute windows.'],
 ['수면 실험 참가자를 구하고 직접 만든 팔찌에서 신뢰할 만한 측정값을 얻기가 어려웠습니다. 팀은 심박 대신 가속도를 측정하고 온도 센서로 팔찌 착용 여부를 확인했습니다.','Recruiting participants and getting reliable wristband readings proved difficult. We switched from heart rate to acceleration and used temperature to detect whether the band was worn.'],
 ['저는 회로 제작을 일부 도왔습니다. 팀은 Arduino, Raspberry Pi, Python, MySQL, Bluetooth를 활용해 센서 데이터 수집부터 수면 판별, 릴레이를 통한 전원 제어까지 연결한 시제품을 만들었습니다.','I helped assemble the circuit. The team used Arduino, Raspberry Pi, Python, MySQL and Bluetooth to build a prototype connecting sensor readings and sleep detection to relay-based power control.']],
 outcome:['관심을 두고 있던 컴퓨터공학을 진로로 확정한 계기가 됐습니다.','The project confirmed my decision to pursue computer science, a field I was already interested in.'],
 links:[[['연구 코드','Research code'],github+'flthtmtlf/2017STEAMRnE_HomeAutomation']]
},
{
 name:'NRNR Portfolio',category:4,icon:Globe,tags:['React','GitHub Pages'],period:'2024.02.06 –',status:ongoing,team:['디자이너와 협업','Designer collaboration'],
 screens:[
  {file:'./gallery/nrnr-design-draft.png',caption:['디자이너 냐롱냐롱이 제공한 초기 시안','Initial layout by designer NyarongNyarong'],alt:['짙은 회색 메뉴와 넓은 흰색 콘텐츠 영역으로 나뉜 디자인 시안','Design draft with a dark gray sidebar and a wide white content area']},
  {file:'./gallery/nrnr-gallery.png',masked:['작품 속 연락처와 QR 코드를 가렸습니다.','Contact details and QR codes in the artwork are masked.'],caption:['시안을 바탕으로 React로 구현한 작품 갤러리','React gallery based on the designer’s layout'],alt:['왼쪽 메뉴 옆에 디자인 작품이 격자로 배열된 화면','A grid of design work beside a sidebar']}
 ],
 role:['웹 개발 · 기능 제안 · 배포 · 유지보수','Web development, feature proposals, deployment and maintenance'],
 ai:['초기 버전 직접 작성 · 2026년 7월 Codex로 리팩터링','I wrote the original site. Codex refactored it in July 2026.'],
 summary:['디자이너의 시안을 바탕으로 작품을 연도와 종류별로 탐색하고 확대해 보는 갤러리를 만들었습니다.','Built a designer’s gallery with year and category filters and enlarged image views.'],
 story:[
 ['디자이너의 분위기를 유지하면서 작품 확대와 무작위 노출을 제안했습니다. 첫 버전은 React와 JavaScript로 작성해 2024년 2월 16일 완성했습니다.','I proposed zoom and randomized ordering while following the designer’s visual direction. I finished the initial React and JavaScript site on February 16, 2024.'],
 ['작품이 늘면서 이미지 로딩을 재검토했습니다. 갤러리와 팝업에 지연 로딩을 적용하고 모바일 메뉴를 가로로 스크롤할 수 있게 했습니다. 기존 60장 제한도 없앴습니다.','As the collection grew, the refactor introduced lazy loading for the gallery and viewer, horizontal mobile navigation and access to the full collection beyond the previous 60-image limit.']],
 outcome:['디자이너의 요청에 따라 연도와 작품을 추가하고 배포합니다. 디자인과 전시 작품의 권리는 디자이너 냐롱냐롱에게 있습니다.','I publish updates as the designer adds work. NyarongNyarong owns the design and artwork.'],
 parts:[{name:'Portfolio · HTML',date:'',body:['같은 디자이너의 별도 포트폴리오는 직접 이미지를 교체하기 쉽도록 정적 HTML을 선택했습니다. Codex가 코드를 전부 작성했고 저는 GitHub Pages에 배포하고 수정 방법을 안내했습니다.','For the designer’s second portfolio I chose static HTML for easy image replacement. Codex wrote all the code. I deployed the site on GitHub Pages and showed the designer how to edit it.']}],
 links:[[['스트리머 포트폴리오','Streamer portfolio'],'https://nyarongnyarong.github.io/'],[['디자이너 포트폴리오','Designer portfolio'],'https://nyarongnyarong.github.io/kyh-portfolio/']]
},
{
 name:'세상에 한 획을 그을',category:1,icon:BookOpen,tags:['Unity','C#','Python'],period:'2025.05.08 – 07.17',status:['외주 중단','Halted'],team:['5명 · 개발 1명','5 people · sole developer'],
 screens:[
  {file:'./gallery/geul-development-choices.webp',caption:['개발 중 화면 · 정적 일러스트와 VTube Studio 모델을 함께 표시한 선택지 UI','In-development choice screen combining an illustration with a VTube Studio feed'],alt:['왼쪽 캐릭터 일러스트와 오른쪽 버츄얼 모델 앞에 파란색과 흰색 선택지가 표시된 화면','A character illustration on the left and a virtual model on the right behind blue and white choice bars']}
 ],
 role:['Unity 개발 · 치지직 채팅 연동','Unity development and CHZZK chat integration'],ai:manual,
 summary:['치지직 채팅 투표를 받는 라이브 노벨로, 대사를 코드에서 분리해 장면 편집 방식을 개선했습니다.','A chat-driven visual novel with CHZZK voting and editable scene data separate from playback code.'],
 story:[
 ['이전 작품에서는 대사를 고칠 때마다 긴 C# 코드를 찾아야 했습니다. 대사·화자·배경·음향을 ScriptableObject에 모으고 공통 재생기가 읽도록 바꿨습니다.','Editing lines in my earlier novel meant searching long C# files. I moved dialogue, speakers, backgrounds and audio into ScriptableObjects read by a shared player.'],
 ['Twitch IRC 코드를 재사용할 수 없어 Python으로 치지직 Socket.IO 채팅을 수신했습니다. Unity가 표준 출력에서 닉네임과 명령어를 읽어 표를 집계하고 앞선 선택지를 표시합니다.','I replaced Twitch IRC handling with a Python Socket.IO client. Unity reads names and commands from standard output, counts votes and shows the leading choice.']],
 outcome:['투표 입력과 우세 표시까지 구현한 뒤 시나리오 재기획으로 중단됐습니다. 투표 결과에 따른 장면 분기는 연결하지 못했습니다.','Work stopped during a script redesign. Vote collection and the leading-choice display worked, but branching from the vote was unfinished.']
}
]
