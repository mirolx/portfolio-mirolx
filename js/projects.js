/* ==========================================================================
   프로젝트 내용은 전부 이 파일에서 관리합니다.
   배열 순서 = 메인 그리드 순서. 카드와 상세 페이지(project.html?id=...)가 함께 바뀝니다.

   id        주소에 쓰이는 이름 (영문 소문자와 - 만)
   size      그리드에서 차지하는 크기 (한 줄 = 6칸)
               large   4칸  사진이 좋은 대표작
               half    3칸
               medium  2칸
               small   2칸, 높이 절반. 사진 없이 글자만 (cover 불필요)
             한 줄이 6칸이 되게 조합하면 빈칸이 없습니다: large+medium, half+half,
             large+small 2개(위아래로 쌓임)
   title     제목. 한/영이 같으면 글자 하나, 다르면 [한국어, 영어]
   summary   카드와 상세 상단의 한 줄 설명 [한국어, 영어]
   cover     카드 이미지 { src, logo }. src가 없으면 "이미지 준비 중" 자리로 표시
             narrow 는 1000px 이하 화면에서 대신 쓸 세로형 이미지 (선택)
             logo: true 는 로고처럼 여백을 두고 가운데 배치 (scale 로 크기 조절).
             로고는 배경이 투명한 png 로 넣어 주세요
   role / org / timeline   상세 왼쪽 정보. 각 줄은 문자열 또는 [한국어, 영어]
   tools     사용한 도구
   link      { url, label }
   context   배경과 한 일. 문단 배열
   process   과정. 문단 배열 (비우면 숨김)
   result    결과. 문단 배열 (비우면 숨김)
   images    상세 이미지 { src, caption, wide }. src가 비어 있으면 자리만 표시
             wide: true 는 가로 전체 폭

   이미지는 pic/projects/<id>/ 폴더에 넣고 경로를 적어 주세요.
   ========================================================================== */
