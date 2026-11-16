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
  "fetchedAt": "2026-11-16T03:24:53",
  "baseDate": "2026-11-16"
};

window.LAW_DATA.notices = [
  {
    "id": "nt-20261100432",
    "type": "행정",
    "title": "명예산업안전감독관 운영규정 일부개정안 행정예고",
    "dept": "안전보건감독기획과",
    "date": "2026-11-13",
    "views": 1384,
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
    "views": 965,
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
    "views": 1194,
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
    "views": 1595,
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
    "views": 2066,
    "summary": "입법예고 · 산업안전정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100364",
    "bbsSeq": "20261100364"
  },
  {
    "id": "nt-20261100363",
    "type": "입법",
    "title": "산업안전보건법 시행령 일부개정령(안) 입법예고",
    "dept": "산업안전정책과",
    "date": "2026-11-12",
    "views": 2255,
    "summary": "입법예고 · 산업안전정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100363",
    "bbsSeq": "20261100363"
  },
  {
    "id": "nt-20261100113",
    "type": "입법",
    "title": "건설근로자의 고용개선 등에 관한 법률 시행령 일부개정령(안) 입법예고",
    "dept": "지역산업고용정책과",
    "date": "2026-11-04",
    "views": 3154,
    "summary": "입법예고 · 지역산업고용정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100113",
    "bbsSeq": "20261100113"
  },
  {
    "id": "nt-20261100031",
    "type": "행정",
    "title": "출산전후휴가 급여등 상한액 고시 개정안 행정예고",
    "dept": "고용문화개선정책과",
    "date": "2026-11-02",
    "views": 4596,
    "summary": "행정예고 · 고용문화개선정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261100031",
    "bbsSeq": "20261100031"
  },
  {
    "id": "nt-20261000837",
    "type": "행정",
    "title": "위험기계·기구 안전인증 고시 일부개정안 행정예고",
    "dept": "산업안전기준과",
    "date": "2026-10-23",
    "views": 7740,
    "summary": "행정예고 · 산업안전기준과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261000837",
    "bbsSeq": "20261000837"
  },
  {
    "id": "nt-20261000814",
    "type": "행정",
    "title": "정의로운전환 특별지구의 지정기준 등에 관한 고시(안) 제정 행정예고",
    "dept": "산업전환일자리지원단",
    "date": "2026-10-23",
    "views": 4786,
    "summary": "행정예고 · 산업전환일자리지원단",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261000814",
    "bbsSeq": "20261000814"
  },
  {
    "id": "nt-20261000001",
    "type": "입법",
    "title": "산업안전보건법 시행령 일부개정령(안) 입법예고",
    "dept": "산업안전정책과",
    "date": "2026-10-01",
    "views": 15120,
    "summary": "입법예고 · 산업안전정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261000001",
    "bbsSeq": "20261000001"
  },
  {
    "id": "nt-20260900901",
    "type": "입법",
    "title": "국민 평생 직업능력 개발법 시행규칙 일부개정령안 입법예고",
    "dept": "직업능력정책과",
    "date": "2026-09-30",
    "views": 7073,
    "summary": "입법예고 · 직업능력정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900901",
    "bbsSeq": "20260900901"
  },
  {
    "id": "nt-20260900900",
    "type": "입법",
    "title": "국민 평생 직업능력 개발법 시행령 일부개정령안 입법예고",
    "dept": "직업능력정책과",
    "date": "2026-09-30",
    "views": 6856,
    "summary": "입법예고 · 직업능력정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900900",
    "bbsSeq": "20260900900"
  },
  {
    "id": "nt-20260900791",
    "type": "입법",
    "title": "국가기술자격법 시행령 일부개정령안 입법예고",
    "dept": "직업능력평가과",
    "date": "2026-09-28",
    "views": 8553,
    "summary": "입법예고 · 직업능력평가과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900791",
    "bbsSeq": "20260900791"
  },
  {
    "id": "nt-20260900747",
    "type": "행정",
    "title": "사업장 위험성평가에 관한 지침 전부개정고시(안) 행정예고",
    "dept": "산재예방지원과",
    "date": "2026-09-23",
    "views": 23475,
    "summary": "행정예고 · 산재예방지원과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900747",
    "bbsSeq": "20260900747"
  },
  {
    "id": "nt-20260900739",
    "type": "입법",
    "title": "산업안전보건법 시행규칙 일부개정령(안) 입법예고",
    "dept": "산업안전정책과",
    "date": "2026-09-23",
    "views": 13056,
    "summary": "입법예고 · 산업안전정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900739",
    "bbsSeq": "20260900739"
  },
  {
    "id": "nt-20260900738",
    "type": "입법",
    "title": "산업안전보건법 시행령 일부개정령(안) 입법예고",
    "dept": "산업안전정책과",
    "date": "2026-09-23",
    "views": 11835,
    "summary": "입법예고 · 산업안전정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900738",
    "bbsSeq": "20260900738"
  },
  {
    "id": "nt-20260900701",
    "type": "입법",
    "title": "고용보험법 시행규칙 일부개정령안 입법예고",
    "dept": "고용보험기획과",
    "date": "2026-09-22",
    "views": 7515,
    "summary": "입법예고 · 고용보험기획과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900701",
    "bbsSeq": "20260900701"
  },
  {
    "id": "nt-20260900700",
    "type": "입법",
    "title": "고용보험법 시행령 일부개정령안 입법예고",
    "dept": "고용보험기획과",
    "date": "2026-09-22",
    "views": 6481,
    "summary": "입법예고 · 고용보험기획과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900700",
    "bbsSeq": "20260900700"
  },
  {
    "id": "nt-20260900688",
    "type": "입법",
    "title": "고용산재보험료징수법 시행령 일부개정령안 입법예고",
    "dept": "고용보험기획과",
    "date": "2026-09-22",
    "views": 6717,
    "summary": "입법예고 · 고용보험기획과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900688",
    "bbsSeq": "20260900688"
  },
  {
    "id": "nt-20260900681",
    "type": "입법",
    "title": "직업안정법 시행규칙 일부개정령안 입법예고",
    "dept": "고용서비스정책과",
    "date": "2026-09-22",
    "views": 2215,
    "summary": "입법예고 · 고용서비스정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900681",
    "bbsSeq": "20260900681"
  },
  {
    "id": "nt-20260900680",
    "type": "입법",
    "title": "직업안정법 시행령 일부개정령안 입법예고",
    "dept": "고용서비스정책과",
    "date": "2026-09-22",
    "views": 1923,
    "summary": "입법예고 · 고용서비스정책과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900680",
    "bbsSeq": "20260900680"
  },
  {
    "id": "nt-20260900656",
    "type": "행정",
    "title": "산업재해예방시설자금 융자금 지원사업 및 클린사업장 조성지원사업 운영규정 일부개정안 행정예고",
    "dept": "산업안전기준과",
    "date": "2026-09-21",
    "views": 3037,
    "summary": "행정예고 · 산업안전기준과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900656",
    "bbsSeq": "20260900656"
  },
  {
    "id": "nt-20260900632",
    "type": "행정",
    "title": "노동감독관 수사규칙 훈령 제정안 행정예고",
    "dept": "근로감독기획과",
    "date": "2026-09-18",
    "views": 4115,
    "summary": "행정예고 · 근로감독기획과",
    "url": "https://www.moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20260900632",
    "bbsSeq": "20260900632"
  }
];
