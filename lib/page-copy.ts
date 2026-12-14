/**
 * Copy for the standalone pages and the editorial blocks added with them
 * (marquee, manifesto, moment cards, quick-jump rail, floating pill).
 *
 * Kept beside `lib/content.ts` rather than inside it: the home-page copy stays
 * as it is, and everything here is new. `pagesKo` is typed as `typeof pagesEn`,
 * so the two languages cannot drift apart.
 */

const pagesEn = {
  jump: {
    label: 'Index',
    open: 'Jump to',
    sections: 'On this page',
    pages: 'Pages',
    close: 'Close',
  },
  pages: {
    register: 'Register',
    give: 'Give',
    about: 'About',
    archives: 'Archives',
    faq: 'FAQ',
    privacy: 'Privacy',
  },
  marquee: ['JAERIM 2027', 'A call to build for eternity', 'Seoul · Fall 2027', 'Registration opens soon', '영원을 향한 부르심'],
  manifesto: {
    eyebrow: 'Why JAERIM',
    title: 'Four things we will not trade',
    lede: 'A conference can be a lot of things. These are the four we build it around.',
    items: [
      { title: 'Worship', body: 'We gather to stand before God, not to perform for one another.' },
      { title: 'The Word', body: 'Teaching that takes the text seriously, and the listener seriously.' },
      { title: 'Discipleship', body: 'A conference is a beginning: a group, a devotional life, a witness — for a whole year.' },
      { title: 'Mission', body: 'Equipped to build in ordinary places, for a generation we may never meet.' },
    ],
  },
  moments: {
    eyebrow: 'Where to go next',
    title: 'Four ways in',
    items: [
      { title: 'The Call', copy: 'Four chapters, four questions, one word before the weather.', href: '#call' },
      { title: 'Discipleship', copy: 'The year that follows the conference.', href: '#discipleship' },
      { title: 'The Archive', copy: 'Every conference since 2012, in photographs.', href: '/archives' },
      { title: 'Register', copy: 'Leave your email; we write the day it opens.', href: '/register' },
    ],
  },
  pill: { label: 'JAERIM 2027', cta: 'Notify me' },

  register: {
    eyebrow: 'Registration',
    title: 'Register for JAERIM 2027',
    lede: 'Registration opens later this year. Leave your email and the office will write once — the day it opens.',
    statusLabel: 'Status',
    statusValue: 'Not open yet',
    statusNote: 'Opens ahead of Fall 2027. Dates and venue to be announced.',
    facts: [
      { label: 'Dates', value: 'Fall 2027 · to be announced' },
      { label: 'Venue', value: 'To be announced' },
      { label: 'Languages', value: 'Korean & English' },
      { label: 'Who', value: 'Young Adventists, Korea and abroad' },
    ],
    expectTitle: 'What registration will cover',
    expect: [
      'Four days of worship, teaching and small groups.',
      'Live Korean–English interpretation through every session.',
      'A place in a year-long discipleship group after the conference.',
    ],
    expectNote: '2027 rates are not set. The 2026 rates stay in the archive for reference.',
    archiveLink: 'See the 2026 registration and rates',
    formTitle: 'Notify me when registration opens',
    formBody: 'One email, the day registration opens. Nothing else.',
    emailLabel: 'Email address',
    emailPlaceholder: 'your@email.com',
    consentPrefix: 'I agree that JAERIM may keep this address to send me one notice when registration opens, as described in the',
    consentLink: 'Privacy Policy',
    consentSuffix: '.',
    errorEmail: 'Please enter a valid email address.',
    errorConsent: 'Please tick the consent line so we may write to you.',
    errorGeneric: 'That did not go through. Please try again, or write to the office.',
    submit: 'Notify me',
    submitting: 'Sending',
    successTitle: 'You’re on the list',
    successBody: 'We will write to {email} the day registration opens.',
    successNote: 'Nothing else will be sent. To be removed before then, write to the office.',
    again: 'Use a different address',
    receiptLabel: 'Receipt',
    privacyNote: 'Your address is used for this one notice only.',
  },

  give: {
    eyebrow: 'Giving',
    title: 'Give to JAERIM',
    lede: 'Monthly support carries the conference, the year of discipleship that follows it, and the mission after that.',
    monthlyTitle: 'Monthly support',
    monthlyBody:
      'Set a recurring transfer once and it carries the work all year. Every gift, of any size, is received and recorded by the office.',
    accountabilityEyebrow: 'Accountability',
    accountabilityTitle: 'Accountability & reporting',
    accountabilityBody: 'Giving here is handled by named people, not an anonymous form, and the books are reviewed. This is how it works.',
    blocks: [
      {
        title: 'Who holds the account',
        body:
          'Gifts are received into the JAERIM KakaoBank account, held in the name of the conference president, Jaehwa Shim. International wire transfers use the same account.',
      },
      {
        title: 'How gifts are tracked',
        body:
          'The treasurer records each gift as it arrives and reconciles the account every month. The board reviews the accounts.',
      },
      {
        title: 'What is reported',
        body:
          'A written summary of income and spending is prepared for supporters after the conference. The 2027 reporting format is being finalised.',
      },
      {
        title: 'Tax receipts',
        body:
          'JAERIM is not yet registered to issue tax-deductible receipts, so Korean tax receipts for 2027 gifts are not available at this time. This page will be updated when that registration is complete.',
      },
    ],
    treasurerTitle: 'Questions about a gift',
    treasurerBody: 'Write to the conference office and the treasurer will answer — every message about a transfer is answered.',
    treasurerCta: 'Write to the office',
    contactBody: 'Questions about a gift, a receipt, or a transfer — write to the office and it will be answered.',
    registerCta: 'Notify me when registration opens',
  },

  about: {
    eyebrow: 'About',
    title: 'A call to build for eternity',
    lede: 'JAERIM is a gathering of young Adventists who take the long view — hearing the word before the weather, and building what outlasts them.',
    visionEyebrow: 'Vision',
    visionTitle: 'Preparing the Bride for the return of Christ',
    vision: [
      'JAERIM — 재림성회 — began in 2012 as a conference for young Adventists in Korea. Each year it gathers students, workers and missionaries for worship, deep teaching, and a year of walking together afterwards.',
      'The 2027 conference carries the theme A call to build for eternity. Noah heard the word while the sky was still clear and built for a hundred and twenty years before anything happened. That is still the shape of faith: a word, then obedience, then a sign for the generation after us.',
    ],
    leadershipEyebrow: 'Leadership',
    committeeTitle: 'The 2026 committee',
    committeeBody: 'The team that carried the last conference. The 2027 roster is being confirmed.',
    committeeCta: 'See the 2027 leadership',
    registerCta: 'Notify me when registration opens',
  },

  archives: {
    eyebrow: 'Archive',
    title: 'Every year since 2012',
    lede: 'Nine conferences, one thread — a call to live and build for eternity. Choose a year to see its photographs.',
    hint: 'Choose a year',
    photos: 'photos',
    openGallery: 'Open the gallery',
    featured: '2026 · Anchor in Time',
    featuredBody: 'November 6–8, 2026 · Sahmyook University, Seoul.',
    film: 'Watch the 2026 film',
    themeLabel: 'Theme',
    venueLabel: 'Venue & dates',
    pricingLabel: '2026 registration rates',
    pricingNote: '2026 registration is closed. These rates are kept for reference; 2027 registration has not opened.',
    faqLink: '2026 questions, answered',
    registerCta: 'Notify me when registration opens',
    scrollHint: 'Swipe a year sideways to see more photographs.',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered',
    lede: 'What is settled, what is still being confirmed, and where to ask the rest.',
    groups: [
      {
        title: 'Registration',
        items: [
          { q: 'When is JAERIM 2027?', a: 'Fall 2027. The exact dates are still being confirmed and will be announced here and by email to everyone on the notification list.' },
          { q: 'How do I register?', a: 'Registration is not open yet. Leave your email on the register page and the office will write the day it opens.' },
          { q: 'How much will it cost?', a: '2027 rates are not set. For reference, 2026 registration was 50,000–60,000 KRW depending on the month, with a 50,000 KRW add-on for the year-long training programme.' },
          { q: 'Who can come?', a: 'JAERIM gathers young Adventists from Korea and abroad — students, workers and missionaries. If you are not sure whether it is for you, write to the office.' },
        ],
      },
      {
        title: 'The conference',
        items: [
          { q: 'Where will it be held?', a: 'The 2027 venue is to be announced. The 2026 conference was held at Sahmyook University in Seoul.' },
          { q: 'Is it in Korean or English?', a: 'Both. Sessions are held in Korean and English with live interpretation.' },
          { q: 'Is housing included?', a: 'In 2026 we could not accommodate anyone on campus, and hotels were 10–15 minutes away. Housing for 2027 will be confirmed with the venue.' },
          { q: 'What meals are included?', a: 'In 2026 registration included a Friday light snack, Saturday lunch and a Saturday light snack; the campus cafeteria was open to everyone for other meals. 2027 details follow the venue.' },
          { q: 'What happens after the conference?', a: 'Participants join small groups for a year of shared devotional life, witnessing and monthly Zoom follow-ups, and prepare a testimony for the next conference.' },
        ],
      },
      {
        title: 'Giving',
        items: [
          { q: 'How can I give?', a: 'By monthly bank transfer, one-off transfer, or international wire. The account details, the accountability process and the current tax-receipt status are on the give page.' },
          { q: 'Can I get a tax receipt?', a: 'Not yet. JAERIM is not registered to issue tax-deductible receipts, so Korean tax receipts are not available at this time.' },
        ],
      },
    ],
    contactTitle: 'Still have a question?',
    contactBody: 'The conference team answers by email, and in the KakaoTalk open chat.',
    contactCta: 'Write to the office',
    kakaoCta: 'Open the KakaoTalk chat',
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'Privacy Policy',
    updated: 'Last updated 13 December 2026',
    lede: 'This policy covers this website: the registration notification list and enquiries sent to the conference office.',
    sections: [
      {
        title: 'Who we are',
        body: [
          'This site is run by the JAERIM conference office (재림성회), the team that prepares the annual JAERIM conference for young Adventists. For anything in this policy, write to kie.t.japan@gmail.com.',
        ],
      },
      {
        title: 'What this site collects',
        list: [
          'The registration notification list: the email address you type, and the time you submitted it.',
          'Enquiries: if you use the contact form, your name, email address and message are handed to your own email app — this site does not send or store them.',
          'A language preference (EN or 한국어), kept in your browser’s local storage so the site opens in the language you chose.',
        ],
        body: [],
      },
      {
        title: 'Why we hold it, and for how long',
        body: [
          'An email on the notification list is used for one purpose: to tell you when JAERIM 2027 registration opens. It is not used for a newsletter, and it is not sold or shared for marketing.',
          'Addresses are kept until that notice has been sent, and then deleted — earlier if you ask us to.',
        ],
      },
      {
        title: 'Who can see it',
        body: [
          'The conference office team and the people who send the notification. The site is hosted on Vercel, whose servers keep standard request logs; email sent to the office is held by the mail provider we use.',
          'We do not sell your information, and we do not use advertising or analytics cookies on this site.',
        ],
      },
      {
        title: 'Your choices',
        body: [
          'You can ask us for a copy of what we hold about you, ask for a correction, or ask us to delete it. Write to kie.t.japan@gmail.com and we will act on it. You can also simply reply to the notification email and ask to be removed.',
        ],
      },
      {
        title: 'Children',
        body: [
          'The notification list is intended for people aged 14 and over. If you are younger, please ask a parent or guardian to sign up on your behalf.',
        ],
      },
      {
        title: 'Changes',
        body: [
          'If this policy changes, the date at the top of this page changes with it. A change that affects what we do with an address already on the list will be sent to that address before it takes effect.',
        ],
      },
    ],
    contactTitle: 'Contact',
    contactBody: 'For anything about your information — a copy, a correction, or deletion — write to the conference office.',
  },
}

