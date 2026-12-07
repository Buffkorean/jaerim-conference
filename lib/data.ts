// Auto-generated from the JAERIM 2026 site (jaerim2026.base44.app).

export type Speaker = {
  name: string; title: string; origin: string; initials: string; photo: string;
  topic: string; bio: string; sessions: string[];
  color?: string; plenaries?: string[]; plenaryNotes?: { title: string; desc: string }[];
  subtitle?: string; translationNote?: string;
};

export type Person = { role: string; name: string; affiliation: string; initials: string; photo: string; bio?: string; color?: string }
export type Translator = { name: string; affiliation: string; photo: string; bio?: string; initials?: string; color?: string }
export type ArchivePhoto = { src: string; caption: string }
export type ArchiveYear = { year: number; theme: string; verse: string; photos: ArchivePhoto[] }
export type PressLink = { title: string; subtitle: string; url: string }
export type ScheduleDay = { day: string; date: string; events: { time: string; label: string }[] }
export type FaqItem = { q: string; a: string }

export const speakers: Speaker[] = [
  {
    "name": "Johnny Henderson",
    "title": "VP of Evangelism for Streams of Light",
    "origin": "United States",
    "initials": "JH",
    "color": "bg-[#050B1A]",
    "topic": "Anchored in Hope & Anchored for Mission",
    "bio": "Johnny Henderson serves as the VP of Evangelism for Streams of Light, a Seventh-day Adventist supporting ministry devoted to spreading the three angels' messages and equipping believers for evangelism.",
    "plenaries": [
      "Friday — Anchored in Hope",
      "Sunday — Anchored for Mission"
    ],
    "plenaryNotes": [
      {
        "title": "Friday — Anchored in Hope",
        "desc": "A focused message on the hope we have in Christ and what it truly means to live with that hope at the center of our lives. Johnny explores how biblical hope is more than optimism — it is a confident assurance rooted in who Christ is, what He has done, and what He has promised. We'll look at how that hope gives stability in uncertainty, strength in difficulty, peace in the midst of storms, and purpose for the future. The central emphasis: when Christ is our Anchor, we are not easily moved by circumstances, fear, disappointment, or the instability of the world around us."
      },
      {
        "title": "Sunday — Anchored for Mission",
        "desc": "A practical and challenging message on the importance of missionary work and the call to go above and beyond in fulfilling the Great Commission. This talk connects how being anchored in Christ gives us the stability, courage, and purpose needed for mission, while also walking through real-life case studies, testimonies, and practical examples of what committed missionary work can accomplish."
      }
    ],
    "sessions": [],
    "photo": "/images/speakers/johnny-henderson.jpg"
  },
  {
    "name": "Dosung Kim",
    "title": "OCI Field VP for South America and Northern Asia Pacific Division",
    "origin": "South Korea",
    "initials": "DK",
    "color": "bg-[#0f2d1a]",
    "topic": "",
    "bio": "Dosung Kim serves as the OCI Field VP for South America and the Northern Asia Pacific Division, supporting self-supporting outpost centers and ministries across both regions.",
    "plenaries": [],
    "sessions": [],
    "photo": "/images/speakers/dosung-kim.jpg"
  },
  {
    "name": "Steve Dickman",
    "title": "President of Outpost Centers International",
    "origin": "United States",
    "initials": "SD",
    "color": "bg-[#3d2e0f]",
    "topic": "The Battle is Real",
    "bio": "Steve Dickman serves as the President of Outpost Centers International (OCI), a Seventh-day Adventist supporting ministry that networks and resources self-supporting outreach centers around the world.",
    "plenaries": [],
    "sessions": [
      "Anchored in Your True Identity (identity brings hope)",
      "Anchored Under Pressure (staying faithful)",
      "Anchored and Ready (sent to the storm)"
    ],
    "photo": "/images/speakers/steve-dickman.jpg"
  },
  {
    "name": "Linus Wee",
    "title": "Music Director of Loud Voice (YouTube Channel)",
    "origin": "Singapore",
    "initials": "L",
    "color": "bg-[#2d1a40]",
    "topic": "The Potency of Uplifting Music",
    "subtitle": "Strategic step by step for spreading love in the midst of hate",
    "bio": "Linus is a music YouTuber from Singapore and is currently doing missionary work from Malaysia - with a heart for using uplifting music as a vehicle for spreading love and truth in a world saturated with harmful content.",
    "plenaries": [],
    "sessions": [
      "Godly Music? Says Who?",
      "Your Feelings Have a Soundtrack",
      "Choosing Music Like a Pro",
      "No Gear? No People? No Problem"
    ],
    "photo": "/images/speakers/linus-wee.jpg"
  },
  {
    "name": "Min Kim",
    "title": "Overseas Sales Dept. Head — Sahmyook Food",
    "origin": "South Korea",
    "translationNote": "Session will be in Korean with English translation provided.",
    "initials": "MK",
    "color": "bg-[#1a3340]",
    "topic": "Ordinary Footsteps, Extraordinary Providence",
    "subtitle": "",
    "bio": "Min Kim heads the Overseas Sales Department at Sahmyook Food, bringing hands-on experience in international business and a faith-driven approach to benevolent commerce.",
    "plenaries": [],
    "sessions": [
      "Session 1: God's Providence in the Unexpected",
      "Session 2: Uncompromising Excellence: Standing Firm in the World",
      "Session 3: The Grit Behind the Glamour: Surviving 100 Rejections",
      "Session 4: Beautifully Rerouted: How Every Detour Works for Good"
    ],
    "photo": "/images/speakers/min-kim.jpg"
  },
  {
    "name": "Jonathan Hill",
    "title": "American Missionary in Thailand",
    "origin": "USA → Thailand",
    "initials": "JH",
    "color": "bg-[#3d2e0f]",
    "topic": "The Life You Were Created For",
    "subtitle": "Finding the True Meaning of Life in a World of Emptiness",
    "bio": "Jonathan Hill and his wife Hannah are videographers for Jesus for Asia. They live in Thailand and travel and capture stories of how God is working in Southeast Asia. They are also church planting in one of the least reached areas of Thailand and they tutor English there as well. They have found that a life of service isn't always easy but it's far more rewarding than chasing the fleeting pleasures of this world.",
    "plenaries": [],
    "sessions": [
      "Seminar 1: What is Your Purpose in Life?",
      "Seminar 2: The Foundation of Effective Service",
      "Seminar 3: Working Together With Christ",
      "Seminar 4: The Greatest Joy — Now and Forever"
    ],
    "photo": "/images/speakers/jonathan-hill.jpg"
  },
  {
    "name": "Chris Yeon (연재홍)",
    "title": "Farmer",
    "origin": "South Korea",
    "translationNote": "Session will be in Korean with English translation provided.",
    "initials": "CY",
    "color": "bg-[#1a2d1a]",
    "topic": "마지막 시대, 우리는 어디에서 살아야 하는가",
    "subtitle": "Where Should We Live in the Last Days?",
    "bio": "Chris Yeon is a living witness of country living, having spent over 10 years practicing a self-sufficient rural lifestyle in Hoengseong, Gangwon Province, Korea — not from theory, but from the soil itself: planting seeds, living through seasons, and experiencing the restoring power of simple, God-directed life.",
    "plenaries": [],
    "sessions": [
      "1강: 도시를 떠나야 하는 이유를 우리는 알고 있는가",
      "2강: 나는 시골을 좋아해서 온 사람이 아니다",
      "3강: 시골은 어떤 삶인가 (환상과 현실)",
      "4강: 우리는 선택할 수 있는가, 아니면 준비해야 하는가"
    ],
    "photo": "/images/speakers/chris-yeon.jpg"
  },
  {
    "name": "Sebastien Teh",
    "title": "Natural Health Practitioner",
    "origin": "Malaysia",
    "initials": "S",
    "color": "bg-[#0f2d1a]",
    "topic": "Pain Management",
    "subtitle": "Natural approaches to physical restoration and healing",
    "bio": "Sebastien is a Malaysian natural health practitioner dedicated to helping people find relief and restoration through hands-on natural therapies. His seminars are practical, accessible, and transformative.",
    "plenaries": [],
    "sessions": [
      "1. Bone Alignment for the Spine — Neck, Shoulder, Back, Knee & Ankle",
      "2. Head Therapy — Sleep, Stress & Headaches",
      "3. Abdominal Therapy — Digestive and Elimination Problems",
      "4. Eyesight, Sinus and Hearing Disorders"
    ],
    "photo": "/images/speakers/sebastien-teh.jpg"
  }
];

