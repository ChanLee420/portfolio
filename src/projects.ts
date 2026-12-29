import {Factory, Radio, Monitor, Bot, Globe, Swords, Clapperboard, BookOpen, type LucideIcon} from 'lucide-react'
export const categories = [['전체','All'],['게임','Games'],['방송 도구','Streaming'],['행사 운영','Events'],['웹','Web']] as const
export type Pair = [string,string]
export type Project = {
 name:string
 category:1|2|3|4
 icon:LucideIcon
 tags:string[]
 period:string
 status:Pair
 team:Pair
 role:Pair
 ai:Pair
 summary:Pair
 story:Pair[]
 outcome:Pair
 parts?:{name:string, date:string, body:Pair, repo?:string}[]
 links?:[string,string][]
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
 role:['언리얼 파트장 · 메인 기획 · 개발 · QA · 발표','Unreal team lead, lead designer, developer, QA and presenter'],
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
 name:'OBSChzzk',category:2,icon:Radio,tags:['OBS Studio','Windows'],
 period:'2026.09 –',status:ongoing,team:solo,
 role:['문제 정의 · 제품 기획 · 검증 · 배포 · 유지보수','Product planning, testing, releases and maintenance'],
 ai:['Codex가 설치기와 플러그인 코드 구현','Codex wrote the installer and plugin code.'],
 summary:['치지직 방송을 위한 알림과 정보 편집 플러그인 3개를 한 설치기에서 선택하고 업데이트할 수 있습니다.','A single installer lets streamers select and update three OBS plugins for CHZZK.'],
 story:[
 ['스트리머들이 세 플러그인을 함께 쓰고 싶어 했지만 GitHub에서 각각 설치 파일을 찾기 어려워했습니다. 2026년 11월부터 설치와 업데이트 과정을 한 화면으로 모았습니다.','Streamers wanted all three plugins but struggled to find individual downloads on GitHub. In November 2026 I brought installation and updates into one place.'],
 ['설치기는 OBS 버전과 설치된 파일을 확인하고 정식 릴리스를 받아 SHA-256으로 검사합니다. 한 플러그인의 설치가 실패해도 나머지는 계속 진행하고 결과를 각각 표시합니다.','The installer checks OBS and installed versions, verifies stable downloads with SHA-256 and reports each result separately so one failure does not interrupt other installations.']],
 outcome:['스트리머에게 배포한 뒤 사용 모습을 관찰하고 피드백을 받아 도크 크기, 알림음, 확장 프로그램 설치 방식을 개선했습니다.','After rollout, observation and streamer feedback led to changes in dock sizing, audio alerts and extension installation.'],
 parts:[
 {name:'Ping',date:'2026.09.28 –',repo:'OBSChzzkPing',body:['OBS 송출 후 치지직에서 실제 방송 시작을 확인합니다. 이전 방송 제목이 뜨던 문제는 최신 정보로 Discord 메시지를 직접 구성해 해결했습니다. X는 비용을 고려해 작성창만 채우고 게시 여부는 사용자가 결정합니다.','Ping checks that CHZZK is live after OBS starts. Building Discord embeds from current metadata avoids stale titles. To control API costs, it opens a prefilled X draft for the streamer to publish.']},
 {name:'LiveEditor',date:'2026.09.28 –',repo:'OBSChzzkLiveEditor',body:['전체 스튜디오 화면 대신 좁은 OBS 도크에서 제목·카테고리·태그를 바꿉니다. 저장 후 다시 조회해 반영 여부를 확인하고 인증이 만료되면 갱신 후 한 번 재시도합니다.','A compact OBS dock edits titles, categories and tags. It reads the values back after saving and retries once after refreshing expired credentials.']},
 {name:'Event',date:'2026.10.27 –',repo:'OBSChzzkEvent',body:['로그인된 스튜디오 리모컨에서 브라우저 확장이 팔로우 이벤트를 로컬 OBS로 전달합니다. 중복을 걸러 내고 다른 장면에 있는 동안 알림을 보관합니다. 요청을 받아 OBS 믹서에서 조절하는 알림음을 추가했습니다.','A browser extension forwards follows from a signed-in studio remote to local OBS. It filters duplicates and queues alerts while the source is hidden. Streamer feedback led to audio controls in the OBS mixer.']}],
 links:[['OBSChzzk',github+'TereBin/OBSChzzk'],['Postype','https://www.postype.com/@terebin']]
},
{
 name:'달콤달콤 로먕스',category:1,icon:Clapperboard,tags:['Unity','C#','Twitch IRC'],
 period:'2023.11.04 – 2024.02.16',status:['외주 완료','Delivered'],team:['협업 · 개발 1명','Team · sole developer'],
 role:['개발 전담 · 기획과 스토리 일부 · 라이브 더빙','Sole developer, contributing writer, planner and live voice actor'],ai:manual,
 summary:['시청자 투표로 이야기가 갈리고 스트리머가 실시간으로 연기하는 밸런타인데이 방송용 라이브 노벨입니다.','A live visual novel for Valentine’s Day with audience voting and real-time performances by streamers.'],
 story:[
 ['첫 Unity 프로젝트에서 Twitch SDK 없이 C# TCP로 IRC 채팅을 읽었습니다. 닉네임별로 마지막 투표만 집계하고 남은 시간과 득표율을 표시한 뒤 결과에 따라 장면을 전환했습니다.','For my first Unity project, I parsed Twitch IRC over TCP in C# without a Twitch SDK. I counted the latest vote per viewer, displayed results and time remaining, then loaded the winning scene.'],
 ['VTube Studio의 합방 출력을 Klak Spout으로 Unity에 합성했습니다. 진행자가 모델 위치를 조절하고 대사를 넘기도록 만들고 장면별로 표정, 배경, 소리와 전환 효과를 연결했습니다.','I composited VTube Studio’s group feed in Unity via Klak Spout, gave the host model and dialogue controls, and coordinated expressions, backgrounds, sound and transitions.']],
 outcome:['본편 4개 에피소드에 투표 7회와 엔딩 2개를 구성했습니다. 약 90분 분량으로 한 차례 생방송을 마쳤습니다.','Four episodes, seven votes and two endings went live in a single broadcast with about 90 minutes of gameplay.']
},
{
 name:'event_package',category:3,icon:Monitor,tags:['.NET 7','Windows'],period:'2026.09.21 –',status:ongoing,team:solo,
 role:['현장 기획 · 요구사항 정의 · 기기 테스트 · 배포 및 운영','Field research, requirements, device testing, releases and operations'],
 ai:['AI가 코드 구현과 리팩터링 담당','AI handled coding and refactoring.'],
 summary:['행사 짐보관소의 종이 명부를 고객용 접수 화면과 직원용 보관·수령 화면으로 바꿨습니다.','Replaced paper logs at event storage counters with customer check-in and staff pickup screens.'],
 story:[
 ['종이 명부는 앞사람의 연락처가 보이고 손글씨를 읽기 어려웠습니다. 행사장 노트북을 로컬 서버로 쓰고 iPad에서 고객 입력 화면을 테스트했습니다.','Paper logs exposed previous entries and made handwriting difficult to read. I used the event laptop as a local server and tested customer check-in on an iPad.'],
 ['직원은 입금과 수령을 확인하고 이름이나 연락처로 짐을 찾습니다. 매번 입력하던 분실 카드 번호는 미리 등록해 자동으로 건너뛰고, 요청에 따라 긴 목록의 위아래로 이동하는 버튼을 추가했습니다.','Staff can check payment and pickup status and search by name or contact. Saved exclusions skip lost card numbers automatically. Staff requests led to shortcuts for navigating long lists.']],
 outcome:['코스앤코믹페스티벌과 GT Cosplay Festival에서 사용했습니다. 최대 50개 창구를 설정할 수 있으며 실제 현장에서는 한 창구로 운영했습니다.','Used at Cos & Comic Festival and GT Cosplay Festival. Both ran a single counter, while configuration supports up to 50.'],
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
 name:'NRNR Portfolio',category:4,icon:Globe,tags:['React','GitHub Pages'],period:'2024.02.06 –',status:ongoing,team:['디자이너와 협업','Designer collaboration'],
 role:['웹 개발 · 기능 제안 · 배포 · 유지보수','Web development, feature proposals, deployment and maintenance'],
 ai:['초기 버전 직접 작성 · 2026년 7월 Codex로 리팩터링','I wrote the original site. Codex refactored it in July 2026.'],
 summary:['디자이너의 시안을 바탕으로 작품을 연도와 종류별로 탐색하고 확대해 보는 갤러리를 만들었습니다.','Built a designer’s gallery with year and category filters and enlarged image views.'],
 story:[
 ['디자이너의 분위기를 유지하면서 작품 확대와 무작위 노출을 제안했습니다. 첫 버전은 React와 JavaScript로 작성해 2024년 2월 16일 완성했습니다.','I proposed zoom and randomized ordering while following the designer’s visual direction. I finished the initial React and JavaScript site on February 16, 2024.'],
 ['작품이 늘면서 이미지 로딩을 재검토했습니다. 갤러리와 팝업에 지연 로딩을 적용하고 모바일 메뉴를 가로로 스크롤할 수 있게 했습니다. 기존 60장 제한도 없앴습니다.','As the collection grew, the refactor introduced lazy loading for the gallery and viewer, horizontal mobile navigation and access to the full collection beyond the previous 60-image limit.']],
 outcome:['디자이너의 요청에 따라 연도와 작품을 추가하고 배포합니다. 디자인과 전시 작품의 권리는 디자이너 냐롱냐롱에게 있습니다.','I publish updates as the designer adds work. NyarongNyarong owns the design and artwork.'],
 parts:[{name:'Portfolio · HTML',date:'',body:['같은 디자이너의 별도 포트폴리오는 직접 이미지를 교체하기 쉽도록 정적 HTML을 선택했습니다. Codex가 코드를 전부 작성했고 저는 GitHub Pages에 배포하고 수정 방법을 안내했습니다.','For the designer’s second portfolio I chose static HTML for easy image replacement. Codex wrote all the code. I deployed the site on GitHub Pages and showed the designer how to edit it.']}],
 links:[['NRNR Portfolio','https://nyarongnyarong.github.io/']]
},
{
 name:'세상에 한 획을 그을',category:1,icon:BookOpen,tags:['Unity','C#','Python'],period:'2025.05.08 – 07.17',status:['외주 중단','Halted'],team:['5명 · 개발 1명','5 people · sole developer'],
 role:['Unity 개발 · 치지직 채팅 연동','Unity development and CHZZK chat integration'],ai:manual,
 summary:['치지직 채팅 투표를 받는 라이브 노벨로, 대사를 코드에서 분리해 장면 편집 방식을 개선했습니다.','A chat-driven visual novel with CHZZK voting and editable scene data separate from playback code.'],
 story:[
 ['이전 작품에서는 대사를 고칠 때마다 긴 C# 코드를 찾아야 했습니다. 대사·화자·배경·음향을 ScriptableObject에 모으고 공통 재생기가 읽도록 바꿨습니다.','Editing lines in my earlier novel meant searching long C# files. I moved dialogue, speakers, backgrounds and audio into ScriptableObjects read by a shared player.'],
 ['Twitch IRC 코드를 재사용할 수 없어 Python으로 치지직 Socket.IO 채팅을 수신했습니다. Unity가 표준 출력에서 닉네임과 명령어를 읽어 표를 집계하고 앞선 선택지를 표시합니다.','I replaced Twitch IRC handling with a Python Socket.IO client. Unity reads names and commands from standard output, counts votes and shows the leading choice.']],
 outcome:['투표 입력과 우세 표시까지 구현한 뒤 시나리오 재기획으로 중단됐습니다. 투표 결과에 따른 장면 분기는 연결하지 못했습니다.','Work stopped during a script redesign. Vote collection and the leading-choice display worked, but branching from the vote was unfinished.']
}
]