type PageCopy = typeof pagesEn

const pagesKo: PageCopy = {
  jump: {
    label: '인덱스',
    open: '바로가기',
    sections: '이 페이지',
    pages: '페이지',
    close: '닫기',
  },
  pages: {
    register: '등록',
    give: '후원',
    about: '소개',
    archives: '아카이브',
    faq: '자주 묻는 질문',
    privacy: '개인정보',
  },
  marquee: ['재림성회 2027', '영원을 향한 부르심', '서울 · 2027년 가을', '등록 곧 시작', 'A CALL TO BUILD FOR ETERNITY'],
  manifesto: {
    eyebrow: '재림성회인 이유',
    title: '양보하지 않는 네 가지',
    lede: '성회가 담을 수 있는 것은 많습니다. 우리가 중심에 두는 것은 이 네 가지입니다.',
    items: [
      { title: '예배', body: '서로를 위한 공연이 아니라, 하나님 앞에 서기 위해 모입니다.' },
      { title: '말씀', body: '본문을 진지하게, 듣는 사람을 진지하게 대하는 가르침.' },
      { title: '제자훈련', body: '성회는 시작입니다. 한 해 동안 이어지는 소그룹과 경건의 삶, 증인의 삶.' },
      { title: '선교', body: '평범한 자리에서, 우리가 만나지 못할 다음 세대를 위해 짓도록 훈련합니다.' },
    ],
  },
  moments: {
    eyebrow: '다음으로',
    title: '네 갈래 길',
    items: [
      { title: '부르심', copy: '네 장, 네 질문, 날씨보다 먼저 온 한 말씀.', href: '#call' },
      { title: '제자훈련', copy: '성회 뒤에 이어지는 한 해.', href: '#discipleship' },
      { title: '아카이브', copy: '2012년부터의 모든 성회를 사진으로.', href: '/archives' },
      { title: '등록', copy: '이메일을 남기시면 시작되는 날 알려드립니다.', href: '/register' },
    ],
  },
  pill: { label: '재림성회 2027', cta: '알림 받기' },

  register: {
    eyebrow: '등록',
    title: '재림성회 2027 등록',
    lede: '등록은 올해 안에 시작됩니다. 이메일을 남겨 주시면 시작되는 날 사무국에서 한 번 알려드립니다.',
    statusLabel: '상태',
    statusValue: '아직 시작 전',
    statusNote: '2027년 가을 성회에 앞서 시작됩니다. 날짜와 장소는 추후 공지됩니다.',
    facts: [
      { label: '일정', value: '2027년 가을 · 추후 공지' },
      { label: '장소', value: '추후 공지' },
      { label: '언어', value: '한국어 · English' },
      { label: '대상', value: '국내외 청년 재림 신도' },
    ],
    expectTitle: '등록에 포함될 것',
    expect: [
      '예배와 말씀, 소그룹으로 채워지는 나흘.',
      '모든 세션의 한국어–영어 동시 통역.',
      '성회 이후 한 해 동안 이어지는 제자훈련 소그룹.',
    ],
    expectNote: '2027년 등록비는 아직 정해지지 않았습니다. 2026년 등록비는 참고용으로 아카이브에 남아 있습니다.',
    archiveLink: '2026년 등록 안내와 등록비 보기',
    formTitle: '등록이 시작되면 알려주세요',
    formBody: '등록이 시작되는 날, 메일 한 통만 보내드립니다.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'your@email.com',
    consentPrefix: '재림성회가 등록 시작을 알리는 안내 한 통을 보내기 위해 이 이메일 주소를 보관하는 데 동의합니다. 자세한 내용은',
    consentLink: '개인정보 처리방침',
    consentSuffix: '.',
    errorEmail: '올바른 이메일 주소를 입력해 주세요.',
    errorConsent: '안내를 보내드릴 수 있도록 동의 항목을 체크해 주세요.',
    errorGeneric: '전송되지 않았습니다. 다시 시도하시거나 사무국으로 문의해 주세요.',
    submit: '알림 신청',
    submitting: '보내는 중',
    successTitle: '신청되었습니다',
    successBody: '등록이 시작되는 날 {email}로 알려드리겠습니다.',
    successNote: '그 외의 메일은 보내지 않습니다. 그 전에 삭제를 원하시면 사무국으로 알려주세요.',
    again: '다른 주소로 신청',
    receiptLabel: '접수 번호',
    privacyNote: '이 주소는 이 안내 한 통에만 사용됩니다.',
  },

  give: {
    eyebrow: '후원',
    title: '재림성회를 후원합니다',
    lede: '매월의 후원이 성회와 그 뒤에 이어지는 제자훈련, 그리고 그 다음의 선교를 감당합니다.',
    monthlyTitle: '매월 후원',
    monthlyBody: '자동이체를 한 번 등록해 두시면 한 해 내내 함께하게 됩니다. 크고 작은 모든 후원을 사무국이 직접 받아 기록합니다.',
    accountabilityEyebrow: '투명성',
    accountabilityTitle: '회계와 보고',
    accountabilityBody: '후원은 익명의 창구가 아니라 이름이 있는 사람들이 맡아 처리하고, 회계는 이사회가 검토합니다. 방식은 이렇습니다.',
    blocks: [
      {
        title: '계좌 명의',
        body: '후원금은 성회 회장이신 심재화 님 명의의 재림성회 카카오뱅크 계좌로 입금됩니다. 해외 송금도 같은 계좌를 사용합니다.',
      },
      {
        title: '후원금 기록',
        body: '재무가 입금되는 대로 후원 내역을 기록하고 매월 계좌를 대조합니다. 이사회가 회계를 검토합니다.',
      },
      {
        title: '보고',
        body: '성회가 끝난 뒤 후원자께 수입과 지출을 정리한 보고서를 드립니다. 2027년 보고 형식은 준비 중입니다.',
      },
      {
        title: '기부금 영수증',
        body: '재림성회는 아직 기부금 영수증을 발급할 수 있는 단체로 등록되어 있지 않습니다. 따라서 2027년 후원에 대한 국세청 기부금 영수증은 현재 발급되지 않습니다. 등록이 완료되면 이 페이지에서 안내드립니다.',
      },
    ],
    treasurerTitle: '후원에 대해 궁금한 점',
    treasurerBody: '사무국으로 연락 주시면 재무가 답변드립니다. 입금에 관한 문의는 모두 답변드립니다.',
    treasurerCta: '사무국에 문의하기',
    contactBody: '후원금과 영수증, 입금에 관해 궁금한 점은 사무국으로 알려주세요. 모두 답변드립니다.',
    registerCta: '등록이 시작되면 알려주세요',
  },

  about: {
    eyebrow: '소개',
    title: '영원을 향한 부르심',
    lede: '재림성회는 멀리 보는 청년 재림 신도들의 자리입니다. 날씨보다 먼저 온 말씀을 듣고, 자기 이름보다 오래 남을 것을 짓습니다.',
    visionEyebrow: '비전',
    visionTitle: '그리스도의 재림을 위해 신부를 예비합니다',
    vision: [
      '재림성회는 2012년, 한국의 청년 재림 신도들을 위한 성회로 시작했습니다. 해마다 학생과 직장인, 선교사들이 모여 예배와 깊은 말씀, 그리고 성회 뒤에 이어지는 한 해의 동행을 나눕니다.',
      '2027년 성회의 주제는 영원을 향한 부르심입니다. 노아는 하늘이 맑을 때 말씀을 들었고, 아무 일도 일어나지 않는 백이십 년 동안 지었습니다. 믿음의 모양은 지금도 같습니다. 말씀, 그다음 순종, 그리고 우리 뒤 세대를 위한 표적.',
    ],
    leadershipEyebrow: '임원진',
    committeeTitle: '2026년 임원진',
    committeeBody: '지난 성회를 섬긴 팀입니다. 2027년 임원진은 확정 중입니다.',
    committeeCta: '2027년 임원진 보기',
    registerCta: '등록이 시작되면 알려주세요',
  },

  archives: {
    eyebrow: '아카이브',
    title: '2012년부터, 해마다',
    lede: '아홉 번의 성회, 하나의 흐름 — 영원을 향해 살고 짓는 부르심. 연도를 골라 사진을 만나보세요.',
    hint: '연도 선택',
    photos: '장의 사진',
    openGallery: '사진 열기',
    featured: '2026 · 시간 속의 닻',
    featuredBody: '2026년 11월 6–8일 · 삼육대학교, 서울.',
    film: '2026 성회 영상 보기',
    themeLabel: '주제',
    venueLabel: '장소 · 일정',
    pricingLabel: '2026년 등록비',
    pricingNote: '2026년 등록은 마감되었습니다. 아래 금액은 참고용이며 2027년 등록은 아직 시작되지 않았습니다.',
    faqLink: '2026년 자주 묻는 질문',
    registerCta: '등록이 시작되면 알려주세요',
    scrollHint: '연도를 좌우로 넘겨 더 많은 사진을 볼 수 있습니다.',
  },

  faq: {
    eyebrow: '자주 묻는 질문',
    title: '질문에 답합니다',
    lede: '확정된 것, 아직 확정 중인 것, 그리고 나머지를 물어볼 곳.',
    groups: [
      {
        title: '등록',
        items: [
          { q: '재림성회 2027은 언제인가요?', a: '2027년 가을입니다. 정확한 날짜는 확정 중이며, 이 사이트와 알림 신청자 이메일로 가장 먼저 안내드립니다.' },
          { q: '어떻게 등록하나요?', a: '등록은 아직 시작되지 않았습니다. 등록 페이지에서 이메일을 남겨 주시면 시작되는 날 사무국에서 알려드립니다.' },
          { q: '등록비는 얼마인가요?', a: '2027년 등록비는 아직 정해지지 않았습니다. 참고로 2026년에는 시기에 따라 5만–6만 원이었고, 1년 사후 훈련 프로그램은 5만 원이었습니다.' },
          { q: '누가 참석할 수 있나요?', a: '국내외 청년 재림 신도 — 학생과 직장인, 선교사가 함께합니다. 참석이 맞는지 확신이 서지 않는다면 사무국으로 문의해 주세요.' },
        ],
      },
      {
        title: '성회',
        items: [
          { q: '어디에서 열리나요?', a: '2027년 장소는 추후 공지됩니다. 2026년 성회는 서울 삼육대학교에서 열렸습니다.' },
          { q: '한국어인가요, 영어인가요?', a: '둘 다입니다. 세션은 한국어와 영어로 진행되며 동시 통역이 제공됩니다.' },
          { q: '숙박이 제공되나요?', a: '2026년에는 교내 숙박이 제공되지 않았고, 캠퍼스에서 10–15분 거리에 호텔이 있었습니다. 2027년 숙박은 장소와 함께 확정됩니다.' },
          { q: '식사는 어떻게 되나요?', a: '2026년에는 금요일 간식, 안식일 점심, 안식일 간식이 등록비에 포함되었고 그 외 식사는 구내식당에서 구입할 수 있었습니다. 2027년 세부 사항은 장소에 따라 정해집니다.' },
          { q: '성회가 끝난 뒤에는 무엇이 있나요?', a: '참가자들은 소그룹으로 모여 한 해 동안 경건의 삶과 전도를 함께하고 매월 줌으로 만나며, 다음 성회에서 나눌 간증을 준비합니다.' },
        ],
      },
      {
        title: '후원',
        items: [
          { q: '어떻게 후원할 수 있나요?', a: '매월 자동이체, 일시 이체, 해외 송금 모두 가능합니다. 계좌 정보와 회계·보고 방식, 기부금 영수증 현황은 후원 페이지에 있습니다.' },
          { q: '기부금 영수증을 받을 수 있나요?', a: '아직은 어렵습니다. 재림성회는 기부금 영수증 발급 단체로 등록되어 있지 않아 현재 국세청 기부금 영수증은 발급되지 않습니다.' },
        ],
      },
    ],
    contactTitle: '더 궁금한 점이 있으신가요?',
    contactBody: '사무국이 이메일과 카카오톡 오픈채팅으로 답변드립니다.',
    contactCta: '사무국에 메일 보내기',
    kakaoCta: '카카오톡 오픈채팅 열기',
  },

  privacy: {
    eyebrow: '개인정보',
    title: '개인정보 처리방침',
    updated: '최종 수정 2026년 12월 13일',
    lede: '이 방침은 이 웹사이트, 곧 등록 알림 신청과 사무국 문의에 적용됩니다.',
    sections: [
      {
        title: '운영 주체',
        body: [
          '이 사이트는 청년 재림 신도들을 위한 연례 재림성회를 준비하는 재림성회 사무국이 운영합니다. 이 방침에 관한 문의는 kie.t.japan@gmail.com 으로 보내주세요.',
        ],
      },
      {
        title: '수집하는 정보',
        list: [
          '등록 알림 신청: 입력하신 이메일 주소와 신청 시각.',
          '문의: 문의 양식을 사용하시면 이름, 이메일, 문의 내용이 사용자의 메일 앱으로 전달됩니다. 이 사이트는 그 내용을 전송하거나 저장하지 않습니다.',
          '언어 설정(EN 또는 한국어): 선택하신 언어로 사이트가 열리도록 브라우저의 로컬 저장소에 보관합니다.',
        ],
        body: [],
      },
      {
        title: '이용 목적과 보관 기간',
        body: [
          '알림 신청 이메일은 한 가지 목적으로만 사용합니다. 재림성회 2027 등록이 시작될 때 알려드리는 것입니다. 소식지로 쓰지 않고, 판매하거나 마케팅에 제공하지 않습니다.',
          '이메일 주소는 안내를 보낸 뒤 삭제하며, 그 전에 요청하시면 더 일찍 삭제합니다.',
        ],
      },
      {
        title: '열람할 수 있는 사람',
        body: [
          '사무국 팀과 안내 메일을 보내는 담당자입니다. 사이트는 Vercel에 호스팅되며 서버는 일반적인 접속 기록을 남깁니다. 사무국으로 보낸 메일은 사용하는 메일 서비스에 보관됩니다.',
          '개인정보를 판매하지 않으며, 이 사이트에는 광고나 분석 쿠키가 없습니다.',
        ],
      },
      {
        title: '이용자의 권리',
        body: [
          '보관 중인 정보의 사본을 요청하시거나, 정정 또는 삭제를 요청하실 수 있습니다. kie.t.japan@gmail.com 으로 알려주시면 처리하겠습니다. 안내 메일에 회신하여 수신 거부를 요청하셔도 됩니다.',
        ],
      },
      {
        title: '만 14세 미만',
        body: [
          '알림 신청은 만 14세 이상을 대상으로 합니다. 만 14세 미만이라면 보호자가 대신 신청해 주세요.',
        ],
      },
      {
        title: '방침의 변경',
        body: [
          '방침이 바뀌면 이 페이지 위쪽의 날짜가 함께 바뀝니다. 이미 신청된 주소의 이용 방식이 달라지는 변경은 시행 전에 해당 주소로 안내드립니다.',
        ],
      },
    ],
    contactTitle: '문의',
    contactBody: '정보의 사본, 정정, 삭제 등 개인정보에 관한 문의는 사무국으로 보내주세요.',
  },
}

export const pageCopy = { en: pagesEn, ko: pagesKo }
export type PageCopyType = PageCopy