export const committee: Person[] = [
  {
    "role": "President",
    "name": "Jaehwa Shim",
    "affiliation": "GP ShimveLily Institute Director",
    "bio": "Jaehwa Shim has served as the president of JAERIM and has been instrumental in building this ministry into an international movement. His vision is to see every young Adventist equipped for mission.",
    "initials": "JS",
    "color": "bg-[#050B1A]",
    "photo": "/images/committee/jaehwa-shim.jpg"
  },
  {
    "role": "General Vice President",
    "name": "Handel Smith",
    "affiliation": "Eden Valley Lifestyle Center Media Director (USA)",
    "bio": "Handel brings extensive experience in media ministry and health evangelism from his work at Eden Valley. He supports JAERIM's vision for international reach.",
    "initials": "HS",
    "color": "bg-[#3d2e0f]",
    "photo": "/images/committee/handel-smith.jpg"
  },
  {
    "role": "VP of Programming",
    "name": "Joshua Lee",
    "affiliation": "",
    "bio": "Joshua Lee oversees the conference programming, ensuring each session is intentional, Spirit-led, and practically equips attendees for mission.",
    "initials": "JL",
    "color": "bg-[#0f2d1a]",
    "photo": ""
  },
  {
    "role": "VP of Evangelism",
    "name": "Daeil Youn",
    "affiliation": "",
    "bio": "Daeil Youn leads JAERIM's evangelism efforts, equipping attendees to share their faith and put their training into action.",
    "initials": "DY",
    "color": "bg-[#40200f]",
    "photo": "/images/committee/daeil-youn.jpg"
  },
  {
    "role": "Treasurer / VP of Logistics",
    "name": "Kie",
    "affiliation": "GP ShimveLily Institute Teacher",
    "bio": "Kie oversees all conference logistics and financial management, ensuring smooth operations and good stewardship of resources.",
    "initials": "Ki",
    "color": "bg-[#1a0f2d]",
    "photo": "/images/committee/kie.jpg"
  },
  {
    "role": "VP of Marketing",
    "name": "Timmy Bang",
    "affiliation": "Speak Success English Director",
    "bio": "Timmy Bang leads JAERIM's evangelism efforts through public speaking training and outreach initiatives. His Speak Success ministry equips believers to share their faith effectively.",
    "initials": "TB",
    "color": "bg-[#0f2d2d]",
    "photo": "/images/committee/timmy-bang.jpg"
  }
];

