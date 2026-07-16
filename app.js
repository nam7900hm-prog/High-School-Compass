/* 외동중학교 고입 나침반 Standalone Script Engine */

// 1. Embedded 경상북도 특성화고 & 마이스터고 데이터베이스
const GYEONGBUK_SCHOOLS = [
  {
    "id": "gumi-electronic",
    "name": "구미전자공업고등학교",
    "type": "meister",
    "category": "electronics",
    "location": "경상북도 구미시 임수동 수출대로 3길 95",
    "region": "구미시",
    "employmentRate": 95.8,
    "cutoffPercentile": 18,
    "cutoffScore": 148,
    "dormitory": "100% 지원",
    "benefits": [
      "학비 전액 면제 (입학금, 수업료, 학교운영지원비)",
      "현대식 기숙사 완비 및 식비 무료 제공",
      "삼성, LG, 한국전력 등 대기업/공기업 맞춤형 취업 프로그램",
      "최신 마이크로프로세서 및 IoT 실습 장비 완비"
    ],
    "description": "대한민국 전자 산업의 심장부인 구미에 위치한 국립 마이스터고등학교로, 세계 수준의 전자 및 메카트로닉스 분야 맞춤형 기술 인재를 양성합니다.",
    "departments": [
      {
        "name": "전자과",
        "description": "반도체, 회로설계, IoT 통신 및 스마트 제어 시스템 관련 고도의 실무 교육을 실시합니다.",
        "certifications": [
          "전자기기기능사",
          "전자계산기기능사",
          "무선설비기능사",
          "정보처리기능사"
        ],
        "careers": [
          "대기업 연구소 생산기술직",
          "반도체 설비 엔지니어",
          "전력공사 기술직공무원",
          "IoT 임베디드 개발자"
        ]
      },
      {
        "name": "메카트로닉스과",
        "description": "기계기술과 전자기술이 융합된 첨단 스마트 팩토리 공정 제어 및 로봇 설계 기술을 습득합니다.",
        "certifications": [
          "설비보전기능사",
          "생산자동화기능사",
          "공유압기능사",
          "전기기능사"
        ],
        "careers": [
          "로봇 제어 엔지니어",
          "자동화 설비 유지보수직",
          "스마트팩토리 운영자",
          "정밀기계 정비원"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gnet",
    "admissionUrl": "http://gumi-e.school.gyo6.net/custom/custom.do?dcpNo=46447"
  },
  {
    "id": "korean-sw",
    "name": "한국소프트웨어마이스터고등학교",
    "type": "meister",
    "category": "software",
    "location": "경상북도 봉화군 소천면 소천길 29-2",
    "region": "봉화군",
    "employmentRate": 93.5,
    "cutoffPercentile": 15,
    "cutoffScore": 151,
    "dormitory": "100% 지원",
    "benefits": [
      "학비 및 기숙사비 전액 무료",
      "전교생 고성능 노트북 및 클라우드 개발 인프라 제공",
      "판교, 서울 등 IT 유망 기업 연계 현장 실습 및 채용 협약",
      "해외 IT 선진국 연수 및 글로벌 소프트웨어 캠프 지원"
    ],
    "description": "경상북도 최초의 소프트웨어 마이스터고등학교로, 기숙형 소수 정예 몰입식 개발 교육을 통해 글로벌 무대에서 활약할 풀스택 개발자와 정보보안 전문가를 키워냅니다.",
    "departments": [
      {
        "name": "소프트웨어개발과",
        "description": "웹 프론트엔드/백엔드 개발, 모바일 앱 제작, 인공지능 애플리케이션 설계를 포괄적으로 교육합니다.",
        "certifications": [
          "정보처리기능사",
          "SQLD (SQL 개발자)",
          "네트워크관리사 2급",
          "AWS Certified Cloud Practitioner"
        ],
        "careers": [
          "웹/앱 풀스택 개발자",
          "AI 서비스 기획자",
          "데이터베이스 관리자(DBA)",
          "IT 테크 스타트업 창업가"
        ]
      },
      {
        "name": "임베디드소프트웨어과",
        "description": "하드웨어 제어, 자율주행 차량, 스마트 홈 IoT 디바이스에 들어가는 시스템 소프트웨어를 개발합니다.",
        "certifications": [
          "정보처리기능사",
          "임베디드개발전문자격",
          "리눅스마스터 2급",
          "전자계산기기능사"
        ],
        "careers": [
          "스마트카 임베디드 개발자",
          "IoT 기기 펌웨어 개발자",
          "로봇 제어 소프트웨어 엔지니어",
          "하드웨어-소프트웨어 통합 검증원"
        ]
      },
      {
        "name": "정보보안과",
        "description": "네트워크 보안, 시스템 모의 해킹 방어, 악성코드 분석 및 정보 시스템 보호 기술을 전문적으로 연구합니다.",
        "certifications": [
          "정보보안기능사",
          "네트워크관리사",
          "리눅스마스터",
          "CISA/CISSP 기초"
        ],
        "careers": [
          "모의해킹 전문가",
          "보안관제 엔지니어",
          "침해사고대응팀(CERT)",
          "기업 보안 솔루션 설계자"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbsw",
    "admissionUrl": "http://school.gyo6.net/gbsw/custom/custom.do?dcpNo=111453"
  },
  {
    "id": "geumoh-tech",
    "name": "금오공업고등학교",
    "type": "meister",
    "category": "engineering",
    "location": "경상북도 구미시 신평동 대로 234",
    "region": "구미시",
    "employmentRate": 94.6,
    "cutoffPercentile": 22,
    "cutoffScore": 144,
    "dormitory": "100% 지원",
    "benefits": [
      "기숙사 및 식비 무상 지원",
      "모바일 분야 및 기계 분야 산학 장학금 다수 지급",
      "공기업, 대기업 메카트로닉스 및 정밀가공 인력 우선 채용 인프라",
      "독일, 스위스 등 정밀 마이스터 연수 파견"
    ],
    "description": "오랜 역사와 전통을 자랑하는 대한민국 명문 공업계 마이스터고등학교로, 정밀 기계 및 컴퓨터 수치 제어(CNC), 모바일 통신 장비 분야 최고장인을 배출합니다.",
    "departments": [
      {
        "name": "정밀기계과",
        "description": "초정밀 3차원 설계(CAD/CAM)와 첨단 절삭 가공기 장비인 5축 머시닝센터 조작 기술을 익힙니다.",
        "certifications": [
          "전산응용기계제도기능사",
          "컴퓨터수치제어(CNC)선반기능사",
          "기계조립기능사"
        ],
        "careers": [
          "정밀 부품 가공 엔지니어",
          "방위산업체 기계설계직",
          "중공업/자동차 부품 개발 생산원",
          "품질관리 마이스터"
        ]
      },
      {
        "name": "모바일전자과",
        "description": "차세대 통신 네트워크 장비 조작, 스마트폰 회로 및 스마트 무선 충전 단말 설계 기술을 교육합니다.",
        "certifications": [
          "무선설비기능사",
          "통신기기기능사",
          "정보기기운용기능사",
          "전자기기기능사"
        ],
        "careers": [
          "통신 무선 네트워크 구축망 설계원",
          "스마트 단말 검수원",
          "전자부품 시험 평가원",
          "전자 통신 장비 정비사"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/koths",
    "admissionUrl": "http://school.gyo6.net/kumoh/custom/custom.do?dcpNo=48181"
  },
  {
    "id": "pohang-steel",
    "name": "포항제철공업고등학교",
    "type": "meister",
    "category": "engineering",
    "location": "경상북도 포항시 남구 지곡로 115",
    "region": "포항시",
    "employmentRate": 96.2,
    "cutoffPercentile": 15,
    "cutoffScore": 151,
    "dormitory": "100% 지원",
    "benefits": [
      "포스코(POSCO) 교육재단 소속으로 포스코 계열 채용 시 우대",
      "철강 제조 및 자동화 공정 전용 VR 가상 실습관 구비",
      "최신 메카트로닉스, 금속 가공 설비 보유",
      "우수 고교생 글로벌 포럼 참가 및 해외 제철소 견학 지원"
    ],
    "description": "포스코 교육재단 산하 고등학교로 세계 최고 수준의 제철 및 자동제어 지능형 스마트 팩토리 전문 마이스터 인력을 집중 양성하는 고교입니다.",
    "departments": [
      {
        "name": "철강생산자동화과",
        "description": "연속 주조, 압연 등 최신 철강 금속 가공 공정과 친환경 지능형 자동 생산 라인 운영 기법을 학습합니다.",
        "certifications": [
          "압연기능사",
          "제강기능사",
          "제선기능사",
          "금속재료시험기능사"
        ],
        "careers": [
          "포스코 생산기술직",
          "현대제철 엔지니어",
          "특수금속 제조 연구보조",
          "비철금속 생산 제어원"
        ]
      },
      {
        "name": "자동제어시스템과",
        "description": "전기 제어 회로, 로봇 프로그래밍, 유공압 및 PLC를 활용해 거대한 제철 자동화 설비를 원격 관리하는 엔지니어를 양성합니다.",
        "certifications": [
          "전기기능사",
          "설비보전기능사",
          "생산자동화기능사",
          "승강기기능사"
        ],
        "careers": [
          "제철 설비 유지보수 정비원",
          "공장 자동화 시스템 구축 엔지니어",
          "전기 안전 관리자",
          "플랜트 건설 제어 전문가"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/pohangsteel",
    "admissionUrl": "http://school.gyo6.net/pohangsteel/custom/custom.do?dcpNo=38626"
  },
  {
    "id": "korean-nuclear",
    "name": "한국원자력마이스터고등학교",
    "type": "meister",
    "category": "engineering",
    "location": "경상북도 울진군 평해읍 오곡길 4-13",
    "region": "울진군",
    "employmentRate": 91.2,
    "cutoffPercentile": 32,
    "cutoffScore": 137,
    "dormitory": "100% 지원",
    "benefits": [
      "한국전력, 한국수력원자력 발전소 현장 맞춤형 트레이닝 센터 운영",
      "원자로 시뮬레이터 실습실 등 고가 특수 장비 운영",
      "원전 관련 공기업 및 설계 기술 용역업체 연계 특별 채용 채널",
      "전교생 대상 기숙사 및 전문 급식 지원"
    ],
    "description": "대한민국 유일의 원자력 발전 설비 기술 분야 특화 마이스터고등학교로, 원자력 발전 및 고압 플랜트 전기·기계 정비 전문 명장을 육성합니다.",
    "departments": [
      {
        "name": "원자력발전설비기계과",
        "description": "원자력 고압 밸브, 터빈 회전체 설계 가공 및 비파괴 검사 기술 등 플랜트 정비 실무를 가르칩니다.",
        "certifications": [
          "비파괴검사기능사",
          "전산응용기계제도기능사",
          "용접기능사",
          "배관기능사"
        ],
        "careers": [
          "한국수력원자력 기술직",
          "한전KPS 기계정비원",
          "발전설비 설계 감리업체",
          "플랜트 배관 정비 엔지니어"
        ]
      },
      {
        "name": "원자력발전설비전기과",
        "description": "발전소 고압 배전반 설계, 변전 및 송전 계통 무정전 공법 등 복잡한 발전 송전 설비 제어를 교육합니다.",
        "certifications": [
          "전기기능사",
          "신재생에너지발전설비기능사",
          "승강기기능사",
          "공유압기능사"
        ],
        "careers": [
          "발전소 전기 계측 정비사",
          "송배전 설비 시공사",
          "공기업 전기 시설 관리인",
          "태양광 및 원전 제어판 제조사"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/pyth",
    "admissionUrl": "http://school.gyo6.net/knm/custom/custom.do?dcpNo=43360"
  },
  {
    "id": "korean-ocean",
    "name": "한국해양마이스터고등학교",
    "type": "meister",
    "category": "maritime",
    "location": "경상북도 포항시 남구 구룡포읍 해안로 12",
    "region": "포항시",
    "employmentRate": 88.5,
    "cutoffPercentile": 45,
    "cutoffScore": 125,
    "dormitory": "100% 지원",
    "benefits": [
      "국가 해양·수산 장학금 우선 지원 및 수산직 공무원 특별임용",
      "최첨단 원격 조종 원양 선박 시뮬레이터 및 스마트 양식 교육장 보유",
      "해기사 자격 취득 전액 국비 무상 지원",
      "국제 해운선사 및 수산물 가공 유통 연합 채용 보장"
    ],
    "description": "동해안 최대 해양 전초기지인 구룡포에 위치한 스마트 해양 인재 양성의 요람으로, 첨단 해양 항해 및 스마트 친환경 양식업 분야 명장을 배출합니다.",
    "departments": [
      {
        "name": "스마트해양항해과",
        "description": "원양선박 항해술, 기상학, 글로벌 해상 물류 정보 시스템 및 선박 내 통신 운영 실무를 정밀 교육합니다.",
        "certifications": [
          "해기사 (항해 4/5급)",
          "전파통신기능사",
          "물류관리사",
          "인명구조사"
        ],
        "careers": [
          "상선/원양어선 해기사(항해사)",
          "해양경찰공무원",
          "해운 물류 통관 대리인",
          "항만 공사 관제 통신사"
        ]
      },
      {
        "name": "스마트양식과",
        "description": "사물인터넷(IoT)과 AI를 융합한 친환경 어패류 양식, 수산 바이오 생명 공학 및 유통 가공학을 연구합니다.",
        "certifications": [
          "수산양식기능사",
          "식품가공기능사",
          "유통관리사 3급"
        ],
        "careers": [
          "대형 스마트 양식장 기술 이사",
          "수산직 공무원",
          "해양생물 바이오 연구소 연구보조",
          "고부가가치 수산물 유통 벤처 창업"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/koma",
    "admissionUrl": "http://school.gyo6.net/koma/custom/custom.do?dcpNo=45657"
  },
  {
    "id": "gb-aviation",
    "name": "경북항공고등학교",
    "type": "specialized",
    "category": "aviation",
    "location": "경상북도 영주시 풍기읍 동양대로 83",
    "region": "영주시",
    "employmentRate": 89.2,
    "cutoffPercentile": 38,
    "cutoffScore": 132,
    "dormitory": "희망자 전원",
    "benefits": [
      "국토교통부 지정 항공정비사 교육기관 인증으로 정비 면책 조건 일부 부여",
      "실제 헬리콥터, 세스나 소형 여객기 등 12대 이상의 기동 실물 비행기 실습",
      "항공 군 장학생 선발 시 부사관 임관 및 군 복무 학위 병행 혜택",
      "항공사 정비 창고 직무 연계 트레이닝"
    ],
    "description": "국토교통부 정식 승인을 받은 영남 유일의 고등학교 과정 항공정비사 전문 육성 학교로, 항공 군 기술 부사관과 대형 민항사 기술인력을 배출합니다.",
    "departments": [
      {
        "name": "항공정비과",
        "description": "항공기 가솔린/가스터빈 엔진, 동체 판금 구조, 유압 계통 제어 및 정밀 점검 과정을 실무 위주로 학습합니다.",
        "certifications": [
          "항공정비사 면장",
          "항공기체정비기능사",
          "항공장비정비기능사"
        ],
        "careers": [
          "대한항공/아시아나 기술정비원",
          "공군/육군 항공기술 부사관",
          "민간 헬기 정비 엔지니어",
          "항공 부품 정밀 가공원"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/gag/tp/tempPage/tempPageView.do",
    "admissionUrl": "http://www.gasp.hs.kr/board.do?menuId=M_010201"
  },
  {
    "id": "gb-life-science",
    "name": "경북생활과학고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 구미시 고아읍 선산대로 1022",
    "region": "구미시",
    "employmentRate": 84.5,
    "cutoffPercentile": 55,
    "cutoffScore": 118,
    "dormitory": "희망자 전원",
    "benefits": [
      "국가 공인 명장급 현직 조리사, 제과제빵 명장, 뷰티 크리에이터 정기 특별 세미나",
      "호텔 주방급 최첨단 조리 가공 실습동 및 실제 헤어살롱급 미용뷰티 실습실 구축",
      "프랜차이즈 외식 및 대기업 조리부 인턴십 프로그램 연계",
      "전국기능경기대회 최다 메달 수상 이력"
    ],
    "description": "생활문화 및 크리에이티브 서비스 산업을 선도하는 요리, 제과제빵, 헤어 및 피부 뷰티 분야 명품 아티스트를 길러내는 전통의 고등학교입니다.",
    "departments": [
      {
        "name": "조리과",
        "description": "한식, 양식, 일식, 중식 조리의 전통 조리법부터 현대 퓨전 조리 및 호텔 케이터링까지 전과정을 이수합니다.",
        "certifications": [
          "한식조리기능사",
          "양식조리기능사",
          "일식조리기능사",
          "중식조리기능사",
          "조주기능사"
        ],
        "careers": [
          "특급호텔 한양식 조리사",
          "대형 외식 기업 메뉴 개발원",
          "전문 단체급식 위생 가이드",
          "다이닝 레스토랑 창업가"
        ]
      },
      {
        "name": "제과제빵과",
        "description": "최신 트렌드의 제과, 천연발효 건강 제빵, 초콜릿 공예, 설탕 데코레이션 및 바리스타 에스프레소 추출 실무를 다룹니다.",
        "certifications": [
          "제과기능사",
          "제빵기능사",
          "바리스타 자격증",
          "케이크디자이너 자격"
        ],
        "careers": [
          "대기업 제과제빵사",
          "윈도우 베이커리 쇼콜라티에",
          "로스터리 까페 헤드 바리스타",
          "고급 디저트 전문 공방 창업"
        ]
      },
      {
        "name": "뷰티디자인과",
        "description": "헤어 디자이너, 스킨케어 피부 관리, 방송 무대 메이크업, 네일 아트 등 뷰티 전 영역의 예술 감각과 기술을 융합합니다.",
        "certifications": [
          "미용사 (일반/피부/네일/메이크업)"
        ],
        "careers": [
          "헤어 전문 아티스트",
          "호텔 테라피스트",
          "웨딩 메이크업 총괄 아티스트",
          "뷰티 크리에이티브 디렉터"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/gbds",
    "admissionUrl": "http://school.gyo6.net/gb-lifescience/custom/custom.do?dcpNo=126442"
  },
  {
    "id": "korean-forest",
    "name": "한국산림과학고등학교",
    "type": "specialized",
    "category": "agriculture",
    "location": "경상북도 봉화군 춘양면 서벽길 21-12",
    "region": "봉화군",
    "employmentRate": 86.2,
    "cutoffPercentile": 58,
    "cutoffScore": 115,
    "dormitory": "희망자 전원",
    "benefits": [
      "산림청 주관 특성화고 지원사업 선정으로 전국 단위 학생 모집 및 장학금 혜택",
      "국가 수목원(백두대간수목원) 연계 실무형 인턴 교육 및 생태 가이드 훈련",
      "굴삭기, 트랙터, 드론 조종 등 고수익 산림 중장비 면허 취득 무상 지원",
      "숲해설가 및 조경 기술 교육비 정부 전액 전보"
    ],
    "description": "산림 강국 대한민국의 미래 산림 관리 및 생태 자연 휴양 인재를 키우는 아시아 최초 글로벌 산림 특성화 고등학교입니다.",
    "departments": [
      {
        "name": "산림자원과",
        "description": "기후 변화 대응 산림 자원 육성, 임산물 유통, 목재 가공 기술 및 드론 방제 산림 탐사를 복합 교육합니다.",
        "certifications": [
          "산림기능사",
          "임업종묘기능사",
          "목재가공기능사",
          "초경량비행장치 조종사"
        ],
        "careers": [
          "산림조합 기술 지도원",
          "산림청 산하 생태 가이드",
          "조경 시공 및 조목 관리자",
          "나무 의사 연구원"
        ]
      },
      {
        "name": "임업조경과",
        "description": "도심 속 친환경 공원 조경, 옥상 정원 디자인, 전통 조경 시공 및 화훼 장식 기술을 깊이 있게 가르칩니다.",
        "certifications": [
          "조경기능사",
          "화훼장식기능사",
          "지게차운전기능사",
          "굴착기운전기능사"
        ],
        "careers": [
          "도시정원 조경 시공 기사",
          "조경 설계 및 조감도 제도사",
          "테마파크 식물 코디네이터",
          "화훼 원예 유통 전문가"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/korea-forest/",
    "admissionUrl": "http://school.gyo6.net/kfsh/custom/custom.do?dcpNo=114251"
  },
  {
    "id": "shilla-tech",
    "name": "신라공업고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 경주시 동해대로 123-5",
    "region": "경주시",
    "employmentRate": 88.1,
    "cutoffPercentile": 48,
    "cutoffScore": 122,
    "dormitory": "일부 지원",
    "benefits": [
      "현대자동차, 기아 등 완성차 및 협력업체 정비 마이스터 양성반 운영",
      "스마트 용접 분야 전국 기능경기 최다 금메달 및 세계기능올림픽 메달리스트 지도팀 보유",
      "기숙사 무료 제공 및 주말 특화 전공반 개설",
      "친환경 수소·전기 자동차 첨단 분석 컴퓨터 시스템 지원"
    ],
    "description": "경주의 유서 깊은 공업계 강소 고등학교로, 스마트 하이브리드 자동차 및 첨단 산업 용접, 로봇 제어 시스템 분야 기술 인재의 요람입니다.",
    "departments": [
      {
        "name": "스마트자동차과",
        "description": "수소/전기차 친환경 모빌리티 고도의 센서 진단, 튜닝 공학, 수입차 진단 소프트웨어 운용을 배웁니다.",
        "certifications": [
          "자동차정비기능사",
          "자동차차체수리기능사",
          "자동차보수도장기능사",
          "지게차운전기능사"
        ],
        "careers": [
          "현대/기아 공식 서비스 센터 메카닉",
          "수입차 전문 기술 진단사",
          "모빌리티 튜닝 디자이너",
          "렌터카 및 리스 차량 기술 품질 관리원"
        ]
      },
      {
        "name": "스마트용접제조과",
        "description": "TIG(알곤) 용접, 특수강 접합, CAD/CAM을 기반으로 정밀 제어판 설계를 수행하는 하이테크 가공원 양성.",
        "certifications": [
          "피복아크용접기능사",
          "가스텅스텐아크용접기능사",
          "이산화탄소가스아크용접기능사",
          "제도기능사"
        ],
        "careers": [
          "현대중공업 선박 용접사",
          "플랜트 건설 특수 용접원",
          "정밀 제조 라인 검사관",
          "용접 로봇 제어 오퍼레이터"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/sillahs",
    "admissionUrl": "http://school.gyo6.net/shilla-t/custom/custom.do?dcpNo=51433"
  },
  {
    "id": "hyocheong-health",
    "name": "효청보건고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 경주시 외동읍 입실로 51",
    "region": "경주시",
    "employmentRate": 85,
    "cutoffPercentile": 55,
    "cutoffScore": 118,
    "dormitory": "희망자 전원",
    "benefits": [
      "보건간호과 및 아동보육 우수 실습실 완비",
      "병원 코디네이터 교육 및 병의원 연계 무료 위탁 교육",
      "요양보호사 등 시니어 헬스케어 자격증 취득 지원"
    ],
    "description": "경주 지역 보건, 간호, 보육 서비스 특화 고등학교로, 체계적인 보건의료 전문 실무와 봉사 중심의 참된 예비 보건인을 양성합니다.",
    "departments": [
      {
        "name": "보건간호과",
        "description": "기초 간호학, 병원 실무 임상 실습, 간호조무사 국가 자격 취득을 위한 780시간 이수를 완벽히 보장합니다.",
        "certifications": [
          "간호조무사",
          "요양보호사",
          "병원코디네이터",
          "CPR 심폐소생술 마스터"
        ],
        "careers": [
          "종합병원 및 병의원 간호조무사",
          "의료 행정 사무원",
          "의료기기 코디네이터",
          "대학 간호학과 진학"
        ]
      },
      {
        "name": "아동보육조리과",
        "description": "아동 발달 교육, 아동 식생활 개선 조리 실습, 현장 보육교사 보조 요원 양성을 목표로 실습을 전개합니다.",
        "certifications": [
          "보육교사3급 기초",
          "한식조리기능사",
          "제과제빵기능사",
          "아동레크리에이션자격"
        ],
        "careers": [
          "어린이집 보조교사",
          "키즈 테마파크 매니저",
          "유아 식생활 연구조리사",
          "아동 아동복지관 운영 보조"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/hyochung",
    "admissionUrl": "http://school.gyo6.net/hyocheong/custom/custom.do?dcpNo=52554"
  },
  {
    "id": "samsung-life",
    "name": "삼성생활예술고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 경주시 건천읍 내서로 1095",
    "region": "경주시",
    "employmentRate": 86.8,
    "cutoffPercentile": 60,
    "cutoffScore": 112,
    "dormitory": "희망자 전원",
    "benefits": [
      "프랜차이즈 및 명장 살롱 연계 현장 실습 프로그램",
      "최신 메이크업, 네일아트, 피부미용 기자재 도입 및 조리 가공 센터 구축",
      "바리스타 코스 및 제과제빵 무상 인프라 구축"
    ],
    "description": "경주 지역 문화 예술 및 조리 뷰티 트렌드를 선도하는 예술 고등학교로, 뷰티와 조리 분야 감각적인 미래 디렉터를 키워냅니다.",
    "departments": [
      {
        "name": "뷰티디자인과",
        "description": "헤어 아티스트, 피부 미용 스킨케어, 네일 아트, 토탈 메이크업까지 융합형 뷰티 인재 교육과정입니다.",
        "certifications": [
          "미용사 (일반/피부/네일/메이크업)"
        ],
        "careers": [
          "헤어 전문 디자이너",
          "메이크업 아티스트",
          "네일 숍 디자이너",
          "토탈 뷰티 브랜드 매니저"
        ]
      },
      {
        "name": "관광조리과",
        "description": "호텔 정통 뷔페 조리, 관광 메뉴 개발, 제과제빵 및 칵테일 제조 등 식음료 전반의 종합 실무를 습득합니다.",
        "certifications": [
          "한식조리기능사",
          "양식조리기능사",
          "제과기능사",
          "조주기능사"
        ],
        "careers": [
          "호텔 식음료부 조리사",
          "전문 외식창업 컨설턴트",
          "고급 베이커리 셰프",
          "크루즈 선상 조리원"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/beauty-samseong",
    "admissionUrl": "http://school.gyo6.net/samsung-life/custom/custom.do?dcpNo=50993"
  },
  {
    "id": "gyeongju-info",
    "name": "경주정보고등학교",
    "type": "specialized",
    "category": "commerce",
    "location": "경상북도 경주시 금성로 151",
    "region": "경주시",
    "employmentRate": 83.2,
    "cutoffPercentile": 65,
    "cutoffScore": 108,
    "dormitory": "일부 지원",
    "benefits": [
      "ERP 회계 실무 특화 센터 운영 및 대입 수시 특별 전형반 가동",
      "지역 세무법인 및 금융기관 인턴십 연계",
      "글로벌 스마트 비즈니스 특허 취득 교육과정 제공"
    ],
    "description": "경주 지역 디지털 금융 상업 교육의 중심으로, 스마트 경영과 마케팅 능력을 완비한 미래 스마트 비즈니스 선도 인재를 양성합니다.",
    "departments": [
      {
        "name": "스마트경영과",
        "description": "ERP 회계 관리, 유통 세무 정보 시스템, 전산 세무 2급 등 기업 경영 관리에 필요한 정예 실무를 다룹니다.",
        "certifications": [
          "전산세무회계",
          "ERP회계정보관리사",
          "컴퓨터활용능력 2급",
          "워드프로세서"
        ],
        "careers": [
          "대기업 및 일반 강소기업 회계사무원",
          "세무 법인 세무조원",
          "정부 출연 기관 행정사원",
          "비즈니스 관리원"
        ]
      },
      {
        "name": "관광정보과",
        "description": "경주 지역 문화 유산 관광 가이드 교육, 호텔 예약 시스템, 마케팅 및 식음료 바리스타 서비스 교육과정.",
        "certifications": [
          "바리스타",
          "국내여행안내사",
          "비서 자격증",
          "정보기기운용기능사"
        ],
        "careers": [
          "경주 지역 리조트 및 호텔 프런트 사무",
          "테마관광 플래너",
          "국내외 전문 여행 인솔자",
          "카페 음료 가공 창업"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/interneths",
    "admissionUrl": "http://school.gyo6.net/gjinfo/custom/custom.do?dcpNo=52123"
  },
  {
    "id": "korean-semi-meister",
    "name": "한국반도체마이스터고등학교 (경주공고)",
    "type": "meister",
    "category": "electronics",
    "location": "경상북도 경주시 한빛길 10",
    "region": "경주시",
    "employmentRate": 91.5,
    "cutoffPercentile": 25,
    "cutoffScore": 142,
    "dormitory": "100% 지원",
    "benefits": [
      "신규 반도체 마이스터고 승격에 따른 100% 무료 최첨단 기숙사 제공",
      "삼성전자, SK하이닉스 협약 반도체 청정룸 실습관 완비",
      "전국 최고 수준 장학제도 및 방학 중 반도체 전공 심화과정 무상 수강"
    ],
    "description": "경주공업고등학교가 첨단 기술 혁신에 부응하여 반도체 특화 마이스터고등학교로 지정되었으며, 대한민국 반도체 후공정 및 패키징 산업의 최일선 명장을 키워냅니다.",
    "departments": [
      {
        "name": "반도체제조과",
        "description": "반도체 전/후공정 회로 설계, 장비 유지 보수, 포토그래피 공정 제어 및 클린룸 첨단 실습을 집중 학습합니다.",
        "certifications": [
          "전기기능사",
          "전자기기기능사",
          "설비보전기능사",
          "공유압기능사"
        ],
        "careers": [
          "삼성전자 메모리 반도체 공정 메카닉",
          "SK하이닉스 청정설비 제어자",
          "ASML 및 반도체 벤처 장비 엔지니어",
          "디스플레이 설계 연구보조원"
        ]
      },
      {
        "name": "반도체장비과",
        "description": "컴퓨터 제어 가공 및 반도체 제조 기계 장치 부품 설계, 정밀 정비 가공 기술을 습득합니다.",
        "certifications": [
          "전산응용기계제도기능사",
          "생산자동화기능사",
          "기계조립기능사"
        ],
        "careers": [
          "반도체 정밀 금속 가공원",
          "기계 시스템 제어 기술원",
          "글로벌 제조 대기업 기술직공원",
          "설비 설계 연구원"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/kjth",
    "admissionUrl": "http://school.gyo6.net/gjtech/custom/custom.do?dcpNo=49112"
  },
  {
    "id": "gyeongju-girls-info",
    "name": "경주여자정보고등학교",
    "type": "specialized",
    "category": "commerce",
    "location": "경상북도 경주시 숲머리길 22",
    "region": "경주시",
    "employmentRate": 82.5,
    "cutoffPercentile": 68,
    "cutoffScore": 105,
    "dormitory": "희망자 전원",
    "benefits": [
      "디지털 비즈니스 회계 정보 실습실 및 병원 코디네이터 교육 센터 구축",
      "지역 상공회의소 연계 가산자격 지원 특별 프로그램",
      "뷰티 아티스트 디자인 스튜디오 구축 및 재료비 100% 무상 제공"
    ],
    "description": "여성 실무 전문가 양성의 명문 고교로, 보건, 미용뷰티, 금융사무 분야 등 4차 산업 여성 리더를 육성하는 특성화 고등학교입니다.",
    "departments": [
      {
        "name": "보건간호과",
        "description": "간호조무사 국가 자격증 취득 및 병원 원무 행정, 기초 의학 실습을 바탕으로 한 임상 의료 특화 교육과정.",
        "certifications": [
          "간호조무사",
          "의료행정사",
          "병원코디네이터",
          "BLS 기초심폐소생술"
        ],
        "careers": [
          "영남권 종합병원 간호조무사",
          "소아과 및 치과 메디컬 데스크 리셉션",
          "보건직공무원 임용반 진학"
        ]
      },
      {
        "name": "뷰티디자인과",
        "description": "헤어, 피부케어, 네일아트, 에스테틱 및 스파, K-뷰티 테라피 실무 감각과 헤드 아티스트 양성 교육.",
        "certifications": [
          "미용사 (일반/피부/네일)"
        ],
        "careers": [
          "전국 프랜차이즈 미용실 헤어아티스트",
          "호텔급 스킨테라피스트",
          "메이크업 브랜드 프로모터",
          "뷰티 아카데미 강사"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/newschool",
    "admissionUrl": "http://school.gyo6.net/gwig/custom/custom.do?dcpNo=50443"
  },
  {
    "id": "gyeongju-design",
    "name": "경주디자인고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 경주시 건천읍 신평공단길 57",
    "region": "경주시",
    "employmentRate": 84.1,
    "cutoffPercentile": 62,
    "cutoffScore": 110,
    "dormitory": "희망자 전원",
    "benefits": [
      "경상북도 유일의 디자인 공예 특성화고",
      "3D 프린터 및 제품 설계 가공 첨단 CAD 시스템 1인 1대 사용 배정",
      "경주시 디자인 센터 연계 도자 세라믹 가공 실무 가동"
    ],
    "description": "첨단 디지털 그래픽과 제품 세라믹 예술 디자인을 융합하여 미래 융합형 디자이너와 크리에이터를 양성하는 특성화 공예 디자인 고등학교입니다.",
    "departments": [
      {
        "name": "컴퓨터디자인과",
        "description": "컴퓨터 그래픽스, 웹 디자인, UX/UI, 캐릭터 개발 및 동영상 콘텐츠 편집 편집 기술을 숙련합니다.",
        "certifications": [
          "컴퓨터그래픽스운용기능사",
          "웹디자인기능사",
          "GTQ 그래픽기술자격 1급"
        ],
        "careers": [
          "모바일 앱 및 웹 디자이너",
          "광고 대행 시각디자이너",
          "유튜브 동영상 크리에이터",
          "인쇄 패키지 디자이너"
        ]
      },
      {
        "name": "세라믹디자인과",
        "description": "전통 도자기 물레 성형, 현대 도자 주방용품 패키징 및 세라믹 공예 가공 유통 마스터 교육.",
        "certifications": [
          "도자기공예기능사",
          "도자공예지도사",
          "3D프린터운용기능사"
        ],
        "careers": [
          "도예 전문 스튜디오 창업 및 대표",
          "생활 세라믹 소품 제조업자",
          "미술 공예 교육 강사",
          "전시회 큐레이터 보조"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/godesign",
    "admissionUrl": "http://school.gyo6.net/gjdesign/custom/custom.do?dcpNo=53123"
  },
  {
    "id": "korean-trade-meister",
    "name": "한국국제통상마이스터고등학교",
    "type": "meister",
    "category": "commerce",
    "location": "경상북도 경주시 감포읍 감포로 261",
    "region": "경주시",
    "employmentRate": 93.8,
    "cutoffPercentile": 30,
    "cutoffScore": 138,
    "dormitory": "100% 지원",
    "benefits": [
      "전교생 무상 기숙사비 및 급식 무료 지원",
      "국제 무역 실무 영어, 중국어, 일어 어학 특별 프로그램 무상 가동",
      "글로벌 무역 회사 및 해외 현지 무역 상사 특별 전형 채용 협약"
    ],
    "description": "감포고등학교가 수출입 주도 국가 대한민국을 이끌어갈 글로벌 무역 인력 양성을 위해 지정된 통상 분야 대한민국 최초의 마이스터고등학교입니다.",
    "departments": [
      {
        "name": "국제무역과",
        "description": "수출입 통관 절약, 관세 실무, 물류 유통 네트워크 설계, 해상보험 및 원어민 국제 무역영어 회화를 전문 트레이닝합니다.",
        "certifications": [
          "국제무역사 2급",
          "물류관리사",
          "무역영어 1급",
          "컴퓨터활용능력 1급"
        ],
        "careers": [
          "글로벌 기업 해외 수출입 대리인",
          "관세사 법인 통관 보조원",
          "종합 물류 기업 포워딩 담당자",
          "외국계 무역 중개 스타트업"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/kgbmhs/main.do",
    "admissionUrl": "http://school.gyo6.net/gampo/custom/custom.do?dcpNo=47854"
  },
  {
    "id": "gb-mobility",
    "name": "경북모빌리티고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 경주시 안강읍 구부랑길 10-14",
    "region": "경주시",
    "employmentRate": 85.5,
    "cutoffPercentile": 58,
    "cutoffScore": 115,
    "dormitory": "희망자 전원",
    "benefits": [
      "자율주행, 전기차 전문 모빌리티 진단 기기 구비",
      "현대/기아 및 타타대우 기술 부품 연계 기술 보장",
      "특수 드론 비행 조종 자격 및 기숙사 비용 전액 서포트"
    ],
    "description": "영천의 자동차 부품 밸리와 기계 전공을 스마트화하여, 지능형 자율주행 모빌리티 및 전기차 정비 공정 하이테크 인재를 양성하는 고교입니다.",
    "departments": [
      {
        "name": "모빌리티정비과",
        "description": "미래 친환경 전기자동차 핵심 파워트레인, 자율주행 정밀 센서, 지능형 섀시 진단 소프트웨어 운용 실무를 가르칩니다.",
        "certifications": [
          "자동차정비기능사",
          "전기기능사",
          "초경량비행장치 조종사"
        ],
        "careers": [
          "대형 브랜드 서비스센터 미래차 엔지니어",
          "전기차 전문 개조 튜닝 숍 기술 대표",
          "자율주행 시스템 유지 관리원"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/anganghs/main.do?sysId=anganghs",
    "admissionUrl": "https://school.gyo6.net/anganghs/"
  },
  {
    "id": "gb-bio-meister",
    "name": "경북바이오마이스터고등학교",
    "type": "meister",
    "category": "agriculture",
    "location": "경상북도 영천시 영화로 202",
    "region": "영천시",
    "employmentRate": 94.2,
    "cutoffPercentile": 28,
    "cutoffScore": 140,
    "dormitory": "100% 지원",
    "benefits": [
      "국제 기준(cGMP) 제약 생산 자동화 바이오 플랜트 실습실 완비",
      "한미약품, 유한양행, 삼성바이오로직스 협약 맞춤형 특별 인턴십",
      "정부 전액 보조 기숙사 비용 및 해외 식의약품 연구소 연수 보장"
    ],
    "description": "대한민국의 차세대 신성장 엔진인 바이오 헬스케어 및 백신, 제약 산업의 핵심 생산 공정과 정밀 화학 분석 인재를 집중적으로 양성하는 마이스터고등학교입니다.",
    "departments": [
      {
        "name": "바이오식의약과",
        "description": "세포 배양 기술, 바이오 의약품 품질 분석, 미생물 시험 평가, HPLC 정밀 성분 기기 조작 실무를 이수합니다.",
        "certifications": [
          "바이오화학제품제조기능사",
          "화학분석기능사",
          "식품가공기능사"
        ],
        "careers": [
          "바이오 제약 대기업 생산 기술 연구소",
          "식품의약품안전처 분석 보조원",
          "화장품 및 백신 개발 가공 엔지니어"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbm",
    "admissionUrl": "http://school.gyo6.net/ycc/custom/custom.do?dcpNo=42123"
  },
  {
    "id": "gb-golf",
    "name": "경북골프경영고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 봉화군 재산면 재산로 747",
    "region": "봉화군",
    "employmentRate": 84.8,
    "cutoffPercentile": 72,
    "cutoffScore": 102,
    "dormitory": "희망자 전원",
    "benefits": [
      "학교 부지 내 9홀 친환경 천연 잔디 실제 골프 연습 코스 및 퍼팅 그린 구축",
      "실내 스크린 골프 시스템 및 스윙 정밀 분석 기계 도입",
      "전국 골프장 전동 카트 시공 및 레저 클럽 지배인 연계 교육과정"
    ],
    "description": "대한민국 유일의 골프 경기 지도 및 친환경 레저 산업 시설 전문 관리, 마케팅 지배인을 배출하는 독창적인 전문 특성화 고등학교입니다.",
    "departments": [
      {
        "name": "골프경영과",
        "description": "골프 리조트 코스 관리 설계, 스포츠 마케팅, 고객 서비스 지배인 실무, 식음료 바리스타 종합 유통 서비스를 학습합니다.",
        "certifications": [
          "조경관리기능사",
          "바리스타",
          "생활체육지도사 3급",
          "유통관리사 3급"
        ],
        "careers": [
          "고급 골프 리조트 마케팅 실원",
          "그린 키퍼 조경 관리 기사",
          "스포츠용품 프로 숍 매니저",
          "골프 경기 기획 운영원"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbg",
    "admissionUrl": "http://school.gyo6.net/gbg/custom/custom.do?dcpNo=12354"
  },
  {
    "id": "gb-scitech",
    "name": "경북과학기술고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 김천시 시청로 15",
    "region": "김천시",
    "employmentRate": 83.8,
    "cutoffPercentile": 65,
    "cutoffScore": 108,
    "dormitory": "일부 지원",
    "benefits": [
      "스마트 전기 공정 및 IoT 마이크로프로세서 실습 기자재 구축",
      "김천 혁신도시 이전 공기업 기계 시설 기술 우선 채용 트랙 운용",
      "기숙사 편의 시설 완비 및 방과 후 3D 캐드 전문 설계반 무상 개설"
    ],
    "description": "김천 지역 전통의 공학 전문 고교로, 전기제어, 컴퓨터 응용 기계 가공 및 지능형 가전 IoT 회로설계 명장을 키우는 특성화 학교입니다.",
    "departments": [
      {
        "name": "전기제어과",
        "description": "수배전반 제어 공학, 태양광 인버터 회로, 전기 내선 공사 실습 및 PLC 모듈 코딩 정밀 학습.",
        "certifications": [
          "전기기능사",
          "승강기기능사",
          "신재생에너지발전설비기능사"
        ],
        "careers": [
          "한국전력 배전 보조원",
          "공장 자동화 전기 엔지니어",
          "소방 소방전기 설비 시공사",
          "건물 안전 관리사"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/gsths",
    "admissionUrl": "http://school.gyo6.net/gbst/custom/custom.do?dcpNo=52554"
  },
  {
    "id": "gb-tourism-business",
    "name": "경북관광비즈니스고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 경산시 경안로 164",
    "region": "경산시",
    "employmentRate": 82.2,
    "cutoffPercentile": 68,
    "cutoffScore": 105,
    "dormitory": "미지원",
    "benefits": [
      "K-푸드 전통 조리 및 서양 요리 제과 제빵 마스터 키친 완비",
      "관광 서비스 예절 및 바텐더 믹솔로지 특화 아카데미 개설",
      "세무 회계 및 전산 행정 가산 자격 수강료 100% 학교 보조 지원"
    ],
    "description": "관광 레저, 외식 산업, 뷰티 아트 산업을 이끌어갈 다재다능하고 세련된 매너를 겸비한 미래 글로벌 관광 전문가들의 산실입니다.",
    "departments": [
      {
        "name": "관광조리과",
        "description": "식자재 가공, 메뉴 플래닝, 베이킹 디저트 기획, 에스프레소 추출 및 바 레크리에이션 실습을 전개합니다.",
        "certifications": [
          "한식조리기능사",
          "제빵기능사",
          "바리스타",
          "조주기능사"
        ],
        "careers": [
          "특급관광 리조트 조리사",
          "카페 메뉴 바이어",
          "프랜차이즈 식음료 총괄 매니저",
          "홈쿠킹 스튜디오 대표"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/phhs",
    "admissionUrl": "http://school.gyo6.net/gbtb/custom/custom.do?dcpNo=43521"
  },
  {
    "id": "gb-mech-metal",
    "name": "경북기계금속고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 경산시 자인면 금송로 150",
    "region": "경산시",
    "employmentRate": 86.5,
    "cutoffPercentile": 58,
    "cutoffScore": 115,
    "dormitory": "희망자 전원",
    "benefits": [
      "특수 열처리 공정 및 대형 선반 가공 등 뿌리 기술 핵심 전용 공장 완비",
      "병역 특례 지정을 통한 군 복무 기계 정밀 부사관 트랙 동시 지원",
      "장거리 통학 고교생 대상 신축 친환경 사설 기숙사 제공"
    ],
    "description": "공업의 기본이 되는 금형 설계와 특수 정밀 접합 열처리 등 경산 지역 최고의 뿌리 제조공학 명장을 키워내는 전통의 명문 특성화 고등학교입니다.",
    "departments": [
      {
        "name": "정밀융합기계과",
        "description": "컴퓨터 수치 제어(CNC), 밀링 연삭 공정, 도면 정밀 설계 및 사출 금형 컴퓨터 가공 공정을 실무 연계로 진행합니다.",
        "certifications": [
          "컴퓨터수치제어선반기능사",
          "금형기능사",
          "기계정비기능사"
        ],
        "careers": [
          "특수 방산 기계 가공원",
          "초정밀 사출 금형 설계원",
          "엔지니어링 공업 연구 기사"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/gbgigo",
    "admissionUrl": "http://school.gyo6.net/gbmm/custom/custom.do?dcpNo=46412"
  },
  {
    "id": "gb-meister-mach",
    "name": "경북기계명장고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 칠곡군 왜관읍 평장길 13",
    "region": "칠곡군",
    "employmentRate": 85,
    "cutoffPercentile": 55,
    "cutoffScore": 118,
    "dormitory": "희망자 전원",
    "benefits": [
      "지멘스(SIEMENS) 공정 기계 시스템 마스터 과정 개설",
      "영남 지역 산업공단(왜관공단) 중심 연합 채용 보장 라인 구축",
      "도면 정밀 특화반 컴퓨터 캐드 자격증 전액 무료 학업 보조"
    ],
    "description": "칠곡 왜관 산업밸리의 기술 고도화에 부응하여, 3D 가공 설계와 명품 정밀 공작 등 전통 기계 조립의 일인자를 길러내는 하이테크 고등학교입니다.",
    "departments": [
      {
        "name": "기계명장과",
        "description": "공작 기계 원리, 5축 고속 가공, 디지털 유압 장치 정비 및 스마트팩토리 설비 자동화 메인 공정을 완벽 이수합니다.",
        "certifications": [
          "설비보전기능사",
          "밀링기능사",
          "전산응용기계제도기능사"
        ],
        "careers": [
          "공장 자동 기계 유지 정비원",
          "정밀 금속 가공 기술자",
          "기계 부품 품질 제어 책임자"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbmmh",
    "admissionUrl": "http://school.gyo6.net/gbmmh/custom/custom.do?dcpNo=51223"
  },
  {
    "id": "gb-energy-tech",
    "name": "경북에너지기술고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 울진군 후포면 삼율로 133",
    "region": "울진군",
    "employmentRate": 82.8,
    "cutoffPercentile": 68,
    "cutoffScore": 105,
    "dormitory": "희망자 전원",
    "benefits": [
      "신재생에너지 발전(태양광, 수소연료전지) 특수 야외 실습장 확보",
      "전기 분야 전문 공무원 및 공기업 원자력 계열 지원용 동아리 개설",
      "한전 계열 위탁 실무 수강료 100% 무상 서포트"
    ],
    "description": "친환경 미래 자원인 청정 전기 에너지 유통 및 고압 가공 신재생 인프라 구축의 기틀을 전수하는 해안 특화 에코 에너지 고등학교입니다.",
    "departments": [
      {
        "name": "신재생에너지과",
        "description": "태양 전지판 전력 계측, 청정 수소 발전 실무, 풍력 기어 제어 및 친환경 전기 내선 공학을 집중 분석합니다.",
        "certifications": [
          "신재생에너지발전설비기능사",
          "전기기능사",
          "정보기기운용기능사"
        ],
        "careers": [
          "태양광 발전 시공 기술자",
          "대형 친환경 플랜트 전기 관리인",
          "수소 가스 압축기 가공 기사"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/sangsanhs",
    "admissionUrl": "http://school.gyo6.net/get/custom/custom.do?dcpNo=53323"
  },
  {
    "id": "gb-drone",
    "name": "경북드론고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 청도군 풍각면 송서리 200",
    "region": "청도군",
    "employmentRate": 84.6,
    "cutoffPercentile": 60,
    "cutoffScore": 112,
    "dormitory": "희망자 전원",
    "benefits": [
      "국토교통부 정식 승인 야외 종합 드론 전문 조종 비행장 부지 확보",
      "1인당 드론 제작 조립 및 가공용 정밀 설계 키트 무상 보급",
      "항공 모형 및 스마트 드론 방제 농업 마케팅 수강 무료"
    ],
    "description": "하늘을 나는 차세대 미래 먹거리 무인 항공 기술의 최전방에서 드론의 구조 설계, 조종 제어, 컴퓨터 항공 영상 편집 명장을 키워냅니다.",
    "departments": [
      {
        "name": "드론조종정비과",
        "description": "드론 프레임 설계, 쿼드콥터 무선 주파수 매칭, 초경량 비행장치 조종사 자격 및 소형 드론 제작 조립을 배웁니다.",
        "certifications": [
          "초경량비행장치 조종사",
          "항공무선통신사",
          "전자기기기능사"
        ],
        "careers": [
          "국가 국방 소방 산림 방제 드론 운용 조종사",
          "무인항공기 정비창 엔지니어",
          "미디어 촬영 무인 헬기 감독"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbdhs",
    "admissionUrl": "http://school.gyo6.net/gbdrone/custom/custom.do?dcpNo=51442"
  },
  {
    "id": "gb-tax",
    "name": "경북세무고등학교",
    "type": "specialized",
    "category": "commerce",
    "location": "경상북도 포항시 남구 동해면 일월로 77",
    "region": "포항시",
    "employmentRate": 83.5,
    "cutoffPercentile": 62,
    "cutoffScore": 110,
    "dormitory": "일부 지원",
    "benefits": [
      "국가 세무 및 관세 회계 맞춤 모의 ERP 실습동 완비",
      "포항세무서 및 포항 세무사회 우수 인턴쉽 현장 보증",
      "영외 장거리 수험생을 위한 통학 버스 노선 100% 무상 전개"
    ],
    "description": "정직과 성실을 기반으로 복잡한 현대 세무와 소기업 전산 세무회계, 글로벌 영어 소통력을 겸비한 유능한 실무 행정 사원을 키워내는 고등학교입니다.",
    "departments": [
      {
        "name": "세무회계과",
        "description": "소득세 실무, 부가가치세 세금 계산, 전산 세무회계 1급 과정 및 원장 컴퓨터 전산 정밀 ERP 가공.",
        "certifications": [
          "전산세무 2급",
          "ERP 정보관리사 회계",
          "컴퓨터활용능력"
        ],
        "careers": [
          "대형 세무 관세 합동법인 기장 대리인",
          "중소기업 재무 자금 기획사원",
          "비즈니스 세무 관리사"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbtax",
    "admissionUrl": "http://school.gyo6.net/gbtax/custom/custom.do?dcpNo=50123"
  },
  {
    "id": "gb-software-meister",
    "name": "경북소프트웨어마이스터고등학교",
    "type": "meister",
    "category": "software",
    "location": "경상북도 의성군 봉양면 도리원1길 56",
    "region": "의성군",
    "employmentRate": 92.8,
    "cutoffPercentile": 24,
    "cutoffScore": 143,
    "dormitory": "100% 지원",
    "benefits": [
      "경북 최고의 명품 AI 소프트웨어 전문 개발 실습 컴퓨터 전교생 무상 임대",
      "기숙사비, 조석식 급식 무상 원조 및 대학 부설 IT 연구원 멘토 코칭",
      "네오위즈, 카카오게임즈 등 주요 게임사 및 웹 개발 개발 협약 체결"
    ],
    "description": "의성군에 우뚝 선 최신 AI 및 소프웨어 모바일 앱 전문 마이스터형 고등학교로, 미래 모바일 정보화 국가를 이끌 실용적 고스펙 풀스택 엔지니어를 집중 배출합니다.",
    "departments": [
      {
        "name": "소프트웨어개발과",
        "description": "자바, 파이썬 기반 백엔드 아키텍처, 리액트 웹 제작, 마이크로서비스 설계 실용 과정을 이수합니다.",
        "certifications": [
          "정보처리기능사",
          "SQLD",
          "리눅스마스터"
        ],
        "careers": [
          "IT 테크 유니콘 웹 앱 개발자",
          "게임 제작 엔진 소프트웨어 기사",
          "시스템 데이터 분석 오퍼레이터"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/gbsw",
    "admissionUrl": "http://school.gyo6.net/gbswh/custom/custom.do?dcpNo=49554"
  },
  {
    "id": "gb-ecommerce",
    "name": "경북이커머스고등학교",
    "type": "specialized",
    "category": "commerce",
    "location": "경상북도 영천시 금호읍 교대길 10",
    "region": "영천시",
    "employmentRate": 81.6,
    "cutoffPercentile": 70,
    "cutoffScore": 104,
    "dormitory": "미지원",
    "benefits": [
      "라이브 커머스 전용 방음 스튜디오 3개 실 가동",
      "네이버, 쿠팡 등 스마트 스토어 실제 쇼핑몰 실전 창업 프로그램 및 자금 지원",
      "동영상 숏폼 마케팅 제작 실무 수강 무료 가동"
    ],
    "description": "인터넷과 모바일 스마트폰 시장의 유통 물류 유통 혁신에 맞춰 이커머스 쇼핑몰 구축, 마케팅, 배송 및 고객 관리를 융합 교육하는 특성화 고교입니다.",
    "departments": [
      {
        "name": "이커머스마케팅과",
        "description": "온라인 쇼핑몰 디자인, 픽셀 광고 데이터 분석, 글로벌 직구 유통 물류, 소셜 라이브 방송 스피치 실습.",
        "certifications": [
          "전자상거래운용사",
          "유통관리사 3급",
          "컴퓨터활용능력"
        ],
        "careers": [
          "인터넷 유통 전문 스마트 스토어 셀러",
          "대형 쇼핑몰 마케팅 및 디자인 담당",
          "소셜 인플루언서 마케터"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/ganggu-ch/",
    "admissionUrl": "http://school.gyo6.net/gbec/custom/custom.do?dcpNo=44234"
  },
  {
    "id": "gb-culinary",
    "name": "경북조리과학고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 문경시 문경읍 온천2길 41",
    "region": "문경시",
    "employmentRate": 86.1,
    "cutoffPercentile": 52,
    "cutoffScore": 120,
    "dormitory": "희망자 전원",
    "benefits": [
      "전국대회 최다 메달 조리 특화 강사진 상주",
      "1등급 호텔식 메인 다이닝 주방급 개인 전용 실습 도구 제공",
      "방학 기간 프랑스 르꼬르동블루 연계 조리 심화 프로그램 지원"
    ],
    "description": "문경새재 근교 수려한 풍광 속 최고의 조리 실습동을 보유한 고등학교로, 글로벌 미식 예술가(Culinarian) 및 국가공인 조리명장을 배출합니다.",
    "departments": [
      {
        "name": "조리과학과",
        "description": "궁중 요리, 정통 한식, 양식 조리, 아시안 퓨전 다이닝 및 디저트 페어링 등 다채로운 조리 테크닉 학습.",
        "certifications": [
          "한식조리기능사",
          "양식조리기능사",
          "중식조리기능사",
          "일식조리기능사"
        ],
        "careers": [
          "대형 호텔 양식 조리부 셰프",
          "대기업 프리미엄 외식부 연구원",
          "글로벌 외식 프랜차이즈 메뉴 총괄"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/mgtour",
    "admissionUrl": "http://school.gyo6.net/gbch/custom/custom.do?dcpNo=48123"
  },
  {
    "id": "gb-hitech",
    "name": "경북하이텍고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 안동시 옥동 1길 45",
    "region": "안동시",
    "employmentRate": 84,
    "cutoffPercentile": 64,
    "cutoffScore": 109,
    "dormitory": "일부 지원",
    "benefits": [
      "기계 및 전기 정보화 융합 안동 유일 특성화 센터 완비",
      "컴퓨터 정밀 CAD 및 3D 수치 가공 수험 비용 교내 100% 원조",
      "경상북도 안동 시내 고교생 장거리 통학 순환 셔틀 가동"
    ],
    "description": "경북 북부 지식 정보 산업을 선도하는 정보 및 하이테크 기계, 스마트 기계 조작 가공 전문 인재 육성의 전통 명문 고등학교입니다.",
    "departments": [
      {
        "name": "스마트기계과",
        "description": "CAD 응용 도면 설계, CNC 머시닝센터 초정밀 밀링 가공 및 스마트 로봇 조립 설계.",
        "certifications": [
          "전산응용기계제도기능사",
          "밀링기능사",
          "기계정비기능사"
        ],
        "careers": [
          "안동/경북 공업단지 기계정비공",
          "방산 정밀 부품 조립 공장 기사",
          "기계 캐드 도면 제도사"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/hi-tech",
    "admissionUrl": "http://school.gyo6.net/gbh/custom/custom.do?dcpNo=50112"
  },
  {
    "id": "gumi-girls-comm",
    "name": "구미여자상업고등학교",
    "type": "specialized",
    "category": "commerce",
    "location": "경상북도 구미시 선산대로 421",
    "region": "구미시",
    "employmentRate": 85.1,
    "cutoffPercentile": 56,
    "cutoffScore": 117,
    "dormitory": "미지원",
    "benefits": [
      "국가 및 지방 금융권, 신용협동조합, 우정사업본부 우선 선발 취업반 개설",
      "전산ERP 및 고급 세무 회계 라이선스 취득반 무료 교재 지원",
      "사무 자동화 OA 컴퓨터 1인 1컴퓨터 전용 스페이스 배정"
    ],
    "description": "유망 강소기업 및 제1금융권 취업 인프라를 최상으로 갖추고 스마트 금융 회계와 글로벌 마케팅 여성 리더를 육성하는 명문 구미여상입니다.",
    "departments": [
      {
        "name": "금융회계과",
        "description": "은행 실무 예적금 관리, 전산 세무, ERP 회계 마스터, 주식 채권 시장 지표 컴퓨터 분석.",
        "certifications": [
          "전산회계 1급",
          "ERP 정보관리사 회계",
          "컴퓨터활용능력"
        ],
        "careers": [
          "농협 신협 금융 계열 창구 행원",
          "대기업 원무 회계 세무 사무사원",
          "공기업 정보 행정 대행사"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gys",
    "admissionUrl": "http://school.gyo6.net/gmigc/custom/custom.do?dcpNo=50223"
  },
  {
    "id": "gimcheon-lifesci",
    "name": "김천생명과학고등학교",
    "type": "specialized",
    "category": "agriculture",
    "location": "경상북도 김천시 대학로 23",
    "region": "김천시",
    "employmentRate": 83.2,
    "cutoffPercentile": 62,
    "cutoffScore": 110,
    "dormitory": "희망자 전원",
    "benefits": [
      "경북 최대 첨단 ICT 지능형 스마트 유리 온실 야외 식물 실습장 구비",
      "식품 가공 및 제과제빵 대규모 파인다이닝 키친 보유",
      "지게차 및 농기계 조작 자격 취득용 교내 자체 시험장 보유 무상 실습"
    ],
    "description": "오랜 역사를 자랑하는 경북 스마트팜 및 친환경 미래 6차 농림업 서비스 산업의 젊은 영농 마스터와 도시 조경 설계사를 키워냅니다.",
    "departments": [
      {
        "name": "스마트농업과",
        "description": "스마트 온실 온도 센서 제어, 유기농 재배학, 화훼 조경 공정 설계 및 친환경 생태 농업 유통을 다룹니다.",
        "certifications": [
          "유기농업기능사",
          "원예기능사",
          "조경기능사",
          "지게차운전기능사"
        ],
        "careers": [
          "스마트 영농 벤처 창업 대표",
          "조경관리 전문 엔지니어",
          "국가 시설원예 원예 가이드"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gcls",
    "admissionUrl": "http://school.gyo6.net/gcls/custom/custom.do?dcpNo=51433"
  },
  {
    "id": "myeongin-high",
    "name": "명인고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 성주군 참외로 3241",
    "region": "성주군",
    "employmentRate": 83,
    "cutoffPercentile": 68,
    "cutoffScore": 105,
    "dormitory": "희망자 전원",
    "benefits": [
      "성주군 대표 제과제빵 및 요리 특별 위탁 아카데미 상주",
      "무상 기숙 공간 배정 및 방학 제과 데코레이션 특별 단기 해외 견학",
      "지역 가공업 및 농협 유통업 맞춤 우선 취업 연계"
    ],
    "description": "성주군에 위치하여, K-베이킹 제과제빵과 한양식 조리 예술의 조화로운 실무자를 육성하여 고부가가치 식음료 전문가를 육성하는 고교입니다.",
    "departments": [
      {
        "name": "제과제빵과",
        "description": "고급 쇼콜라티에 초콜릿 데코, 천연 발효 이스트 제빵 가공, 에스프레소 원두 로스팅 바리스타 실무.",
        "certifications": [
          "제과기능사",
          "제빵기능사",
          "바리스타",
          "케이크디자이너"
        ],
        "careers": [
          "특화 베이커리 숍 헤드 셰프",
          "대규모 디저트 공방 대표 및 디자이너",
          "식음료 리테일 서비스 매니저"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/myinhs/main.do?sysId=myinhs",
    "admissionUrl": "http://school.gyo6.net/myeongin/custom/custom.do?dcpNo=53412"
  },
  {
    "id": "yeongcheon-electronic",
    "name": "영천전자고등학교",
    "type": "specialized",
    "category": "electronics",
    "location": "경상북도 영천시 화남면 영천로 1520",
    "region": "영천시",
    "employmentRate": 84.2,
    "cutoffPercentile": 66,
    "cutoffScore": 107,
    "dormitory": "희망자 전원",
    "benefits": [
      "국방부 지정 경북 최초 군 정보통신 기술 특성화 고등학교 선정",
      "부사관 임관 및 군 복무 중 대학 진학 학위 취득 장학 지원",
      "전교생 대상 기숙 및 정보 처리 수험료 100% 무상 제공"
    ],
    "description": "대한민국 군 정보통신 무선 네트워크 핵심 주역을 육성하고, 전기 전자의 탄탄한 기본기로 졸업 후 부사관 또는 스마트 정보 엔지니어를 만드는 고교입니다.",
    "departments": [
      {
        "name": "군특성화전자과",
        "description": "군 통신망 설계, RF 무선 안테나 회로, 디지털 논리 설계, 네트워크 보안 공학 및 군 전력 시설 조작을 배웁니다.",
        "certifications": [
          "정보기기운용기능사",
          "무선설비기능사",
          "전자기기기능사"
        ],
        "careers": [
          "육군 정보통신 전문 군 부사관",
          "민간 무선 중계소 정비 통신사",
          "정보통신 보안 시공사"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/ycee",
    "admissionUrl": "http://school.gyo6.net/ycee/custom/custom.do?dcpNo=52342"
  },
  {
    "id": "yale-meditech",
    "name": "예일메디텍고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 안동시 경동로 115",
    "region": "안동시",
    "employmentRate": 84.8,
    "cutoffPercentile": 58,
    "cutoffScore": 115,
    "dormitory": "희망자 전원",
    "benefits": [
      "종합 메디컬 가상 치과 및 간호 임상 최신 시뮬레이션실 구축",
      "안동 주요 병의원 및 대구권 대형병원 연계 취업 협약",
      "부사관 전문 대비 교내 태권도 및 무도 가산자격반 무상 운용"
    ],
    "description": "생명 존중의 인성과 탁월한 실천력을 갖춘 간호 의료 및 치과 위생 전문 간호 조무사, 치과 보조원 및 정예 부사관을 육성하는 고교입니다.",
    "departments": [
      {
        "name": "보건간호과",
        "description": "보건 기초 생리, 외과 무균실 무균 가공 실습, 병원 서비스 에절, 간호조무사 라이선스 이수반.",
        "certifications": [
          "간호조무사",
          "요양보호사",
          "의료코디네이터"
        ],
        "careers": [
          "치과 한의원 및 의원 간호조무사",
          "의료 보험 행정사",
          "요양병원 헬스 케어 기사"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/yalemhs",
    "admissionUrl": "http://school.gyo6.net/yale/custom/custom.do?dcpNo=48232"
  },
  {
    "id": "uiseong-unitech",
    "name": "의성유니텍고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 의성군 의성읍 충효로 66",
    "region": "의성군",
    "employmentRate": 81.5,
    "cutoffPercentile": 72,
    "cutoffScore": 102,
    "dormitory": "희망자 전원",
    "benefits": [
      "스마트 모빌리티 튜닝 및 차체 분석 장비 교내 완비",
      "한양식 조리 제과 무료 재료 및 실습 무상 배정",
      "전교생 장학 포뮬러 개설 및 기숙 무상 지원"
    ],
    "description": "의성군에 위치한 종합 기술 고교로, 모빌리티 수리 가공과 고품격 외식 조리 가공 웰빙 요리의 주역을 길러내는 특성화 학교입니다.",
    "departments": [
      {
        "name": "스마트모빌리티과",
        "description": "소형 전기 기기 모터 제어, 차체 정밀 외형 도색 복원, 자동차 엔진 컴퓨터 진단 학습.",
        "certifications": [
          "자동차정비기능사",
          "자동차도장기능사",
          "지게차운전기능사"
        ],
        "careers": [
          "친환경 모빌리티 부품 조립 기술자",
          "자동차 도색 복원 마스터",
          "농기계 시스템 점검사"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/usunitechhs",
    "admissionUrl": "http://school.gyo6.net/uiseong-u/custom/custom.do?dcpNo=46231"
  },
  {
    "id": "pohang-health",
    "name": "포항보건고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 포항시 남구 연일읍 철강로 25",
    "region": "포항시",
    "employmentRate": 85.2,
    "cutoffPercentile": 54,
    "cutoffScore": 119,
    "dormitory": "일부 지원",
    "benefits": [
      "포항 보건복지 연합 의료 인턴 보증 프로그램",
      "간호조무사 100% 합격 달성 대비 국가고시 족보반 개설",
      "에스테틱 마사지, 메디컬 뷰티 고급 스페이스 인프라 완비"
    ],
    "description": "포항의 동남 보건 복지 허브로, 전문 간호 능력과 치의 조무 능력을 고루 겸비하고 예의 바른 의료 뷰티 스페셜리스트를 양성하는 특성화 고교입니다.",
    "departments": [
      {
        "name": "보건간호과",
        "description": "기초 간호 임상 실습, 치위생 기구 멸균 처리 실무, 아동 발달 보건 정보학 실무 습득.",
        "certifications": [
          "간호조무사",
          "치의보건조무사자격",
          "병원코디네이터"
        ],
        "careers": [
          "치과 및 연합 메디컬 센터 조무사",
          "의약 복지 원무원",
          "메디컬 뷰티 스파 테라피스트"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/pohangh",
    "admissionUrl": "http://school.gyo6.net/pohangh/custom/custom.do?dcpNo=48123"
  },
  {
    "id": "pohang-girls-elec",
    "name": "포항여자전자고등학교",
    "type": "specialized",
    "category": "electronics",
    "location": "경상북도 포항시 북구 장량로 123",
    "region": "포항시",
    "employmentRate": 83,
    "cutoffPercentile": 60,
    "cutoffScore": 112,
    "dormitory": "미지원",
    "benefits": [
      "포항 및 영남 지역 최대 디지털 영상 및 뷰티 스튜디오 보유",
      "자체 그래픽 디자이너 라이선스 전원 응시 및 가산 지원",
      "방과 후 메이크업 및 헤어 특별 강사진 1대1 트랙 집중 운용"
    ],
    "description": "포항 최고의 전통 여성 전자 스마트 정보 기기 및 영상 그래픽, 뷰티 분야 전문 특성화 학교로 4차 산업 정보 미디어 크리에이티브 여성 인재의 허브입니다.",
    "departments": [
      {
        "name": "영상크리에이터과",
        "description": "방송 촬영 컴퓨터 비디오 믹서 조작, 포토샵 및 어도비 프리미어 그래픽 영상 편집, 유행 콘텐츠 기획.",
        "certifications": [
          "컴퓨터그래픽스운용기능사",
          "멀티미디어콘텐츠제작전문가",
          "GTQ 1급"
        ],
        "careers": [
          "방송 편집 대행사 크리에이터",
          "기업 마케팅 동영상 편집 디자이너",
          "독립 미디어 프로듀서"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/pgeg",
    "admissionUrl": "http://school.gyo6.net/pgeg/custom/custom.do?dcpNo=49124"
  },
  {
    "id": "korean-future-agri",
    "name": "한국미래농업고등학교",
    "type": "specialized",
    "category": "agriculture",
    "location": "경상북도 상주시 모동면 중화로 621",
    "region": "상주시",
    "employmentRate": 85.5,
    "cutoffPercentile": 52,
    "cutoffScore": 120,
    "dormitory": "희망자 전원",
    "benefits": [
      "상주시 주관 미래 지능형 농림 테마 마스터 지원 대상 고교 선정",
      "드론 활용 스마트 방제 수강료 100% 무상 제공",
      "기숙사 무료 개방 및 식생활 개선 식품 위탁 공정 센터 운용"
    ],
    "description": "대한민국 농림업의 미래를 설계하는 학교로, 지능형 농자재 데이터 스마트 수확 제어 기술과 안심 유통 물류 시스템을 종합 지도하는 혁신 고등학교입니다.",
    "departments": [
      {
        "name": "스마트농업과",
        "description": "센서 컴퓨터 융합 스마트 온실 재배, 첨단 농업 장비 조작, 바이오 신약 작물 육성 및 재배.",
        "certifications": [
          "유기농업기능사",
          "식물보호기능사",
          "초경량비행장치 드론 조종자"
        ],
        "careers": [
          "스마트팜 기술 제어 팀장",
          "농산물 바이오 수확 검수원",
          "영농 농협 가이드"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/kfa",
    "admissionUrl": "http://school.gyo6.net/kfah/custom/custom.do?dcpNo=47231"
  },
  {
    "id": "korean-future-ind",
    "name": "한국미래산업고등학교",
    "type": "specialized",
    "category": "engineering",
    "location": "경상북도 영주시 원당로 250",
    "region": "영주시",
    "employmentRate": 82.8,
    "cutoffPercentile": 60,
    "cutoffScore": 112,
    "dormitory": "일부 지원",
    "benefits": [
      "스마트 미용 및 보건 임상 전용 실습실 현대화 완료",
      "지역 금융기관 연합 ERP 원무 행정 모의 체험 가동",
      "수험비 및 재료비 100% 고액 보조 지원"
    ],
    "description": "안정적인 금융 비즈니스 기술과 고부가 보건 간호, 뷰티 실습을 원스톱으로 지원하여 졸업 후 신뢰받는 취업 실무 인력을 공급합니다.",
    "departments": [
      {
        "name": "보건간호과",
        "description": "기초 간호학 수임, 영유아 간호 서비스 실습, 정밀 병원 의료 데스크 회계 행정 ERP 학습.",
        "certifications": [
          "간호조무사",
          "의료행정사",
          "병원서비스코디네이터"
        ],
        "careers": [
          "영남 북부 종합병원 원무 사원",
          "한의원 및 안과 간호조무사",
          "보건 의료 행정 가이드"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/kfi",
    "admissionUrl": "http://school.gyo6.net/kfih/custom/custom.do?dcpNo=46412"
  },
  {
    "id": "korean-culinary-meister",
    "name": "한국조리명장고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 영천시 장수로 1205",
    "region": "영천시",
    "employmentRate": 88,
    "cutoffPercentile": 48,
    "cutoffScore": 122,
    "dormitory": "희망자 전원",
    "benefits": [
      "전국 최고의 요리 명장 초빙 정밀 한식 및 양식 베이킹 전수반 개설",
      "전원 무상 고급 칼 세트 및 조리 전용 정밀 복장 무료 무상 배포",
      "방학 중 특급 호텔 주방 1주일 무상 합숙 트레이닝 기회 부여"
    ],
    "description": "경북 영천에 소재한 프리미엄 조리 특성화 고교로, 대한민국 최고 셰프 명장들의 지도 하에 한식, 일식, 중식 및 서양식 디저트 명가를 배출합니다.",
    "departments": [
      {
        "name": "조리과",
        "description": "한국 고전 궁중 요리, 정통 프랑스 및 이태리 소스 가공 공정, 복어 해체 실무, 고급 케이터링 연마.",
        "certifications": [
          "한식조리기능사",
          "양식조리기능사",
          "일식조리기능사",
          "복어조리기능사"
        ],
        "careers": [
          "메이저 특급호텔 조리부원",
          "파인다이닝 수석 셰프",
          "대형 요리 방송 마케팅 푸드 코디네이터"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/goryeong",
    "admissionUrl": "http://school.gyo6.net/kcmh/custom/custom.do?dcpNo=47112"
  },
  {
    "id": "korean-pet",
    "name": "한국펫고등학교",
    "type": "specialized",
    "category": "service",
    "location": "경상북도 봉화군 봉화읍 내성로 24",
    "region": "봉화군",
    "employmentRate": 85.8,
    "cutoffPercentile": 50,
    "cutoffScore": 121,
    "dormitory": "희망자 전원",
    "benefits": [
      "대한민국 최초 반려동물 특성화 고등학교의 명성",
      "교내 대규모 야외 반려견 정밀 훈련 및 핸들러 어질리티 코스 완비",
      "애견 미용 테이블 50개 실 완비 및 실전 동물 병원 임상 보조실 보유"
    ],
    "description": "봉화의 맑은 숲 속에서 반려동물 1,500만 시대를 주도할 애견 행동 교정가, 펫 뷰티 아티스트, 반려동물 전문 복지 간호 인력을 집중 육성하는 특성화 명가입니다.",
    "departments": [
      {
        "name": "반려동물케어과",
        "description": "반려견 복종 행동 심리 교정, 수의 임상 보조 의학, 반려동물 영양 쿠킹 및 동물 매개 복지 치료 실습.",
        "certifications": [
          "반려견스타일리스트 2급",
          "반려동물훈련사 3급",
          "반려동물관리사",
          "실험동물기술원 기초"
        ],
        "careers": [
          "동물병원 수의 임상 보조 수의 테크니션",
          "독 브리더 및 전문 어질리티 핸들러",
          "애견 테마파크 훈련 총괄"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/koreapet",
    "admissionUrl": "http://school.gyo6.net/kpet/custom/custom.do?dcpNo=47883"
  },
  {
    "id": "gyeongju-high",
    "name": "경주고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경주시 금성로 347",
    "region": "경주시",
    "employmentRate": 0,
    "cutoffPercentile": 75,
    "cutoffScore": 110,
    "dormitory": "일부 지원",
    "benefits": [
      "역사와 전통이 깊은 경주 명문 일반계 고등학교",
      "심화 자기주도학습실 및 멘토링 프로그램 제공",
      "수시 및 정시 대비 대입 집중 컨설팅 운영"
    ],
    "description": "역사와 전통의 숨결 속에서 학력 신장과 바른 인성을 길러 글로벌 시대를 주도할 창의적이고 주체적인 미래 인재를 양성합니다.",
    "departments": [
      {
        "name": "일반과",
        "description": "인문 사회 및 자연 과학 분야의 대학 진학을 위한 기초 학술 소양 통합 정규 과정.",
        "certifications": [
          "대학수학능력시험 자격"
        ],
        "careers": [
          "종합대학 및 전문대학 진학",
          "학술 연구원"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/gyeongjuhs"
  },
  {
    "id": "munhwa-high",
    "name": "문화고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경주시 충효서로 77",
    "region": "경주시",
    "employmentRate": 0,
    "cutoffPercentile": 80,
    "cutoffScore": 105,
    "dormitory": "미지원",
    "benefits": [
      "예체능 및 학술 동아리 활성화를 통한 진로 개척",
      "과목 선택권 강화를 위한 고교학점제 선도학교",
      "학생 맞춤형 학력 향상 디딤돌반 가동"
    ],
    "description": "그리스도의 사랑과 인격적인 배움을 토대로 학생들의 무한한 잠재력과 꿈을 키워나가는 인문계 고등학교입니다.",
    "departments": [
      {
        "name": "일반과",
        "description": "학생 맞춤형 교과 이수 과목 선택과 융합 지식을 함양하는 인문/자연 통합과정.",
        "certifications": [
          "대학수학능력시험 자격"
        ],
        "careers": [
          "국내외 대학교 진학",
          "교육 및 행정 전문가"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/moonhwa"
  },
  {
    "id": "gyerim-high",
    "name": "계림고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경주시 숲머리길 22",
    "region": "경주시",
    "employmentRate": 0,
    "cutoffPercentile": 85,
    "cutoffScore": 100,
    "dormitory": "미지원",
    "benefits": [
      "그린스마트 미래학교 선정, 최신 교육 인프라 확보",
      "체계적인 진학 로드맵 구성 및 학년별 논술 지도",
      "학교 안전 지킴이 및 지역 연계 봉사 활성화"
    ],
    "description": "배움이 즐겁고 나눔이 행복한 배움터로서 따뜻한 지성과 인성을 지닌 인재들을 기르는 일반계 공립 고등학교입니다.",
    "departments": [
      {
        "name": "일반과",
        "description": "다양한 인문학적 탐구와 자연과학적 사고력을 배양하는 범용 교과 이수 과정.",
        "certifications": [
          "대학수학능력시험 자격"
        ],
        "careers": [
          "수도권 및 지역 유수 대학 진학"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/gyerimhs"
  },
  {
    "id": "silla-high",
    "name": "신라고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경주시 소금강로 37",
    "region": "경주시",
    "employmentRate": 0,
    "cutoffPercentile": 90,
    "cutoffScore": 95,
    "dormitory": "미지원",
    "benefits": [
      "학생 1:1 진학 맞춤형 포트폴리오 관리",
      "정보통신기술(ICT) 기반의 첨단 멀티미디어 교실 운영",
      "다양한 장학 제도 확충을 통한 학업 독려"
    ],
    "description": "미래 사회의 변화를 선도할 자주적이고 역량 있는 인간상을 구현하며, 꿈과 열정으로 행복한 성장을 일구어 냅니다.",
    "departments": [
      {
        "name": "일반과",
        "description": "기초 과학, 수학, 인문학 중심의 핵심 지식을 폭넓게 배우는 대입 진학 과정.",
        "certifications": [
          "대학수학능력시험 자격"
        ],
        "careers": [
          "4년제 및 전문대학 진학",
          "사회 안전 실무원"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/sillago"
  },
  {
    "id": "gyeongju-girls",
    "name": "경주여자고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경주시 임해로 115",
    "region": "경주시",
    "employmentRate": 0,
    "cutoffPercentile": 75,
    "cutoffScore": 110,
    "dormitory": "희망자 전원",
    "benefits": [
      "경주 관내 여학생 선호도가 매우 높은 공립 명문 여고",
      "정독실 및 기숙생활 맞춤형 자율 독서 프로그램 운영",
      "글로벌 리더십 함양을 위한 여성 포럼 개최"
    ],
    "description": "지덕체를 갖춘 창의적인 글로벌 여성 지도자를 육성하고, 개별 학생에 특화된 수시 모집 맞춤 교육과정을 갖춘 학교입니다.",
    "departments": [
      {
        "name": "일반과",
        "description": "자연 친화적 융합 학문 및 풍부한 인문학 소양을 겸비하는 여성 전인 교육과정.",
        "certifications": [
          "대학수학능력시험 자격"
        ],
        "careers": [
          "전국 주요 대학 진학",
          "전문직 여성 커리어 설계"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/gokok-hs"
  },
  {
    "id": "geunhwa-girls",
    "name": "근화여자고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경주시 충효록길 45",
    "region": "경주시",
    "employmentRate": 0,
    "cutoffPercentile": 78,
    "cutoffScore": 107,
    "dormitory": "미지원",
    "benefits": [
      "기독교 인성 교육과 풍부한 정서적 안정 프로그램",
      "진로 맞춤형 고교학점제 클러스터 이수 가동",
      "학생 맞춤 체력 단련 및 감성 음악 예술반"
    ],
    "description": "사랑과 지혜로 가득 찬 따뜻한 마음을 길러 세상에 빛과 소금이 되는 참된 인재를 키워냅니다.",
    "departments": [
      {
        "name": "일반과",
        "description": "자연, 생명 과학 및 디지털 문해력을 키워주는 대입 적응성 강화 통합 과정.",
        "certifications": [
          "대학수학능력시험 자격"
        ],
        "careers": [
          "이공계 및 어문계열 종합대학 진학"
        ]
      }
    ],
    "websiteUrl": "https://school.gyo6.net/geunhwahs"
  },
  {
    "id": "seondeok-girls",
    "name": "선덕여자고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경주시 원화로 384",
    "region": "경주시",
    "employmentRate": 0,
    "cutoffPercentile": 82,
    "cutoffScore": 102,
    "dormitory": "일부 지원",
    "benefits": [
      "온오프라인 공동교육과정 활성화 선도학교",
      "AI 융합 교육과정 및 코딩 인재 기수 양성",
      "의료, 생명, 심리 분야에 특화된 자율 탐구 프로그램"
    ],
    "description": "전통 문화가 살아 숨 쉬는 신라의 터전 위에서 스스로 생각하고 탐구하며, 실천하는 여성 인재를 키워냅니다.",
    "departments": [
      {
        "name": "일반과",
        "description": "인문 계열과 AI 소프트웨어 연계 융합 과목 등 다채로운 교육 스펙트럼 설계.",
        "certifications": [
          "대학수학능력시험 자격"
        ],
        "careers": [
          "의약학 계열, 공학 계열 및 주요 대학 진학"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/seondeokhs"
  },
  {
    "id": "science-high",
    "name": "과학고",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경산시 삼성현로 123",
    "region": "경산시",
    "employmentRate": 0,
    "cutoffPercentile": 5,
    "cutoffScore": 165,
    "dormitory": "100% 지원",
    "benefits": [
      "최고 수준의 과학/수학 심화 기자재 및 실험실 운영",
      "전교생 우수한 두뇌들과 함께하는 R&E 연구 과제 수행",
      "카이스트(KAIST), 포스텍(POSTECH) 등 이공계 특성화대 조기 합격 연계"
    ],
    "description": "수학, 과학 분야의 천재적 재능을 지닌 영재들을 모아 조기 졸업 시스템 및 고도의 특수 영재 교육을 제공하는 과학 전문 고교입니다.",
    "departments": [
      {
        "name": "과학과",
        "description": "물리학, 화학, 생명과학, 지구과학 및 고급 수학 심화 이론 및 장기 연구 학위제.",
        "certifications": [
          "올림피아드 입상 자격",
          "R&E 연구 보고서"
        ],
        "careers": [
          "KAIST, POSTECH, 서울대 등 이공계 최고 대학 조기진학"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbs"
  },
  {
    "id": "foreign-high",
    "name": "경북외국어고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경산시 남산면 남산로 22",
    "region": "경산시",
    "employmentRate": 0,
    "cutoffPercentile": 12,
    "cutoffScore": 155,
    "dormitory": "100% 지원",
    "benefits": [
      "원어민 교사와의 100% 타깃 어학 집중 몰입 수업",
      "영어, 중국어, 일본어 국제 교류 홈스테이 연수",
      "모의 유엔 및 국제 이슈 디베이트 정규화"
    ],
    "description": "탁월한 어학 역량과 인류애를 겸비하여 국제 무대에서 활약할 외교관, 국제 통상 전문가, 글로벌 마케터를 양성하는 특목고등학교입니다.",
    "departments": [
      {
        "name": "외국어과",
        "description": "영어, 중국어, 일본어 전공별 어문학 지식 및 통번역, 국제 관계 실무 교육.",
        "certifications": [
          "Hsk 6급",
          "Jpt 900점",
          "Opic AL",
          "TEPS 고득점"
        ],
        "careers": [
          "국내 어문 및 국제통상 학과 진학",
          "외교관",
          "국제기구 종사자"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbflhs"
  },
  {
    "id": "sports-high",
    "name": "경북체육고등학교",
    "type": "academic",
    "category": "general",
    "location": "경상북도 경산시 대학로 300",
    "region": "경산시",
    "employmentRate": 0,
    "cutoffPercentile": 60,
    "cutoffScore": 115,
    "dormitory": "100% 지원",
    "benefits": [
      "국가대표급 현대식 종합 체육관 및 전용 트랙 완비",
      "전문 전임 감독 및 국가대표 출신 코치진 실기 전수",
      "훈련용 고급 식단 및 전용 장비 전액 무상 제공"
    ],
    "description": "체계적인 스포츠 과학 훈련과 강인한 정신력을 길러 올림픽 메달리스트와 국가대표 및 우수한 전문 스포츠 전문 지도자를 길러내는 산실입니다.",
    "departments": [
      {
        "name": "체육과",
        "description": "육상, 체조, 구기, 수영 등 육성 종목 실기 및 스포츠 심리학, 트레이닝론 지도.",
        "certifications": [
          "2급 생활스포츠지도사",
          "경기 실적증명서"
        ],
        "careers": [
          "프로 및 실업팀 진출",
          "체육 교직",
          "스포츠 트레이너"
        ]
      }
    ],
    "websiteUrl": "http://school.gyo6.net/gbche"
  }
];

// 2. Constants & Settings
const SUBJECT_KOREAN_NAMES = {
  Korean: "국어",
  English: "영어",
  Math: "수학",
  Social: "사회",
  Science: "과학",
  TechHome: "기술·가정",
  History: "역사",
  Ethics: "도덕",
  Art: "예술(음악/미술)",
  PE: "체육"
};

const INITIAL_SUBJECT_GRADE = {
  semester2_1: '5',
  semester2_2: '5',
  semester3_1: '5'
};

const INITIAL_GRADES = {
  Korean: { ...INITIAL_SUBJECT_GRADE },
  English: { ...INITIAL_SUBJECT_GRADE },
  Math: { ...INITIAL_SUBJECT_GRADE },
  Social: { ...INITIAL_SUBJECT_GRADE },
  Science: { ...INITIAL_SUBJECT_GRADE },
  TechHome: { ...INITIAL_SUBJECT_GRADE },
  History: { ...INITIAL_SUBJECT_GRADE },
  Ethics: { ...INITIAL_SUBJECT_GRADE },
  Art: { ...INITIAL_SUBJECT_GRADE },
  PE: { ...INITIAL_SUBJECT_GRADE }
};

// 3. Application State
let activeTab = 'calculator';
let studentPercentile = 15;
let grades = JSON.parse(JSON.stringify(INITIAL_GRADES));
let attendanceScore = 30;
let volunteerScore = 20;
let selectedSchoolId = 'gumi-electronic';
let selectedDeptName = '';
let studentInfo = {
  grade: '3',
  class: '1',
  number: '15',
  name: '홍길동'
};
let counselingRecords = [];

// 4. Load Saved Data from LocalStorage
function loadLocalStorageData() {
  try {
    const savedGrades = localStorage.getItem('sa_grades');
    if (savedGrades) grades = JSON.parse(savedGrades);

    const savedPercentile = localStorage.getItem('sa_percentile');
    if (savedPercentile) studentPercentile = parseInt(savedPercentile, 10);

    const savedAttendance = localStorage.getItem('sa_attendance');
    if (savedAttendance) attendanceScore = parseInt(savedAttendance, 10);

    const savedVolunteer = localStorage.getItem('sa_volunteer');
    if (savedVolunteer) volunteerScore = parseInt(savedVolunteer, 10);

    const savedInfo = localStorage.getItem('sa_student_info');
    if (savedInfo) studentInfo = JSON.parse(savedInfo);

    const savedRecords = localStorage.getItem('sa_counseling_records');
    if (savedRecords) counselingRecords = JSON.parse(savedRecords);
  } catch (e) {
    console.error('Failed to load local storage data:', e);
  }
}

// 5. Save Data to LocalStorage
function saveStateToLocal() {
  try {
    localStorage.setItem('sa_grades', JSON.stringify(grades));
    localStorage.setItem('sa_percentile', studentPercentile.toString());
    localStorage.setItem('sa_attendance', attendanceScore.toString());
    localStorage.setItem('sa_volunteer', volunteerScore.toString());
    localStorage.setItem('sa_student_info', JSON.stringify(studentInfo));
    localStorage.setItem('sa_counseling_records', JSON.stringify(counselingRecords));
  } catch (e) {
    console.error('Failed to save state to local storage:', e);
  }
}

// 6. Grade Score Calculation Logic
function calculateGradesSum() {
  let totalActiveCells = 0;
  let activeCellsSum = 0;
  
  const parseGradeValue = (val) => {
    if (val === '미이수' || val === '미반영') return null;
    const parsed = parseInt(val, 10);
    return isNaN(parsed) ? null : parsed;
  };

  Object.values(grades).forEach((g) => {
    const v1 = parseGradeValue(g.semester2_1);
    if (v1 !== null) {
      totalActiveCells++;
      activeCellsSum += v1;
    }
    const v2 = parseGradeValue(g.semester2_2);
    if (v2 !== null) {
      totalActiveCells++;
      activeCellsSum += v2;
    }
    const v3 = parseGradeValue(g.semester3_1);
    if (v3 !== null) {
      totalActiveCells++;
      activeCellsSum += v3;
    }
  });

  if (totalActiveCells === 0) return 120;
  const averageCellScore = activeCellsSum / totalActiveCells;
  return Math.round(averageCellScore * 24);
}

function calculateTotalScore() {
  return calculateGradesSum() + attendanceScore + volunteerScore;
}

// 7. Render UI Helpers
function switchTab(tabId) {
  activeTab = tabId;
  saveStateToLocal();

  // Highlight tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const isCurrent = btn.id === 'tab-btn-' + tabId;
    if (isCurrent) {
      btn.classList.add('bg-white', 'text-blue-700', 'shadow-xs');
      btn.classList.remove('text-slate-600', 'hover:text-slate-900');
    } else {
      btn.classList.remove('bg-white', 'text-blue-700', 'shadow-xs');
      btn.classList.add('text-slate-600', 'hover:text-slate-900');
    }
  });

  // Show/Hide Tab Contents
  document.querySelectorAll('.tab-content-panel').forEach(panel => {
    if (panel.id === 'panel-' + tabId) {
      panel.classList.remove('hidden');
    } else {
      panel.classList.add('hidden');
    }
  });

  // Trigger sub-renderers
  if (tabId === 'calculator') renderCalculator();
  if (tabId === 'compare') renderCompare();
  if (tabId === 'stats') renderStats();
  if (tabId === 'qrcode') renderQRCodeTab();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Tab 1: Calculator
function renderCalculator() {
  const container = document.getElementById('panel-calculator');
  if (!container) return;

  const gradesSum = calculateGradesSum();
  const totalScore = calculateTotalScore();

  let html = `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left 2 Cols: Grade Grid -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs">
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-50">
            <h3 class="font-extrabold text-slate-800 flex items-center gap-2 text-sm">
              <span class="p-1 bg-blue-50 text-blue-600 rounded-lg">📊</span>
              교과 학습 발달 상황 성취도 등록 (선택과목 성적 반영용)
            </h3>
            <span class="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-md">120점 만점 자동 산출</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left text-slate-600">
              <thead>
                <tr class="bg-slate-50/75 text-slate-500 border-b border-slate-100">
                  <th class="p-3 font-bold">과목명</th>
                  <th class="p-3 font-bold text-center">2학년 1학기</th>
                  <th class="p-3 font-bold text-center">2학년 2학기</th>
                  <th class="p-3 font-bold text-center">3학년 1학기</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50">
  `;

  Object.entries(grades).forEach(([subjectKey, semesterGrades]) => {
    const koreanName = SUBJECT_KOREAN_NAMES[subjectKey] || subjectKey;
    html += `
      <tr class="hover:bg-slate-50/50">
        <td class="p-3 font-semibold text-slate-700">${koreanName}</td>
        
        <!-- 2-1 -->
        <td class="p-3 text-center">
          <select 
            onchange="updateSubjectGrade('${subjectKey}', 'semester2_1', this.value)"
            class="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg p-1.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-bold"
          >
            ${renderGradeOptions(semesterGrades.semester2_1)}
          </select>
        </td>

        <!-- 2-2 -->
        <td class="p-3 text-center">
          <select 
            onchange="updateSubjectGrade('${subjectKey}', 'semester2_2', this.value)"
            class="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg p-1.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-bold"
          >
            ${renderGradeOptions(semesterGrades.semester2_2)}
          </select>
        </td>

        <!-- 3-1 -->
        <td class="p-3 text-center">
          <select 
            onchange="updateSubjectGrade('${subjectKey}', 'semester3_1', this.value)"
            class="bg-slate-50 border border-slate-200 text-slate-700 text-xs rounded-lg p-1.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-bold"
          >
            ${renderGradeOptions(semesterGrades.semester3_1)}
          </select>
        </td>
      </tr>
    `;
  });

  html += `
              </tbody>
            </table>
          </div>
          <p class="text-[10px] text-slate-400 mt-3 font-semibold">
            ※ 성취도가 없는 과목이나 체육/예술 등의 등급 평가는 '성적 미반영' 또는 '미이수'로 설정 시 총점 평균에서 안전하게 제외 처리됩니다.
          </p>
        </div>

        <!-- Attendance & Volunteer -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
            <h4 class="font-extrabold text-slate-800 flex items-center gap-1.5 text-xs">
              <span class="p-1 bg-red-50 text-red-500 rounded-lg">🕒</span>
              출결 기록 점수 (30점 만점)
            </h4>
            
            <div class="space-y-3">
              <div>
                <label class="block text-[10px] text-slate-500 font-bold mb-1">무단 결석 일수</label>
                <div class="flex items-center gap-2">
                  <input 
                    type="number" 
                    min="0" 
                    max="30" 
                    value="${30 - attendanceScore}"
                    onchange="updateAttendanceFromAbsent(this.value)"
                    class="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-bold"
                  />
                  <span class="text-xs text-slate-400 shrink-0 font-bold">일</span>
                </div>
              </div>
              <p class="text-[10px] text-slate-400 leading-normal font-semibold">
                * 무단 지각/조퇴/결과 등은 합산 3회당 결석 1일로 자동 누적 차감 계산됩니다. (결석 0일: 30점 만점)
              </p>
              <div class="bg-red-50/50 p-3 rounded-lg flex justify-between items-center text-xs">
                <span class="font-semibold text-slate-600">반영 출결 점수</span>
                <span class="font-black text-red-600">${attendanceScore}점 / 30점</span>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
            <h4 class="font-extrabold text-slate-800 flex items-center gap-1.5 text-xs">
              <span class="p-1 bg-teal-50 text-teal-500 rounded-lg">🤝</span>
              봉사 활동 시간 (20점 만점)
            </h4>

            <div class="space-y-3">
              <div>
                <label class="block text-[10px] text-slate-500 font-bold mb-1">봉사 활동 누적 시간</label>
                <div class="flex items-center gap-2">
                  <input 
                    type="number" 
                    min="0" 
                    max="100" 
                    value="${volunteerScore === 20 ? 15 : (volunteerScore === 18 ? 12 : 8)}"
                    onchange="updateVolunteerFromHours(this.value)"
                    class="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-bold"
                    placeholder="시간 입력"
                  />
                  <span class="text-xs text-slate-400 shrink-0 font-bold">시간</span>
                </div>
              </div>
              <p class="text-[10px] text-slate-400 leading-normal font-semibold">
                * 경북 기준: 15시간 이상 20점 만점, 12시간 이상 18점, 9시간 이상 16점, 그 외 기본점수 부여.
              </p>
              <div class="bg-teal-50/50 p-3 rounded-lg flex justify-between items-center text-xs">
                <span class="font-semibold text-slate-600">반영 봉사 점수</span>
                <span class="font-black text-teal-600">${volunteerScore}점 / 20점</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right 1 Col: Score Summary Card -->
      <div class="space-y-6">
        <div class="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-md space-y-6 sticky top-24">
          <div>
            <span class="text-[9px] bg-blue-500/20 text-blue-300 font-black tracking-widest px-2.5 py-1 rounded-md">REALTIME SUMMARY</span>
            <h3 class="text-lg font-black tracking-tight mt-2 flex items-center gap-1.5">
              외동중 ${studentInfo.name} 학생 점수표
            </h3>
            <p class="text-[11px] text-slate-400 font-semibold">
              ${studentInfo.grade}학년 ${studentInfo.class}반 ${studentInfo.number}번
            </p>
          </div>

          <div class="space-y-3.5 divide-y divide-white/10 pt-2">
            <div class="flex justify-between items-center text-xs text-slate-300 pt-0">
              <span>교과 학습 성적 (A=5등급 등 환산)</span>
              <span class="font-bold text-white">${gradesSum}점 / 120점</span>
            </div>
            <div class="flex justify-between items-center text-xs text-slate-300 pt-3">
              <span>출결 상황 반영 점수</span>
              <span class="font-bold text-white">${attendanceScore}점 / 30점</span>
            </div>
            <div class="flex justify-between items-center text-xs text-slate-300 pt-3">
              <span>봉사 활동 반영 점수</span>
              <span class="font-bold text-white">${volunteerScore}점 / 20점</span>
            </div>
            <div class="flex justify-between items-center pt-3">
              <span class="text-xs font-bold text-blue-300">총점 적용 내신 점수</span>
              <span class="text-xl font-extrabold text-blue-400">${totalScore}점 / 170점</span>
            </div>
          </div>

          <div class="bg-white/5 p-4 rounded-2xl space-y-3">
            <div class="flex justify-between items-center text-xs">
              <span class="font-extrabold text-slate-300 flex items-center gap-1">
                🎯 석차백분율 설정
              </span>
              <span class="text-xs font-black text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md">${studentPercentile}%</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="100" 
              value="${studentPercentile}"
              oninput="updatePercentile(this.value)"
              class="w-full accent-blue-500"
            />
            <p class="text-[9px] text-slate-400 leading-normal font-medium">
              * 석차백분율은 경북 교육청 성적 처리 기준 상위 1%부터 100%까지 분포하며, 수치가 낮을수록 내신 성적이 우수함을 의미합니다.
            </p>
          </div>

          <button 
            onclick="switchTab('compare')"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-black py-3 rounded-xl transition duration-250 cursor-pointer shadow-sm text-center block"
          >
            내 성적으로 학교 합격 예측하러 가기 ➔
          </button>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;
  lucide.createIcons();
}

function renderGradeOptions(currentVal) {
  const options = [
    { val: '5', label: 'A등급 (5점)' },
    { val: '4', label: 'B등급 (4점)' },
    { val: '3', label: 'C등급 (3점)' },
    { val: '2', label: 'D등급 (2점)' },
    { val: '1', label: 'E등급 (1점)' },
    { val: '미반영', label: '성적 미반영' },
    { val: '미이수', label: '과목 미이수' }
  ];

  return options.map(o => `
    <option value="${o.val}" ${o.val === currentVal ? 'selected' : ''}>${o.label}</option>
  `).join('');
}

function updateSubjectGrade(subject, semester, val) {
  grades[subject][semester] = val;
  saveStateToLocal();
  renderCalculator();
}

function updateAttendanceFromAbsent(absentDays) {
  const days = Math.max(0, parseInt(absentDays, 10) || 0);
  attendanceScore = Math.max(0, 30 - days);
  saveStateToLocal();
  renderCalculator();
}

function updateVolunteerFromHours(hoursStr) {
  const hours = parseInt(hoursStr, 10) || 0;
  if (hours >= 15) volunteerScore = 20;
  else if (hours >= 12) volunteerScore = 18;
  else if (hours >= 9) volunteerScore = 16;
  else volunteerScore = 14; // 기본점수
  saveStateToLocal();
  renderCalculator();
}

function updatePercentile(val) {
  studentPercentile = parseInt(val, 10) || 15;
  saveStateToLocal();
  const badge = document.querySelector('.bg-blue-500\\/10');
  if (badge) badge.textContent = studentPercentile + '%';
}

// Render Tab 2: Compare
let filterRegion = '전체';
let filterType = '전체';
let searchQuery = '';

function renderCompare() {
  const container = document.getElementById('panel-compare');
  if (!container) return;

  const totalScore = calculateTotalScore();

  // Find unique regions for filter
  const regions = ['전체', ...new Set(GYEONGBUK_SCHOOLS.map(s => s.region))];

  // Filter school list
  const filteredSchools = GYEONGBUK_SCHOOLS.filter(s => {
    const matchesRegion = filterRegion === '전체' || s.region === filterRegion;
    const matchesType = filterType === '전체' || s.type === filterType;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesType && matchesSearch;
  });

  let html = `
    <div class="space-y-6">
      <!-- Search and filter ribbon -->
      <div class="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex flex-col md:flex-row md:items-center gap-4 justify-between">
        <div class="flex-1 max-w-sm relative">
          <input 
            type="text" 
            placeholder="학교명 또는 지역 검색..." 
            value="${searchQuery}"
            oninput="handleSearch(this.value)"
            class="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 pl-8 text-xs font-semibold focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          <span class="absolute left-2.5 top-3.5 text-slate-400 text-xs">🔍</span>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <!-- Region Filter -->
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-bold text-slate-400">지역별</span>
            <select 
              onchange="handleFilterRegion(this.value)"
              class="bg-slate-50 border border-slate-200 text-xs rounded-xl p-2 font-bold focus:outline-none"
            >
              ${regions.map(r => `<option value="${r}" ${r === filterRegion ? 'selected' : ''}>${r}</option>`).join('')}
            </select>
          </div>

          <!-- Type Filter -->
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-bold text-slate-400">계열별</span>
            <select 
              onchange="handleFilterType(this.value)"
              class="bg-slate-50 border border-slate-200 text-xs rounded-xl p-2 font-bold focus:outline-none"
            >
              <option value="전체" ${filterType === '전체' ? 'selected' : ''}>전체 계열</option>
              <option value="meister" ${filterType === 'meister' ? 'selected' : ''}>마이스터고</option>
              <option value="specialized" ${filterType === 'specialized' ? 'selected' : ''}>특성화고</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Calculated Benchmark Banner -->
      <div class="bg-blue-600 text-white px-6 py-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="text-center sm:text-left">
          <span class="text-[9px] bg-white/20 px-2 py-0.5 rounded-md font-bold tracking-wider">나의 상담 기준치</span>
          <h4 class="text-sm font-extrabold mt-1">
            내신 적용 점수: <span class="text-yellow-300 underline font-black">${totalScore}점</span> | 석차백분율: <span class="text-yellow-300 underline font-black">${studentPercentile}%</span>
          </h4>
        </div>
        <button 
          onclick="switchTab('calculator')"
          class="bg-white text-blue-700 hover:bg-blue-50 text-[11px] font-black py-2 px-4 rounded-xl transition cursor-pointer"
        >
          점수 다시 계산하기
        </button>
      </div>

      <!-- School Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${filteredSchools.length === 0 
          ? `<div class="md:col-span-2 text-center py-12 text-slate-400 text-xs font-bold bg-white rounded-2xl border border-slate-100 shadow-2xs">검색 조건에 맞는 경상북도 학교 정보가 없습니다.</div>`
          : filteredSchools.map(school => renderSchoolCard(school, totalScore)).join('')
        }
      </div>
    </div>
  `;

  container.innerHTML = html;
  lucide.createIcons();
}

function handleSearch(val) {
  searchQuery = val;
  renderCompare();
}

function handleFilterRegion(val) {
  filterRegion = val;
  renderCompare();
}

function handleFilterType(val) {
  filterType = val;
  renderCompare();
}

function renderSchoolCard(school, totalScore) {
  // Pass matching status logic
  const isMeister = school.type === 'meister';
  const cutoffPct = school.cutoffPercentile || 100;
  const cutoffScore = school.cutoffScore || 0;

  let statusText = '적정';
  let statusColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
  let statusDesc = '내신 성적이 안정선에 해당되어 적정 지원이 가능합니다.';

  const marginPct = cutoffPct - studentPercentile;
  const marginScore = totalScore - cutoffScore;

  if (studentPercentile <= cutoffPct - 15 || totalScore >= cutoffScore + 15) {
    statusText = '안정';
    statusColor = 'bg-blue-50 text-blue-700 border-blue-100';
    statusDesc = '내신 성적이 컷오프에 비해 압도적 우위로, 매우 안전한 합격권입니다.';
  } else if (marginPct < -10 || marginScore < -10) {
    statusText = '도전';
    statusColor = 'bg-red-50 text-red-700 border-red-100';
    statusDesc = '작년 컷오프에 비해 내신 경쟁력이 부족하여, 추가 점수 상향과 소신 지원이 필요합니다.';
  } else if (marginPct < 0 || marginScore < 0) {
    statusText = '소신';
    statusColor = 'bg-amber-50 text-amber-700 border-amber-100';
    statusDesc = '내신 점수가 컷오프 부근에 걸쳐 있으므로, 특별전형 및 심층 면접 대비가 필수적입니다.';
  }

  return `
    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs hover:shadow-xs transition duration-200 flex flex-col justify-between print-card">
      <div class="space-y-4">
        <!-- Card Header -->
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[9px] font-extrabold px-2 py-0.5 rounded-full ${isMeister ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'}" >
                ${isMeister ? '특수목적 마이스터고' : '특성화고'}
              </span>
              <span class="text-[9px] font-extrabold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">${school.region}</span>
            </div>
            <h4 class="text-base font-extrabold text-slate-800 mt-1 flex items-center gap-1.5">${school.name}</h4>
          </div>
          
          <div class="flex flex-col items-end shrink-0">
            <span class="text-[10px] text-slate-400 font-bold">합격 가능성</span>
            <span class="text-xs font-black px-2.5 py-0.5 rounded-md border mt-0.5 ${statusColor}">${statusText}</span>
          </div>
        </div>

        <p class="text-xs text-slate-500 leading-relaxed font-medium">${school.description}</p>

        <!-- Cutoff criteria list -->
        <div class="grid grid-cols-2 gap-3 pt-2">
          <div class="bg-slate-50 p-2.5 rounded-xl">
            <span class="text-[9px] text-slate-400 block font-bold">지원 제한 컷백분율</span>
            <span class="text-xs font-black text-slate-700">상위 ${cutoffPct}% 이내</span>
          </div>
          <div class="bg-slate-50 p-2.5 rounded-xl">
            <span class="text-[9px] text-slate-400 block font-bold">지원 제한 최소컷점수</span>
            <span class="text-xs font-black text-slate-700">${cutoffScore}점 이상</span>
          </div>
        </div>

        <!-- Predictor status card -->
        <div class="bg-slate-50/75 p-3 rounded-xl border border-slate-100 text-[11px] leading-relaxed text-slate-600 font-semibold">
          <strong>[${statusText} 진단]</strong> ${statusDesc}
        </div>

        <!-- Embedded Departments List -->
        <div class="space-y-1.5 pt-2 border-t border-slate-50">
          <span class="text-[10px] text-slate-400 font-bold block">개설 학과 및 진로경로</span>
          <div class="grid grid-cols-1 gap-2">
            ${school.departments.map(dept => `
              <div class="bg-slate-50/50 p-2.5 rounded-xl text-left">
                <div class="flex items-center justify-between">
                  <span class="font-extrabold text-slate-700 text-xs">${dept.name}</span>
                  <button 
                    onclick="logCounselingRecord('${school.id}', '${dept.name}')"
                    class="text-[9px] bg-blue-600 hover:bg-blue-700 text-white font-black px-2 py-1 rounded-lg transition shadow-3xs cursor-pointer"
                  >
                    대장 상담기록 저장
                  </button>
                </div>
                <p class="text-[10px] text-slate-500 leading-normal mt-1 font-semibold">${dept.description}</p>
                <div class="flex flex-wrap gap-1 mt-1.5">
                  ${dept.certifications.slice(0, 2).map(cert => `
                    <span class="text-[8px] bg-white text-slate-500 px-1.5 py-0.5 rounded border border-slate-100 font-bold">${cert}</span>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Card Footer Links -->
      <div class="flex items-center justify-between gap-2 pt-4 mt-4 border-t border-slate-100">
        <div class="text-[10px] text-slate-400 font-bold">
          취업률: <span class="text-blue-600 font-extrabold">${school.employmentRate}%</span> | 기숙사: <span class="text-slate-600 font-extrabold">${school.dormitory}</span>
        </div>
        ${school.websiteUrl ? `
          <a 
            href="${school.websiteUrl}" 
            target="_blank" 
            rel="noreferrer" 
            class="text-[10px] text-blue-600 hover:underline font-extrabold flex items-center gap-0.5"
          >
            학교 홈페이지 바로가기 ➔
          </a>
        ` : ''}
      </div>
    </div>
  `;
}

function logCounselingRecord(schoolId, deptName) {
  const school = GYEONGBUK_SCHOOLS.find(s => s.id === schoolId);
  if (!school) return;

  const totalScore = calculateTotalScore();
  const newRecord = {
    id: 'rec_' + Date.now(),
    studentName: studentInfo.name,
    studentGrade: studentInfo.grade,
    studentClass: studentInfo.class,
    studentNumber: studentInfo.number,
    schoolName: school.name,
    deptName: deptName,
    score: totalScore,
    percentile: studentPercentile,
    date: new Date().toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  };

  counselingRecords = [newRecord, ...counselingRecords];
  saveStateToLocal();
  
  // Show quick alert toast
  showToast('${school.name} (${deptName}) 상담 기록이 성공적으로 저장되었습니다!');
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'fixed bottom-5 right-5 bg-slate-900 text-white text-xs font-bold py-3 px-5 rounded-2xl shadow-xl z-50 animate-fade-in flex items-center gap-1.5';
  toast.innerHTML = `<span>✓</span> <span>${msg}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Render Tab 3: History/Stats
function renderStats() {
  const container = document.getElementById('panel-stats');
  if (!container) return;

  let html = `
    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-2xs space-y-6">
      <div class="flex items-center justify-between pb-3 border-b border-slate-50 flex-wrap gap-2">
        <div>
          <h3 class="font-extrabold text-slate-800 text-sm">📋 로컬 상담 대장 보관함 (이력 보존)</h3>
          <p class="text-[10px] text-slate-400 mt-0.5">인터넷 연결이 해제되어도 브라우저 보안 쿠키 및 데이터스토어에 완벽히 안전 저장됩니다.</p>
        </div>
        <button 
          onclick="clearCounselingRecords()"
          class="text-[10px] text-red-600 hover:text-red-700 font-extrabold cursor-pointer bg-red-50 px-2.5 py-1 rounded-lg"
        >
          기록 전체 초기화
        </button>
      </div>

      ${counselingRecords.length === 0 
        ? `
          <div class="text-center py-12 text-slate-400 text-xs font-bold space-y-3">
            <p>보관된 학생 상담 통계 기록이 없습니다.</p>
            <button 
              onclick="switchTab('compare')"
              class="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2 rounded-xl transition cursor-pointer"
            >
              학교 탐색 및 상담 시작 ➔
            </button>
          </div>
        `
        : `
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left text-slate-600">
              <thead>
                <tr class="bg-slate-50 text-slate-500 border-b border-slate-100">
                  <th class="p-3 font-bold">상담일시</th>
                  <th class="p-3 font-bold">학생명</th>
                  <th class="p-3 font-bold">지원 학교명 / 학과</th>
                  <th class="p-3 font-bold text-center">산출 내신점수</th>
                  <th class="p-3 font-bold text-center">석차백분율</th>
                  <th class="p-3 font-bold text-center">관리</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50">
                ${counselingRecords.map(rec => `
                  <tr class="hover:bg-slate-50/50">
                    <td class="p-3 text-[10px] text-slate-400 font-semibold"> ${rec.date}</td>
                    <td class="p-3 font-bold text-slate-800">외동중 ${rec.studentGrade}-${rec.studentClass} ${rec.studentName}</td>
                    <td class="p-3 font-extrabold text-slate-700">${rec.schoolName} (${rec.deptName})</td>
                    <td class="p-3 text-center font-black text-blue-600">${rec.score}점 / 170점</td>
                    <td class="p-3 text-center font-black text-indigo-600">\ ${rec.percentile}%</td>
                    <td class="p-3 text-center">
                      <button 
                        onclick="deleteRecord('${rec.id}')"
                        class="text-[10px] text-red-500 hover:underline font-bold cursor-pointer"
                      >
                        삭제
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `
      }
    </div>
  `;

  container.innerHTML = html;
}

function deleteRecord(recId) {
  counselingRecords = counselingRecords.filter(r => r.id !== recId);
  saveStateToLocal();
  renderStats();
  showToast('기록이 삭제되었습니다.');
}

function clearCounselingRecords() {
  if (confirm('정말로 상담 대장에 보관된 모든 정보를 지우시겠습니까?')) {
    counselingRecords = [];
    saveStateToLocal();
    renderStats();
    showToast('전체 이력이 삭제되었습니다.');
  }
}

// Render Tab 4: QR Code tab
function renderQRCodeTab() {
  const container = document.getElementById('panel-qrcode');
  if (!container) return;

  const currentUrl = window.location.href;
  const qrSize = 320;
  const qrCodeApiUrl = "https://api.qrserver.com/v1/create-qr-code/?size=" + qrSize + "x" + qrSize + "&data=" + encodeURIComponent(currentUrl) + "&margin=1";

  let html = `
    <div class="max-w-xl mx-auto space-y-6">
      <div class="text-center space-y-2">
        <div class="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-black">
          📱 휴대폰 & 태블릿 다이렉트 모바일 연결
        </div>
        <h3 class="text-lg font-black text-slate-800 tracking-tight">학생 배포용 고입 나침반 QR코드</h3>
        <p class="text-xs text-slate-500 font-medium">카메라로 아래 QR코드를 스캔하여 간편하게 스마트폰이나 태블릿 전용 화면으로 학교 명단 탐색 및 내신 산출을 즐기실 수 있습니다.</p>
      </div>

      <div class="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center space-y-6">
        <div class="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-center justify-center">
          <img src="${qrCodeApiUrl}" alt="접속 QR코드" class="w-64 h-64 shadow-xs rounded-xl" />
        </div>

        <div class="w-full space-y-3">
          <div class="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-2 justify-between">
            <span class="text-[10px] text-slate-500 overflow-hidden text-ellipsis whitespace-nowrap px-2 font-bold">${currentUrl}</span>
            <button 
              onclick="copyAppUrl('${currentUrl}')"
              class="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-black px-4 py-2 rounded-lg cursor-pointer transition shrink-0"
            >
              주소 복사
            </button>
          </div>
          <button 
            onclick="downloadQRImage('${qrCodeApiUrl}')"
            class="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-black py-3 rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
          >
            QR코드 이미지 파일 다운로드 (.PNG)
          </button>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;
}

function copyAppUrl(url) {
  navigator.clipboard.writeText(url).then(() => {
    showToast('주소가 클립보드에 복사되었습니다.');
  });
}

function downloadQRImage(url) {
  fetch(url)
    .then(res => res.blob())
    .then(blob => {
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = '외동중_고입나침반_접속QR코드.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    })
    .catch(() => {
      window.open(url, '_blank');
    });
}

// 8. Handle Header Student Identity Form Change
function saveIdentity() {
  const nameInput = document.getElementById('id-student-name');
  const gradeInput = document.getElementById('id-student-grade');
  const classInput = document.getElementById('id-student-class');
  const numberInput = document.getElementById('id-student-number');

  if (nameInput) studentInfo.name = nameInput.value;
  if (gradeInput) studentInfo.grade = gradeInput.value;
  if (classInput) studentInfo.class = classInput.value;
  if (numberInput) studentInfo.number = numberInput.value;

  saveStateToLocal();
  showToast('학생 인적 정보가 성공적으로 업데이트되었습니다.');

  // Refresh active panel to show updated info
  if (activeTab === 'calculator') renderCalculator();
}

// 9. Page Initialization
document.addEventListener('DOMContentLoaded', () => {
  loadLocalStorageData();

  // Populate Identity form with loaded values
  const nameInput = document.getElementById('id-student-name');
  const gradeInput = document.getElementById('id-student-grade');
  const classInput = document.getElementById('id-student-class');
  const numberInput = document.getElementById('id-student-number');

  if (nameInput) nameInput.value = studentInfo.name;
  if (gradeInput) gradeInput.value = studentInfo.grade;
  if (classInput) classInput.value = studentInfo.class;
  if (numberInput) numberInput.value = studentInfo.number;

  // Render initial tab
  switchTab('calculator');
});
