/**
 * 질의회시집 / 시행예정 법령 / 입법·행정예고
 * 출처: 고용노동부 공개 게시판 (2026-08 기준 정리)
 */
window.LAW_DATA = window.LAW_DATA || {};

window.LAW_DATA.compilationsMeta = {
  sourcePortal:
    "https://www.moel.go.kr/info/publicdata/majorpublish/majorPublishList.do?searchDivCd=4",
  note: "고용노동부 「주요발간자료 > 질의회시집」 PDF 발간물입니다.",
};

window.LAW_DATA.compilations = [
  {
    id: "comp-20251000303",
    title: "사내 및 공동근로복지기금 질의회시집(2025)",
    category: "근로복지",
    dept: "노무제공자지원과",
    date: "2025-10-29",
    views: 14055,
    summary: "사내근로복지기금·공동근로복지기금 관련 질의회시를 모은 2025년 발간 PDF입니다.",
    url: "https://www.moel.go.kr/info/publicdata/majorpublish/majorPublishView.do?bbs_seq=20251000303&searchDivCd=4",
  },
  {
    id: "comp-20250301239",
    title: "기간제법 질의회시집(2018.4.~2024.8.)",
    category: "비정규직",
    dept: "고용차별개선과",
    date: "2025-03-19",
    views: 0,
    summary: "기간제 및 단시간근로자 보호 등에 관한 법률 질의회시를 정리한 발간물입니다.",
    url: "https://www.moel.go.kr/policy/policydata/view.do?bbs_seq=20250301239",
  },
  {
    id: "comp-20240600297",
    title: "근로자퇴직급여보장법 질의회시집",
    category: "퇴직급여",
    dept: "퇴직연금복지과",
    date: "2024-06-07",
    views: 46840,
    summary: "퇴직금·퇴직연금 질의회시를 수록한 PDF입니다. (수록기간 ~2022.1.)",
    url: "https://www.moel.go.kr/info/publicdata/majorpublish/majorPublishView.do?bbs_seq=20240600297&searchDivCd=4",
  },
  {
    id: "comp-20240500833",
    title: "산업안전보건법 질의회시집",
    category: "산업안전",
    dept: "산업안전보건정책과",
    date: "2024-05-21",
    views: 79182,
    summary: "산업안전보건법 분야 질의회시 모음 PDF입니다.",
    url: "https://www.moel.go.kr/info/publicdata/majorpublish/majorPublishView.do?bbs_seq=20240500833&searchDivCd=4",
  },
  {
    id: "comp-20240101604",
    title: "근로기준법 질의회시집(2018.4.~2023.6.)",
    category: "근로기준",
    dept: "근로기준정책과",
    date: "2024-01-24",
    views: 70133,
    summary: "근로기준법 등 근로기준 분야 주요 질의회시를 기간별로 묶은 발간물입니다.",
    url: "https://www.moel.go.kr/info/publicdata/majorpublish/majorPublishView.do?bbs_seq=20240101604&searchDivCd=4",
  },
  {
    id: "comp-20230501310",
    title: "노동조합및노동관계조정법 질의회시집(2020)",
    category: "노사관계",
    dept: "노사관계법제과",
    date: "2023-05-23",
    views: 53023,
    summary: "노동조합법 관련 질의회시 정리본입니다.",
    url: "https://www.moel.go.kr/info/publicdata/majorpublish/majorPublishView.do?bbs_seq=20230501310&searchDivCd=4",
  },
];

window.LAW_DATA.upcomingMeta = {
  note: "시행예정은 「최근 개정」과 연동됩니다. 카드의 「개정 조문 대조 보기」에서 노란 음영·개정 전 내용을 확인할 수 있습니다.",
};

window.LAW_DATA.upcomingLaws = [
  {
    id: "up-1",
    lawId: "retirement",
    lawName: "고용보험법",
    tier: "법률",
    title: "소득(보수) 기반 고용보험 적용기준 전환",
    amendedDate: "2026-03-17",
    effectiveDate: "2027-01-01",
    summary:
      "근로자 고용보험 적용기준을 소정근로시간에서 보수로 개편하는 내용 등이 포함됩니다. (법률 제21473호)",
    status: "시행예정",
    url: "https://www.law.go.kr/",
  },
  {
    id: "up-2",
    lawId: "equal-employment",
    lawName: "남녀고용평등법 시행령",
    tier: "시행령",
    title: "일·가정 양립 지원 관련 시행령 후속 정비",
    amendedDate: "2026-07-27",
    effectiveDate: "2026-10-01",
    summary:
      "남녀고용평등법 시행령 일부개정과 연계된 후속 정비·재입법예고 흐름을 반영한 시행예정 항목입니다.",
    status: "시행예정",
    url: "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260700877",
  },
  {
    id: "up-3",
    lawId: "labor-standards",
    lawName: "근로기준법 시행령",
    tier: "시행령",
    title: "근로기준법 시행령 일부개정 후속 시행",
    amendedDate: "2026-07-13",
    effectiveDate: "2026-09-01",
    summary: "임금·근로시간 정책과 연계된 시행령 개정안의 후속 시행 일정입니다.",
    status: "시행예정",
    url: "https://www.moel.go.kr/info/lawinfo/lawmaking/list.do",
  },
  {
    id: "up-4",
    lawId: "fixed-term",
    lawName: "기간제 및 단시간근로자 보호 등에 관한 법률 시행령",
    tier: "시행령",
    title: "기간제 사용기간 제한 예외 운용 기준 점검",
    amendedDate: "2026-09-01",
    effectiveDate: "2026-11-01",
    summary: "전문자격·연구기관 등 2년 초과 사용 예외 사유 운용과 관련한 시행예정 이슈입니다.",
    status: "시행예정",
    url: "law.html?id=fixed-term",
  },
  {
    id: "up-5",
    lawId: "labor-standards",
    lawName: "근로감독관규정",
    tier: "훈령·예규",
    title: "근로감독관규정 일부개정 시행",
    amendedDate: "2026-07-14",
    effectiveDate: "2026-10-15",
    summary: "근로감독 기획·집행 관련 규정 개정에 따른 시행예정 항목입니다.",
    status: "시행예정",
    url: "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260700511",
  },
];