export const translators: Translator[] = [
  {
    "name": "SeoYeong Kwon",
    "affiliation": "Translator",
    "bio": "SeoYeong Kwon serves as a translator for the JAERIM Conference team, helping bridge language and culture for attendees.",
    "initials": "SK",
    "color": "bg-[#1a2a3a]",
    "photo": "/images/translators/seoyeong-kwon.jpg"
  },
  {
    "name": "Kwangyu Kim",
    "affiliation": "Translator",
    "bio": "Kwangyu Kim serves as a translator for the JAERIM Conference team, helping bridge language and culture for attendees.",
    "initials": "KK",
    "color": "bg-[#2a3a1a]",
    "photo": "/images/translators/kwangyu-kim.jpg"
  },
  {
    "name": "Cheonga Kim",
    "affiliation": "Translator",
    "bio": "Cheonga Kim serves as a translator for the JAERIM Conference team, helping bridge language and culture for attendees.",
    "initials": "CK",
    "color": "bg-[#3a1a2a]",
    "photo": "/images/translators/cheonga-kim.jpg"
  },
  {
    "name": "Juhyun Park",
    "affiliation": "Assistant Professor, Hankuk University of Foreign Studies",
    "bio": "Juhyun Park serves as an official translator for the plenary sessions, bringing her expertise as an Assistant Professor at Hankuk University of Foreign Studies to bridge language and culture for attendees.",
    "initials": "JP",
    "color": "bg-[#1a1a2d]",
    "photo": "/images/translators/juhyun-park.jpg"
  },
  {
    "name": "Park Eunchan",
    "affiliation": "Translator",
    "bio": "Park Eunchan serves as a translator for the JAERIM Conference team, helping bridge language and culture for attendees.",
    "initials": "PE",
    "color": "bg-[#F5F5DC]",
    "photo": "/images/translators/park-eunchan.jpg"
  },
  {
    "name": "Hayeon Lee (Eva Lee)",
    "affiliation": "Translator",
    "bio": "Hayeon Lee serves as a translator for the JAERIM Conference team, helping bridge language and culture for attendees.",
    "initials": "HL",
    "color": "bg-[#1a2a3a]",
    "photo": "/images/translators/hayeon-lee.jpg"
  }
];