const PROJECTS = [
  {
    id: 'soft-edit-studios',
    size: 'large',
    title: 'The Soft Edit Studios',
    summary: ['미국 시장을 위한 POD Etsy 숍', 'A print-on-demand Etsy shop for the US market'],
    cover: { src: 'pic/softedit-studios-logo.png', logo: true },
    role: [['숍 운영', 'Shop owner'], ['상품 디자인', 'Product design'], ['SEO · 시장 조사', 'SEO & market research']],
    tools: ['Etsy', 'Printify', 'eRank', 'Everbee', 'Kittl'],
    timeline: [['2026.03 — 현재', '2026.03 — Present']],
    link: { url: 'https://thesofteditstudios.etsy.com', label: ['Etsy 숍 보기', 'Visit the shop'] },
    context: [
      ['이커머스 비즈니스를 이해하고 직접 경험하는 것을 목표로, 미국 시장을 타겟으로 한 Etsy 쇼핑몰을 직접 구축하고 성장시켰습니다. 150개 이상의 커스터마이징 가능한 디지털 디자인을 운영하며, 상품 리스팅 전략과 SEO부터 비주얼 제작과 고객 서비스까지 직접 관리합니다.',
       'Built and grew an Etsy shop for the US market to learn e-commerce by running it first-hand. Manages a catalogue of 150+ customisable digital designs, from listing strategy and SEO to visual production and customer service.'],
      ['Printify로 재고 이행을 연동하고, eRank와 Everbee로 시장 조사 및 키워드 최적화를 진행합니다.',
       'Integrates Printify for fulfilment and uses eRank and Everbee for market research and keyword optimisation.'],
      ["담요·다이어리·티셔츠 등 여러 카테고리를 시도한 뒤 디자인으로 차별화할 수 있는 '사진 담요' 니치를 발견했습니다. 아기의 개월 수를 기록하며 사진을 찍는 마일스톤 담요입니다. 이를 중심으로 숍 브랜딩을 재정비했고, 같은 방향성으로 카테고리를 넓혀 경쟁력을 키웠습니다.",
       "After testing several categories (blankets, diaries, t-shirts), found a niche where design could set the shop apart: milestone blankets, used as a backdrop for a baby's monthly photos. Repositioned the shop's branding around it, then expanded into new categories in the same direction."]
    ],
    process: [],
    result: [],
    images: [
      { src: 'pic/projects/soft-edit-studios/banner.jpg', caption: ['재정비한 숍 브랜딩', 'The shop after rebranding'], wide: true },
      { src: 'pic/projects/soft-edit-studios/journal.jpg', caption: ['초기에 시도한 다이어리', 'A journal from the early category tests'] },
      { src: 'pic/projects/soft-edit-studios/camping-milestone.jpg', caption: ['개월 수를 표시하며 사진을 찍는 마일스톤 담요', 'A milestone blanket for monthly baby photos'] },
      { src: 'pic/projects/soft-edit-studios/medieval-woven.jpg', caption: ['패치워크 스타일의 직조 담요', 'A patchwork-style woven blanket'] },
      { src: 'pic/projects/soft-edit-studios/woven-detail.jpg', caption: ['직조 담요의 질감', 'Woven texture up close'] }
    ]
  },
  {
    id: 'y-cert',
    size: 'medium',
    title: ['Y-CERT 홍보부장', 'Y-CERT PR Director'],
    summary: ['사이버보안 동아리의 브랜드 리프레시', 'A brand refresh for a cybersecurity club'],
    cover: { src: 'pic/projects/y-cert/logo.png', logo: true, scale: 1.7 },
    role: [['홍보부장', 'PR Director'], ['브랜드 아이덴티티', 'Brand identity'], ['로고 디자인', 'Logo design'], ['카드뉴스', 'Card news']],
    org: [['연세대학교 미래캠퍼스', 'Yonsei University, Mirae Campus']],
    tools: ['Figma', 'Canva'],
    timeline: [],
    context: [
      ['연세대학교 사이버보안 동아리 Y-CERT의 홍보 및 시각 커뮤니케이션을 총괄했습니다.',
       "Directed public relations and visual communications for Y-CERT, Yonsei University's cybersecurity club."],
      ['로고 리디자인을 포함한 전면적인 브랜드 아이덴티티 리프레시를 이끌었고, 동아리 행사 및 신입 모집을 위한 카드뉴스와 홍보물을 제작했습니다.',
       'Led a full brand identity refresh, including a logo redesign, and produced card news and promotional materials for club events and recruitment campaigns.']
    ],
    process: [],
    result: [],
    images: [
      { src: 'pic/projects/y-cert/logo-before.png', caption: ['리디자인 전 로고', 'Logo before the redesign'] },
      { src: 'pic/projects/y-cert/logo-after.png', caption: ['리디자인 후 로고', 'Logo after the redesign'] }
    ]
  },
  {
    id: 'sw-student-council',
    size: 'small',
    title: ['소프트웨어학부 학생회', 'SW Student Council'],
    summary: ['학과 행사와 채널을 위한 콘텐츠 제작', 'Content for department events and channels'],
    role: [['홍보부원', 'PR team member'], ['카드뉴스 작성', 'Card news writing'], ['홍보물 제작', 'Promotional materials']],
    org: [['연세대학교 미래캠퍼스', 'Yonsei University, Mirae Campus']],
    tools: [],
    timeline: [],
    context: [
      ['소프트웨어학부 학생회 홍보부원으로 활동했습니다. 학과 행사, 워크숍, 학생 커뮤니케이션 전반의 카드뉴스 콘텐츠 내용 작성과 프레젠테이션 제작, 홍보물 제작에 참여했습니다.',
       "Served as a member of the Public Relations team for the Software Engineering Student Council. Contributed to writing card news content and producing presentations and promotional materials for department events, workshops, and student communications."]
    ],
    process: [],
    result: [],
    images: []
  },
  {
    id: 'camp-half-blood',
    size: 'large',
    title: 'Camp Half-Blood',
    summary: ['책 속 캠프를 브라우저 3D 세계로', 'A fictional camp as a 3D world in the browser'],
    cover: { src: 'pic/projects/camp-half-blood/cover.jpg' },
    role: [['팬 프로젝트', 'Fan project']],
    tools: ['three.js', 'Blender', 'JavaScript', 'Vite'],
    timeline: ['2026.11'],
    link: { url: 'https://camp-halfblood.vercel.app', label: ['캠프 들어가기', 'Enter the camp'] },
    context: [
      ['퍼시 잭슨 시리즈의 오랜 팬으로서, 책을 읽으며 상상만 하던 캠프 하프블러드를 브라우저 속 3D 세계로 직접 만든 팬 프로젝트입니다.',
       'A fan project born from years of loving the Percy Jackson series, turning the Camp Half-Blood I had only imagined while reading into a 3D world in the browser.'],
      ['12문항 캐빈 테스트로 11개 캐빈 가운데 부모 신이 정해지고, 인정 장면을 거쳐 내 캐빈에서 시작하는 캠프의 하루(새벽부터 캠프파이어까지 6개 장면, 약 10분)를 지켜봅니다.',
       'A 12-question cabin quiz picks your godly parent from 11 cabins, and after the claiming you watch a day at camp unfold from your own cabin: 6 scenes from dawn to campfire, about 10 minutes.']
    ],
    process: [],
    result: [],
    images: [
      { src: 'pic/projects/camp-half-blood/overview.jpg', caption: ['캠프 전경', 'The camp from above'], wide: true },
      { src: 'pic/projects/camp-half-blood/quiz.jpg', caption: ['부모 신을 정하는 12문항 캐빈 테스트', 'The 12-question cabin quiz'] },
      { src: 'pic/projects/camp-half-blood/claiming.jpg', caption: ['신의 상징이 머리 위에 떠오르는 인정 장면', 'Claimed: the god’s symbol appears overhead'] },
      { src: 'pic/projects/camp-half-blood/training.jpg', caption: ['훈련장의 활쏘기', 'Archery at the training ground'] },
      { src: 'pic/projects/camp-half-blood/pegasus.jpg', caption: ['페가수스를 타고 나는 캠퍼', 'A camper in flight on a pegasus'] },
      { src: 'pic/projects/camp-half-blood/dinner.jpg', caption: ['해 질 녘 식당에서의 저녁', 'Dinner at the pavilion at sunset'] },
      { src: 'pic/projects/camp-half-blood/campfire.jpg', caption: ['하루를 마무리하는 캠프파이어', 'The campfire that ends the day'] }
    ]
  },
  {
    id: 'ai-content-evaluator',
    size: 'small',
    title: ['AI 콘텐츠 평가자', 'AI Content Evaluator'],
    summary: ['한국어와 영어로 AI 응답의 품질을 평가', 'Bilingual quality evaluation of AI responses'],
    role: [['프리랜서 평가자', 'Freelance evaluator']],
    org: ['DataAnnotation.tech', 'Outlier', ['원격 근무', 'Remote']],
    tools: [],
    timeline: ['2026.06 — 2026.09'],
    context: [
      ['DataAnnotation과 Outlier에서 한·영 이중언어 평가자로 일하며, 대규모 언어 모델 학습에 쓰이는 AI 응답의 품질을 평가하고 개선했습니다. 선별적 심사 과정을 거쳐 합류했습니다.',
       'Worked as a bilingual Korean–English evaluator for DataAnnotation and Outlier, evaluating and refining AI responses used to train large language models. Joined through a selective screening process.'],
      ['각 회사가 요구하는 평가 기준에 맞춰 응답을 검토하고, 왜 그렇게 판단했는지를 설명하는 근거(rationale)를 작성했습니다.',
       'Reviewed responses against the criteria each company set, and wrote rationales explaining the reasoning behind each judgement.'],
      ['이 과정에서 AI가 사실이 아닌 내용을 그럴듯하게 지어낼 수 있다는 것(hallucination)을 직접 확인했습니다. 반대로 모델이 틀린 답을 하도록 일부러 유도하는 프롬프트를 작성하는 과제에서는 여러 번 시도하고도 끝내 틀리게 만들지 못했고, 모델의 빠른 성장 속도와 완성도를 체감했습니다.',
       'Saw first-hand how AI can hallucinate and be wrong in a convincing way. On a task to write prompts that would lead a model into a wrong answer, repeated attempts ended without success, which made clear how capable these models have become and how fast they are improving.']
    ],
    process: [],
    result: [],
    images: []
  },
  {
    id: 'softeditools',
    size: 'half',
    title: 'SoftEdiTools',
    summary: ['11가지 기능을 담은 온라인 유틸리티 모음', 'Eleven simple online tools in one place'],
    cover: { src: 'pic/projects/softeditools/cover.jpg' },
    role: [['1인 프로젝트', 'Solo project'], ['기획 · 구현', 'Planning & build'], ['배포 · SEO', 'Launch & SEO']],
    tools: ['Claude Code', 'Vercel'],
    timeline: ['2026'],
    link: { url: 'https://softeditools.com', label: ['사이트 보기', 'Visit site'] },
    context: [
      ['웹개발과 퍼블리싱의 전과정을 경험하는 것을 목표로 하며 AI 어시스턴트(Claude Code)와의 협업을 통해 아이디어를 빠르게 MVP로 구현한 1인 유틸리티 SaaS 프로젝트입니다. 11가지 유틸리티 기능을 기획·구현하고, Vercel을 통한 배포와 도메인 연결, SEO 설정까지 웹서비스 런칭 과정을 직접 수행했습니다.',
       'A solo utility SaaS project, set up to experience the full process of web development and publishing, and taken quickly from idea to MVP in collaboration with an AI assistant (Claude Code). Planned and implemented 11 utility features, and handled the launch end to end: deployment on Vercel, domain connection and SEO setup.']
    ],
    process: [],
    result: [],
    images: [
      { src: 'pic/projects/softeditools/home.jpg', caption: ['11가지 도구를 모은 메인 화면', 'Home, with all 11 tools'], wide: true },
      { src: 'pic/projects/softeditools/palette-finder.jpg', caption: ['이미지에서 색을 뽑아주는 팔레트 도구', 'Palette Finder pulls colours from an image'] },
      { src: 'pic/projects/softeditools/word-counter.jpg', caption: ['입력하는 대로 세어주는 단어 수 세기', 'Word Counter updates as you type'] },
      { src: 'pic/projects/softeditools/unit-converter.jpg', caption: ['단위 변환기', 'Unit Converter'] },
      { src: 'pic/projects/softeditools/mobile.jpg', caption: ['모바일 화면', 'On mobile'] }
    ]
  },
  {
    id: 'creator-dashboard',
    size: 'half',
    title: 'Creator Dashboard',
    summary: ['콘텐츠 기획부터 업로드까지 한곳에서', 'From content idea to upload in one place'],
    cover: { src: 'pic/projects/creator-dashboard/cover.jpg' },
    role: [['1인 프로젝트', 'Solo project'], ['기획 · 구현', 'Planning & build']],
    tools: ['Next.js', 'React', 'TypeScript', 'Supabase', 'YouTube Data API'],
    timeline: ['2026'],
    link: { url: 'https://content-dashboard1.vercel.app', label: ['사이트 보기', 'Visit site'] },
    context: [
      ['유튜브·인스타그램 콘텐츠 기획과 일정 관리를 노션으로 하다가, 필요에 맞춰 AI와 협업해 직접 만든 올인원 크리에이터 워크플로우 대시보드입니다.',
       'An all-in-one creator workflow dashboard, built in collaboration with AI after outgrowing Notion for YouTube and Instagram content planning.'],
      ['아이디어부터 게시까지 5단계로 관리하는 콘텐츠 파이프라인과 월간 캘린더, 체크리스트, YouTube Data API 기반 트렌드 추천, 아이디어 보관, Notion 연동을 하나로 통합했습니다.',
       'Combines a five-stage content pipeline from idea to published, a monthly calendar, checklists, YouTube Data API-based trend recommendations, idea storage and Notion sync in a single tool.'],
      ['파이프라인에 만든 프로젝트는 버튼 한 번으로 Notion 콘텐츠 DB에 페이지를 만들 수 있고, 이후 대시보드에서 제목·단계·날짜를 바꾸면 Notion에도 자동으로 반영되는 단방향 연동을 구현했습니다.',
       'Built a one-way Notion sync: one click turns a pipeline project into a page in a Notion content database, and later changes to its title, stage or dates in the dashboard carry over to Notion automatically.']
    ],
    process: [],
    result: [],
    images: [
      { src: 'pic/projects/creator-dashboard/home.jpg', caption: ['이번 주 일정과 체크리스트, 단계별 진행 상황을 모은 홈 (화면 속 콘텐츠는 예시)', 'Home: this week, a checklist and progress by stage (sample content shown)'], wide: true },
      { src: 'pic/projects/creator-dashboard/pipeline.jpg', caption: ['아이디어부터 게시까지 5단계 파이프라인', 'A five-stage pipeline from idea to published'] },
      { src: 'pic/projects/creator-dashboard/calendar.jpg', caption: ['촬영·편집·업로드 날짜를 한눈에 보는 캘린더', 'Calendar of shoot, edit and upload dates'] },
      { src: 'pic/projects/creator-dashboard/explore.jpg', caption: ['트렌드 추천과 고정한 아이디어, 빠른 메모', 'Trend recommendations, pinned ideas and quick notes'] },
      { src: 'pic/projects/creator-dashboard/mobile.jpg', caption: ['모바일 화면', 'On mobile'] }
    ]
  },
  {
    id: 'prize-pilot',
    size: 'large',
    title: 'Prize Pilot',
    summary: ['공모전 수집, 관리 대시보드', 'A dashboard for collecting and managing contests'],
    cover: { src: 'pic/projects/prize-pilot/cover.jpg', narrow: 'pic/projects/prize-pilot/cover-narrow.jpg' },
    role: [['1인 프로젝트', 'Solo project'], ['기획 · 구현', 'Planning & build']],
    tools: ['Python', 'Next.js', 'Supabase', 'Claude API', 'GitHub Actions'],
    timeline: ['2026.11'],
    context: [
      ['Python 크롤러로 위비티·씽굿·링커리어·요즘것들·연세대 미래캠퍼스 공지 5곳의 공모전을 GitHub Actions로 주 1회 자동 수집하고, 여러 사이트에 중복 게시된 공모전을 하나로 병합합니다.',
       'A Python crawler collects contests from 5 sources (Wevity, ThinkContest, Linkareer, Allforyoung, Yonsei Mirae notices) once a week via GitHub Actions, merging duplicates posted across sites.'],
      ['참가 대상, 분야, 상금 종류 같은 조건을 설정해 관련이 적은 공모전은 제외하고 크롤링할 수 있습니다.',
       'Conditions such as eligibility, category and prize type can be set so the crawler skips less relevant contests.']
    ],
    process: [],
    result: [],
    images: [
      { src: 'pic/projects/prize-pilot/home.jpg', caption: ['진행 중인 공모전의 기대 상금과 마감을 모은 홈 (화면 속 공모전은 예시)', 'Home: expected prize value and upcoming deadlines (sample contests shown)'], wide: true },
      { src: 'pic/projects/prize-pilot/explore.jpg', caption: ['시간당 기대 상금 순으로 등급을 매긴 공모전 목록', 'Contests graded and ranked by expected prize per hour'] },
      { src: 'pic/projects/prize-pilot/pipeline.jpg', caption: ['도전 결정부터 접수까지 단계별로 보는 파이프라인', 'Pipeline from decision to submission'] }
    ]
  },
  {
    id: 'mcgill-exchange',
    size: 'medium',
    title: ['맥길 대학교 교환학생', 'McGill University Exchange'],
    summary: ['몬트리올에서 보낸 소프트웨어 공학 교환 학기', 'A software engineering semester in Montreal'],
    cover: { src: 'pic/projects/mcgill-exchange/logo.png', logo: true, scale: 1.3 },
    role: [['교환학생', 'Exchange student']],
    org: [['맥길 대학교', 'McGill University'], ['캐나다 몬트리올', 'Montreal, Canada']],
    tools: [],
    timeline: ['2025.12 — 2026.04'],
    context: [
      ['캐나다 몬트리올의 맥길 대학교 교환학생 프로그램에 참가했습니다. 소프트웨어 공학 수업에서 다양한 국제적 관점과 교류하며 이중 언어 다문화 도시에서의 일상을 경험하고 기술적 역량과 문화적 감각을 함께 넓혔습니다.',
       'Participated in an academic exchange at McGill University in Montreal, Canada. Engaged with diverse international perspectives in software engineering coursework while navigating daily life in a bilingual, multicultural city, broadening both technical knowledge and cultural fluency.']
    ],
    process: [],
    result: [],
    images: []
  }
];