window.LAW_DATA.noticesMeta = {
  "sourcePortal": "https://www.moel.go.kr/info/lawinfo/lawmaking/list.do",
  "note": "고용노동부 「입법·행정예고」 게시판을 기준일 기준으로 자동 수집한 결과입니다.",
  "fetchedAt": "2026-12-17T03:40:00",
  "baseDate": "2026-12-17"
};

window.LAW_DATA.notices = [
  {
    "id": "nt-20261200769",
    "type": "행정",
    "title": "고용보험지급사무규정일부개정안 행정예고",
    "dept": "고용보험기획과",
    "date": "2026-12-17",
    "views": 121,
    "summary": "행정예고 · 고용보험기획과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200769",
    "bbsSeq": "20261200769"
  },
  {
    "id": "nt-20261200734",
    "type": "행정",
    "title": "산업재해예방시설자금 융자금 지원사업 및 클린사업장 조성지원사업 운영규정 일부개정안 행정예고",
    "dept": "산업안전기준과",
    "date": "2026-12-16",
    "views": 1052,
    "summary": "행정예고 · 산업안전기준과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200734",
    "bbsSeq": "20261200734"
  },
  {
    "id": "nt-20261200726",
    "type": "행정",
    "title": "가사근로자 사회보험료 지원에 관한 고시 일부개정고시안 행정예고",
    "dept": "노무제공자지원과",
    "date": "2026-12-16",
    "views": 653,
    "summary": "행정예고 · 노무제공자지원과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200726",
    "bbsSeq": "20261200726"
  },
  {
    "id": "nt-20261200581",
    "type": "행정",
    "title": "현장실무인재 양성을 위한 직업능력개발훈련 운영규정 일부개정안 행정예고",
    "dept": "인적자원개발과",
    "date": "2026-12-11",
    "views": 1590,
    "summary": "행정예고 · 인적자원개발과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200581",
    "bbsSeq": "20261200581"
  },
  {
    "id": "nt-20261200580",
    "type": "행정",
    "title": "지정직업훈련시설의 인력, 시설·장비 요건 등에 관한 규정 일부개정안 행정예고",
    "dept": "인적자원개발과",
    "date": "2026-12-11",
    "views": 1421,
    "summary": "행정예고 · 인적자원개발과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200580",
    "bbsSeq": "20261200580"
  },
  {
    "id": "nt-20261200579",
    "type": "행정",
    "title": "국민내일배움카드 운영규정 일부개정안 행정예고",
    "dept": "인적자원개발과",
    "date": "2026-12-11",
    "views": 2271,
    "summary": "행정예고 · 인적자원개발과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200579",
    "bbsSeq": "20261200579"
  },
  {
    "id": "nt-20261200480",
    "type": "행정",
    "title": "(고용노동부)4대 사회보험 민원서류 접수 등에 관한 고시 일부개정안 행정예고",
    "dept": "고용지원실업급여과",
    "date": "2026-12-09",
    "views": 2318,
    "summary": "행정예고 · 고용지원실업급여과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200480",
    "bbsSeq": "20261200480"
  },
  {
    "id": "nt-20261200412",
    "type": "행정",
    "title": "고용보험료의 지원 대상 및 지원 수준 등에 관한 고시 일부개정안 행정예고",
    "dept": "고용지원실업급여과",
    "date": "2026-12-08",
    "views": 3074,
    "summary": "행정예고 · 고용지원실업급여과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200412",
    "bbsSeq": "20261200412"
  },
  {
    "id": "nt-20261200234",
    "type": "행정",
    "title": "국가직무능력표준 개발·개선 및 폐지 등에 관한 규정 일부개정안 행정예고",
    "dept": "직업능력평가과",
    "date": "2026-12-04",
    "views": 2623,
    "summary": "행정예고 · 직업능력평가과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200234",
    "bbsSeq": "20261200234"
  },
  {
    "id": "nt-20261200233",
    "type": "행정",
    "title": "국가직무능력표준 고시 일부개정안 행정예고",
    "dept": "직업능력평가과",
    "date": "2026-12-04",
    "views": 2944,
    "summary": "행정예고 · 직업능력평가과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200233",
    "bbsSeq": "20261200233"
  },
  {
    "id": "nt-20261101056",
    "type": "행정",
    "title": "장애인 취업지원 업무처리 규정 일부개정(안) 행정예고",
    "dept": "장애인고용과",
    "date": "2026-11-30",
    "views": 3217,
    "summary": "행정예고 · 장애인고용과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261101056",
    "bbsSeq": "20261101056"
  },
  {
    "id": "nt-20261100993",
    "type": "행정",
    "title": "과정평가형 자격 지원단의 구성 및 운영에 관한 규정 일부개정안 행정예고",
    "dept": "직업능력평가과",
    "date": "2026-11-30",
    "views": 2480,
    "summary": "행정예고 · 직업능력평가과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100993",
    "bbsSeq": "20261100993"
  },
  {
    "id": "nt-20261100992",
    "type": "행정",
    "title": "기업자격 정부인정 규정 일부개정안 행정예고",
    "dept": "직업능력평가과",
    "date": "2026-11-30",
    "views": 2679,
    "summary": "행정예고 · 직업능력평가과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100992",
    "bbsSeq": "20261100992"
  },
  {
    "id": "nt-20261100990",
    "type": "행정",
    "title": "국가기술자격 정책심의위원회 운영규정 일부개정안 행정예고",
    "dept": "직업능력평가과",
    "date": "2026-11-30",
    "views": 2015,
    "summary": "행정예고 · 직업능력평가과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100990",
    "bbsSeq": "20261100990"
  },
  {
    "id": "nt-20261100730",
    "type": "행정",
    "title": "안전보건 현황 공시 가이드(안) 행정예고",
    "dept": "산업안전정책과",
    "date": "2026-11-20",
    "views": 13366,
    "summary": "행정예고 · 산업안전정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100730",
    "bbsSeq": "20261100730"
  },
  {
    "id": "nt-20261100621",
    "type": "행정",
    "title": "근로감독관 집무규정(산업안전보건) 전부개정안 행정예고",
    "dept": "안전보건감독기획과",
    "date": "2026-11-17",
    "views": 6934,
    "summary": "행정예고 · 안전보건감독기획과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100621",
    "bbsSeq": "20261100621"
  },
  {
    "id": "nt-20261100581",
    "type": "행정",
    "title": "근로감독관 집무규정 일부개정안 행정예고",
    "dept": "근로감독기획과",
    "date": "2026-11-16",
    "views": 4929,
    "summary": "행정예고 · 근로감독기획과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100581",
    "bbsSeq": "20261100581"
  },
  {
    "id": "nt-20261100576",
    "type": "행정",
    "title": "지방노동감독관 집무규정 제정안 행정예고",
    "dept": "근로감독협력과",
    "date": "2026-11-16",
    "views": 3647,
    "summary": "행정예고 · 근로감독협력과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100576",
    "bbsSeq": "20261100576"
  },
  {
    "id": "nt-20261100575",
    "type": "행정",
    "title": "지방노동감독관 수사규칙 제정안 행정예고",
    "dept": "근로감독협력과",
    "date": "2026-11-16",
    "views": 2900,
    "summary": "행정예고 · 근로감독협력과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100575",
    "bbsSeq": "20261100575"
  },
  {
    "id": "nt-20261100432",
    "type": "행정",
    "title": "명예산업안전감독관 운영규정 일부개정안 행정예고",
    "dept": "안전보건감독기획과",
    "date": "2026-11-13",
    "views": 5030,
    "summary": "행정예고 · 안전보건감독기획과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100432",
    "bbsSeq": "20261100432"
  },
  {
    "id": "nt-20261100429",
    "type": "행정",
    "title": "전문기관의 지정 등에 관한 고시(안) 행정예고",
    "dept": "고용서비스정책과",
    "date": "2026-11-13",
    "views": 2840,
    "summary": "행정예고 · 고용서비스정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100429",
    "bbsSeq": "20261100429"
  },
  {
    "id": "nt-20261100374",
    "type": "입법",
    "title": "고용노동부와 그 소속기관 직제 시행규칙 일부개정령(안) 입법예고",
    "dept": "혁신행정담당관",
    "date": "2026-11-12",
    "views": 2994,
    "summary": "입법예고 · 혁신행정담당관",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100374",
    "bbsSeq": "20261100374"
  },
  {
    "id": "nt-20261100373",
    "type": "행정",
    "title": "산업안전보건업무 수수료 일부개정안 행정예고",
    "dept": "산업안전정책과",
    "date": "2026-11-12",
    "views": 4498,
    "summary": "행정예고 · 산업안전정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100373",
    "bbsSeq": "20261100373"
  },
  {
    "id": "nt-20261100364",
    "type": "입법",
    "title": "산업안전보건법 시행규칙 일부개정령(안) 입법예고",
    "dept": "산업안전정책과",
    "date": "2026-11-12",
    "views": 7184,
    "summary": "입법예고 · 산업안전정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100364",
    "bbsSeq": "20261100364"
  }
];