export const archiveYears: ArchiveYear[] = [
  {
    "year": 2012,
    "theme": "JAERIM 2012 — Repentance",
    "verse": "I will arise and go to my Father. — Luke 15:18",
    "photos": [
      {
        "src": "/images/archive/2012/01-94e33d0aa.jpg",
        "caption": "2012 JAERIM Conference Poster — Repentance"
      },
      {
        "src": "/images/archive/2012/02-2d7bf81cc.jpg",
        "caption": "2012 JAERIM Mission Trip to India"
      },
      {
        "src": "/images/archive/2012/03-04602a4a8.jpg",
        "caption": "2012 JAERIM Mission Trip to India"
      },
      {
        "src": "/images/archive/2012/04-f32c8116d.jpg",
        "caption": "2012 JAERIM India mission trip crew visiting a family"
      },
      {
        "src": "/images/archive/2012/05-5403b8fd7.jpg",
        "caption": "JAERIM 2012 Outreach with Weimar Academy students and teachers"
      },
      {
        "src": "/images/archive/2012/06-a20fafe8e.jpg",
        "caption": "JAERIM 2012 Volunteers"
      },
      {
        "src": "/images/archive/2012/07-47bf79c2b-kakaotalk-20260308-235311178-16.jpg",
        "caption": "2012 mission trip to India"
      },
      {
        "src": "/images/archive/2012/08-5368b1d11-kakaotalk-20260308-235311178-05.jpg",
        "caption": "2012 JAERIM Organizing Committee Members"
      }
    ]
  },
  {
    "year": 2013,
    "theme": "JAERIM 2013 — Live by Faith",
    "verse": "",
    "photos": [
      {
        "src": "/images/archive/2013/01-4034da12e.jpg",
        "caption": "2013 JAERIM Conference Poster"
      },
      {
        "src": "/images/archive/2013/02-c1a27aeff.jpg",
        "caption": "2013 JAERIM Conference Programme"
      },
      {
        "src": "/images/archive/2013/03-427977875.jpg",
        "caption": "2013 JAERIM Conference Volunteers"
      }
    ]
  },
  {
    "year": 2014,
    "theme": "JAERIM Conference 2014",
    "verse": "",
    "photos": [
      {
        "src": "/images/archive/2014/01-4fa89a2ee.jpg",
        "caption": "2014 JAERIM Seminar"
      },
      {
        "src": "/images/archive/2014/02-41ccc4181-kakaotalk-20260308-235311178-18.jpg",
        "caption": "Hike with JAERIM leaders"
      }
    ]
  },
  {
    "year": 2016,
    "theme": "JAERIM 2016 — One in Christ",
    "verse": "That they all may be one. — John 17:21",
    "photos": [
      {
        "src": "/images/archive/2016/01-67ab6e0ff.jpg",
        "caption": "2016 JAERIM Conference Poster — One in Christ"
      },
      {
        "src": "/images/archive/2016/02-44a327c9a.jpg",
        "caption": "2016 JAERIM Conference Organizing Committee"
      },
      {
        "src": "/images/archive/2016/03-2511231db-kakaotalk-20260308-235406323-04.jpg",
        "caption": "2016 JAERIM Conference poster"
      },
      {
        "src": "/images/archive/2016/04-de73c4859-kakaotalk-20260308-235311178-07.jpg",
        "caption": "JAERIM Conference small group study"
      }
    ]
  },
  {
    "year": 2017,
    "theme": "JAERIM 2017 — Theater of Grace",
    "verse": "We are made a spectacle unto the world. — 1 Cor 4:9",
    "photos": [
      {
        "src": "/images/archive/2017/01-e0c7bdd1b.jpg",
        "caption": "2017 JAERIM Conference Poster — Theater of Grace"
      },
      {
        "src": "/images/archive/2017/02-e8d5fafc6.jpg",
        "caption": "JAERIM 2017 — Mission trip to the Philippines"
      },
      {
        "src": "/images/archive/2017/03-7213999f7.jpg",
        "caption": "2017 JAERIM Conference Organizing Committee"
      },
      {
        "src": "/images/archive/2017/04-0ebcfc05d-kakaotalk-20260308-235311178-21.jpg",
        "caption": "Mission trip to China"
      }
    ]
  },
  {
    "year": 2018,
    "theme": "JAERIM 2018 — Fishers of Men",
    "verse": "Follow me, and I will make you fishers of men. — Matthew 4:19",
    "photos": [
      {
        "src": "/images/archive/2018/01-0768d89d8.jpg",
        "caption": "2018 JAERIM Conference Poster — Fishers of Men"
      },
      {
        "src": "/images/archive/2018/02-4e55a5228-kakaotalk-20260308-232738233-23.jpg",
        "caption": "2018 JAERIM Conference crew"
      }
    ]
  },
  {
    "year": 2019,
    "theme": "JAERIM 2019 — Rise Up and Walk",
    "verse": "",
    "photos": [
      {
        "src": "/images/archive/2019/01-f8c83efbd.jpg",
        "caption": "2019 JAERIM Conference Poster — Rise Up and Walk"
      }
    ]
  },
  {
    "year": 2026,
    "theme": "JAERIM 2026 — Anchor in Time",
    "verse": "We have this hope as an anchor for the soul, firm and secure. — Hebrews 6:19",
    "photos": [
      {
        "src": "/images/archive-2026-anchor-in-time.jpg",
        "caption": "JAERIM 2026 — Anchor in Time (key art)"
      },
      {
        "src": "/images/archive-2026-horizon.jpg",
        "caption": "JAERIM 2026 — The horizon before the storm"
      }
    ]
  }
];

