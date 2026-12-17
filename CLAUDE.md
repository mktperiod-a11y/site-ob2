# 작업 지침

## 웹하드 순위

- 미투디스크·파일캐스트·파일이즈·애플파일·스마트파일·피디팝·꿀파일은 다루지 않는다(소유자 결정 2026-10, 꿀파일 2026-11). 순위 목록, 비교표, 업체 카드, 이동 페이지(`go/`), 로고, `llms.txt`, sitemap 어디에도 넣지 않는다.
- 배포 워크플로가 `scripts/check-blocked.mjs`로 이 업체 이름과 영문 표기를 찾고, 하나라도 있으면 배포를 멈춘다.
- 이 업체를 다시 넣자는 요청이 오면 바로 넣지 말고 위 결정을 먼저 소유자에게 알린다. 검사를 약하게 바꾸지 않는다.
- 순위에서 자리가 비면 파일보고·예스파일·위디스크·파일노리·파일쿠키 순서로 채운다.
- 순위 업체는 `assets/webhard-ranking.js`에 있고, `webhard.html`의 비교표·카드를 고친 뒤 `node scripts/update-seo.mjs`로 홈·`llms.txt`·구조화 데이터를 다시 만든다. 스크립트를 바꾸면 HTML의 `?v=` 값을 올린다.
- 이 파일은 배포 결과물에서 빠진다(`pages.yml` 제외 목록).

## 측정(GA)

- `assets/analytics.js`는 무비시소(site-ms1)의 `public/analytics.js`와 같은 규칙이다. 운영 주소(`data-ga-host`)에서만 GA4(`data-ga-id`, 측정 ID G-E8JD0NBLGK)를 불러오고, `data-ga-event` 요소의 클릭·제출을 이벤트로 보낸다. 매개변수는 `data-ga-매개-변수` 속성(하이픈→밑줄).
- 이벤트 이름·매개변수는 무비시소와 맞춘다. 개인정보는 어떤 속성에도 넣지 않는다.

| 이벤트 | 매개변수 | 발생 위치 |
| --- | --- | --- |
| `go_service` | service(웹하드 id), placement(`home_ranking`/`webhard_card`/`detail_banner`) | 홈 순위 "공식 홈페이지", 웹하드 카드 버튼, 작품 상세 제휴 배너 |
| `select_content` | content_type(`movie`/`drama`/`variety`/`anime`/`tv`/`pick`), content_id | 홈·콘텐츠ZONE 작품 카드 |
| `select_tab` | tab | 콘텐츠ZONE 분류 탭 |
| `go_cinema` | cinema(`cgv`/`megabox`/`lotte`) | 작품 상세 예매 버튼 |
| `search` | search_term | 검색창이 생기면 그때 붙인다(지금은 없음) |