export const pressLinks: PressLink[] = [
  {
    "title": "JAERIM 2016 Conference Report",
    "subtitle": "Korean Adventist News",
    "url": "https://www.adventist.or.kr/news/bbs/board.php?bo_table=news&wr_id=9463&sca=%EA%B5%90%ED%9A%8C&q=%EC%9E%AC%EB%A6%BC%EC%84%B1%ED%9A%8C"
  },
  {
    "title": "JAERIM Conference in the News",
    "subtitle": "Korean Adventist Article",
    "url": "https://www.adventist.or.kr/news/bbs/board.php?bo_table=news&wr_id=9462&sca=%EA%B5%90%ED%9A%8C&q=%EC%9E%AC%EB%A6%BC%EC%84%B1%ED%9A%8C"
  },
  {
    "title": "LOUD Voice Ministry",
    "subtitle": "Reaching the Unreached Through Media",
    "url": "https://www.loudvoice.com/who-are-we"
  },
  {
    "title": "Dr. Eric Walsh",
    "subtitle": "AudioVerse Speaker Profile",
    "url": "https://www.audioverse.org/en/presenters/4/eric-walsh"
  },
  {
    "title": "Sebastian's Restoration Therapy",
    "subtitle": "Micro-Circulation Healing — Sebastien Teh",
    "url": "https://www.sebastiansrestorationtherapy.com"
  },
  {
    "title": "JAERIM Official Facebook",
    "subtitle": "@GOJAERIM",
    "url": "https://www.facebook.com/GOJAERIM"
  },
  {
    "title": "Jesus for Asia — Meet Our Missionaries",
    "subtitle": "JFA Missionary Network",
    "url": "https://www.jesus4asia.org/missionaries"
  },
  {
    "title": "NSD News & Views 2017",
    "subtitle": "Northern Asia Pacific Division — Page 30",
    "url": "https://www.andrews.edu/library/car/cardigital/Periodicals/Northern_Asia_Pacific_Division_News_and_Views/2017/2017_01_02.pdf"
  },
  {
    "title": "To Gain Christ",
    "subtitle": "English Compass — Jaehwa Shim",
    "url": "https://share.google/Tru4nNM4b7TsdsVKe"
  },
  {
    "title": "Sharing With Passion and Joy",
    "subtitle": "Adventist Review — JAERIM Story",
    "url": "https://share.google/mcNmv6WH9FB8xGoPC"
  },
  {
    "title": "Adventist World Magazine 2017",
    "subtitle": "Issuu — October 2017",
    "url": "https://issuu.com/adventistworldmagazine/docs/nad_2017-1003/31"
  },
  {
    "title": "Our Identity",
    "subtitle": "GYC — Generation. Youth. Christ.",
    "url": "https://gycweb.org/about-us/"
  },
  {
    "title": "2016 JAERIM Conference Programme",
    "subtitle": "그리스도 안에 하나 — One in Christ",
    "url": "https://media.base44.com/files/public/69aec43d76a6a81f4b4ea151/276bb4ab4_2016-.pdf"
  },
  {
    "title": "'여호와께 성별' ... 막 내린 재림청년성회",
    "subtitle": "재림신문",
    "url": "https://naver.me/5wr4tczM"
  },
  {
    "title": "재림청년성회 풍성하게 꾸민 각종 세미나",
    "subtitle": "재림신문",
    "url": "https://naver.me/G0pRksen"
  },
  {
    "title": "'청년성령운동' 재림청년성회 22일부터",
    "subtitle": "재림신문",
    "url": "https://naver.me/xk90bhpU"
  },
  {
    "title": "청년선교 가능성 발견한 재림청년성회",
    "subtitle": "재림신문",
    "url": "https://naver.me/G2YKR9sC"
  },
  {
    "title": "2016 재림성회 성료",
    "subtitle": "재림신문",
    "url": "https://naver.me/5reQBPTs"
  },
  {
    "title": "청년선교 가능성 발견한 재림청년성회",
    "subtitle": "재림신문",
    "url": "https://naver.me/xzHk0GMF"
  },
  {
    "title": "'은혜의 현장' 제4회 재림성회 개최",
    "subtitle": "재림신문 2쪽",
    "url": "https://naver.me/5DZK6pau"
  }
];

export const schedule2026: { en: ScheduleDay[]; ko: ScheduleDay[] } = {
  "en": [
    {
      "day": "Friday",
      "date": "NOV 6",
      "events": [
        {
          "time": "12:00 PM",
          "label": "Registration Opens"
        },
        {
          "time": "5:00 PM",
          "label": "Formal Meet & Greet — Light Snacks"
        },
        {
          "time": "6:00 PM",
          "label": "Group Discussion 1 — Marriage, Relationship & Courtship (led by Dosung Kim)"
        },
        {
          "time": "6:45 PM",
          "label": "Sabbath Evening Vespers — Opening Program"
        },
        {
          "time": "7:15 PM",
          "label": "Plenary 1 — Johnny Henderson: \"Anchored in Hope\""
        },
        {
          "time": "8:20 PM",
          "label": "Breakout Session 1 — Six Parallel Seminars"
        },
        {
          "time": "9:00 PM",
          "label": "Personal Evening Devotion / Bedtime Prep"
        },
        {
          "time": "10:00 PM",
          "label": "Lights Out"
        }
      ]
    },
    {
      "day": "Sabbath",
      "date": "NOV 7",
      "events": [
        {
          "time": "6:00 AM",
          "label": "Morning Devotion (in person & online)"
        },
        {
          "time": "7:00 AM",
          "label": "Breakfast (your own)"
        },
        {
          "time": "8:30 AM",
          "label": "Prayer Time (Pray & Sing) & Announcements"
        },
        {
          "time": "9:00 AM",
          "label": "Breakout Session 2 — \"Shifting Sands: The Search for Stability\""
        },
        {
          "time": "9:50 AM",
          "label": "Group Discussion 2 — Marriage, Relationship & Courtship (led by Dosung Kim)"
        },
        {
          "time": "10:30 AM",
          "label": "Sabbath School — Dosung Kim"
        },
        {
          "time": "11:00 AM",
          "label": "Divine Service"
        },
        {
          "time": "11:30 AM",
          "label": "Sermon — Dosung Kim: \"Anchored Under Pressure\""
        },
        {
          "time": "12:00 PM",
          "label": "Lunch & Fellowship / Digestive Walk"
        },
        {
          "time": "3:15 PM",
          "label": "Afternoon Worship"
        },
        {
          "time": "3:30 PM",
          "label": "Plenary 3 — Dosung Kim"
        },
        {
          "time": "4:30 PM",
          "label": "Breakout Session 3 — \"Let Down the Anchor\""
        },
        {
          "time": "5:20 PM",
          "label": "Group Discussion 3 — Marriage, Relationship & Courtship (led by Dosung Kim)"
        },
        {
          "time": "6:00 PM",
          "label": "Fellowship — Light Snacks"
        },
        {
          "time": "7:00 PM",
          "label": "Testimonies & Concert"
        },
        {
          "time": "9:00 PM",
          "label": "Personal Evening Devotion / Bedtime Prep"
        },
        {
          "time": "10:00 PM",
          "label": "Lights Out"
        }
      ]
    },
    {
      "day": "Sunday",
      "date": "NOV 8",
      "events": [
        {
          "time": "5:00 AM",
          "label": "Prayer Vigil"
        },
        {
          "time": "8:00 AM",
          "label": "Breakfast (your own)"
        },
        {
          "time": "9:00 AM",
          "label": "Morning Session — Opening Prayer & Worship"
        },
        {
          "time": "9:15 AM",
          "label": "Plenary 4 — Johnny Henderson: \"Anchored for Mission\""
        },
        {
          "time": "10:20 AM",
          "label": "Breakout Session 4 — \"Building Faith Foundations\""
        },
        {
          "time": "11:10 AM",
          "label": "Group Discussion 4 — Forming Year-Long Discipleship Groups"
        },
        {
          "time": "12:00 PM",
          "label": "Training on Testimony & Public Speaking"
        },
        {
          "time": "12:30 PM",
          "label": "Outreach Training"
        },
        {
          "time": "1:00 PM",
          "label": "Evangelism / Outreach Afternoon"
        },
        {
          "time": "3:00 PM",
          "label": "Closing Session — Testimonies, Final Charge & Prayer"
        },
        {
          "time": "4:35 PM",
          "label": "End of Program"
        }
      ]
    }
  ],
  "ko": [
    {
      "day": "금요일",
      "date": "11월 6일",
      "events": [
        {
          "time": "오후 12:00",
          "label": "등록 시작"
        },
        {
          "time": "오후 5:00",
          "label": "공식 환영 모임 — 간식 제공"
        },
        {
          "time": "오후 6:00",
          "label": "그룹 토론 1 — 결혼/관계/교제 (김도성 인도)"
        },
        {
          "time": "오후 6:45",
          "label": "안식일 저녁 예배 — 개회 프로그램"
        },
        {
          "time": "오후 7:15",
          "label": "총집회 1 — 조니 헨더슨: \"소망에 닻을 내리다\""
        },
        {
          "time": "오후 8:20",
          "label": "브레이크아웃 세션 1 — 6개 병행 세미나"
        },
        {
          "time": "오후 9:00",
          "label": "개인 저녁 묵상 / 취침 준비"
        },
        {
          "time": "오후 10:00",
          "label": "취침"
        }
      ]
    },
    {
      "day": "안식일",
      "date": "11월 7일",
      "events": [
        {
          "time": "오전 6:00",
          "label": "아침 묵상 (대면 & 온라인)"
        },
        {
          "time": "오전 7:00",
          "label": "아침 식사 (개별)"
        },
        {
          "time": "오전 8:30",
          "label": "기도 시간 (Pray & Sing) & 광고"
        },
        {
          "time": "오전 9:00",
          "label": "브레이크아웃 세션 2 — \"흔들리는 터전: 견고함을 찾아서\""
        },
        {
          "time": "오전 9:50",
          "label": "그룹 토론 2 — 결혼/관계/교제 (김도성 인도)"
        },
        {
          "time": "오전 10:30",
          "label": "안식일학교 — 김도성"
        },
        {
          "time": "오전 11:00",
          "label": "예배"
        },
        {
          "time": "오전 11:30",
          "label": "설교 — 김도성: \"압박 속에서도 닻을 내리다\""
        },
        {
          "time": "오후 12:00",
          "label": "점심 식사 & 교제 / 산책"
        },
        {
          "time": "오후 3:15",
          "label": "오후 예배"
        },
        {
          "time": "오후 3:30",
          "label": "총집회 3 — 김도성"
        },
        {
          "time": "오후 4:30",
          "label": "브레이크아웃 세션 3 — \"닻을 내려라\""
        },
        {
          "time": "오후 5:20",
          "label": "그룹 토론 3 — 결혼/관계/교제 (김도성 인도)"
        },
        {
          "time": "오후 6:00",
          "label": "교제 — 간식"
        },
        {
          "time": "오후 7:00",
          "label": "간증 & 콘서트"
        },
        {
          "time": "오후 9:00",
          "label": "개인 저녁 묵상 / 취침 준비"
        },
        {
          "time": "오후 10:00",
          "label": "취침"
        }
      ]
    },
    {
      "day": "일요일",
      "date": "11월 8일",
      "events": [
        {
          "time": "오전 5:00",
          "label": "기도 철야 (개인 & 그룹)"
        },
        {
          "time": "오전 8:00",
          "label": "아침 식사 (개별)"
        },
        {
          "time": "오전 9:00",
          "label": "오전 세션 — 개회 기도 & 찬양"
        },
        {
          "time": "오전 9:15",
          "label": "총집회 4 — 조니 헨더슨: \"선교를 위한 닻\""
        },
        {
          "time": "오전 10:20",
          "label": "브레이크아웃 세션 4 — \"신앙의 토대 세우기\""
        },
        {
          "time": "오전 11:10",
          "label": "그룹 토론 4 — 1년 제자훈련 그룹 구성"
        },
        {
          "time": "오후 12:00",
          "label": "간증 & 대중 연설 훈련"
        },
        {
          "time": "오후 12:30",
          "label": "전도 훈련"
        },
        {
          "time": "오후 1:00",
          "label": "전도 / 야외 봉사"
        },
        {
          "time": "오후 3:00",
          "label": "폐회 세션 — 간증, 마지막 권면 & 기도"
        },
        {
          "time": "오후 4:35",
          "label": "프로그램 종료"
        }
      ]
    }
  ]
};

export const faq2026: { en: FaqItem[]; ko: FaqItem[] } = {
  "en": [
    {
      "q": "Will there be housing accommodations?",
      "a": "We are sorry, but we cannot accommodate any housing. However, there are hotels within 10–15 minutes of campus."
    },
    {
      "q": "What meals are included in registration?",
      "a": "Registration includes a Friday light snack, Saturday lunch, and a Saturday light snack."
    },
    {
      "q": "Can I buy additional meals?",
      "a": "Yes. Anyone can purchase meals at the campus cafeteria (closed on Saturdays and Sundays)."
    },
    {
      "q": "What are the cafeteria hours?",
      "a": "Breakfast: 7:40–8:50 · Lunch: 11:50–1:40 · Dinner: 5:00–6:30. The cafeteria is closed on Saturdays and Sundays."
    },
    {
      "q": "Where are meals served?",
      "a": "Weekdays: 1st floor cafeteria. Weekends: 2nd floor cafeteria."
    },
    {
      "q": "Are vegetarian or plant-based meals available?",
      "a": "Yes. The cafeteria offers vegetarian meal options."
    },
    {
      "q": "How are small groups assigned?",
      "a": "Small groups are based on the seminar selected during registration."
    }
  ],
  "ko": [
    {
      "q": "숙박 시설이 제공되나요?",
      "a": "죄송하지만 숙박은 제공되지 않습니다. 다만 캠퍼스에서 10–15분 거리에 호텔들이 있습니다."
    },
    {
      "q": "등록비에 포함된 식사는 무엇인가요?",
      "a": "금요일 간식, 안식일 점심, 안식일 간식이 포함됩니다."
    },
    {
      "q": "추가 식사를 구매할 수 있나요?",
      "a": "네. 누구나 캠퍼스 구내식당에서 식사를 구매할 수 있습니다 (안식일 및 일요일 휴무)."
    },
    {
      "q": "구내식당 운영 시간은 어떻게 되나요?",
      "a": "아침: 7:40–8:50 · 점심: 11:50–1:40 · 저녁: 5:00–6:30. 구내식당은 안식일과 일요일에는 휴무입니다."
    },
    {
      "q": "식사는 어디서 제공되나요?",
      "a": "평일: 1층 구내식당. 주말: 2층 구내식당."
    },
    {
      "q": "채식 또는 식물성 식사가 가능한가요?",
      "a": "네. 구내식당에서 채식 옵션을 제공합니다."
    },
    {
      "q": "소그룹은 어떻게 배정되나요?",
      "a": "등록 시 선택한 세미나를 기준으로 소그룹이 배정됩니다."
    }
  ]
};

export const pricing2026 = {
  "en": [
    {
      "period": "Through September",
      "note": "Early Bird",
      "price": "50,000"
    },
    {
      "period": "October",
      "note": null,
      "price": "55,000"
    },
    {
      "period": "November",
      "note": "Final Price",
      "price": "60,000"
    },
    {
      "period": "1 Year Post-Conference Training",
      "note": "Add-on",
      "price": "50,000"
    }
  ],
  "ko": [
    {
      "period": "9월까지",
      "note": "얼리버드",
      "price": "50,000"
    },
    {
      "period": "10월",
      "note": null,
      "price": "55,000"
    },
    {
      "period": "11월",
      "note": "최종 가격",
      "price": "60,000"
    },
    {
      "period": "1년 사후 훈련 프로그램",
      "note": "추가 옵션",
      "price": "50,000"
    }
  ]
};

export const contactEmail = 'kie.t.japan@gmail.com'
export const registerForm2026 = 'https://docs.google.com/forms/d/e/1FAIpQLSd1XIIm_vl0lXoX6ybb1FLgz-Dw0Xwc1budLxQ4kwaxhfGWbQ/viewform'
export const youtube2026 = 'd93nzLd1SPM'
export const bank = { bank: '카카오뱅크 (KakaoBank)', holder: 'JAERIM', account: '3333268273851' }
export const wire = {
  holder: 'JAEHWA SHIM',
  bank: 'KAKAOBANK CORP',
  account: '3333268273851',
  swift: 'KAKOKR22XXX',
  branchAddress: 'PANGYO TECHONE, FLOOR 11',
  city: 'SEONGNAM-SI, KOREA',
  email: 'jaessionary@gmail.com',
}
