# v4 결정 기록 (2026-12-04)

소유자 리나가 2026-12-04에 내린 결정, 시나리오 작업으로 미룬 항목, 운영 항목을 한곳에 적는다. `docs/CANON-BIBLE.md`는 세계 설정의 정본이고, 이 문서는 그 위에서 오늘 정해진 것이 어느 파일에 반영됐는지를 찾는 기록이다. 작성자용 문서이며 공개 사이트 페이지가 아니다.

규칙:

- 결정만 적는다. 새 설정·생업·직함·지명을 짓지 않는다. 정해지지 않은 것은 `미정`으로 둔다.
- 비공개 영역(`CANON-BIBLE.md` 10절)의 내용은 여기에 쓰지 않는다.
- 게임 경로는 게임 저장소(`seoul-dengoku`) 기준이다. 위키 경로는 이 저장소 기준이다.
- 시각이 있는 결정은 리나 확인 시각(KST)이다. 시각이 없는 것은 같은 날 확정이다.

## 1. 오늘 결정한 것

| 번호 | 결정 | 반영 위치 |
|---|---|---|
| B23 | 전기 표제 `무공` 줄만 삭제한다. 대체 표제는 두지 않는다. | 게임 `GODOT/data/i18n/ko.csv`(인물 전기), 게임 `GODOT/content/gamedb/gamedb.sql` |
| B2 | 공석 선거 표 점수의 가중치는 관계:봉신:물질:안전 = 1:1:1:1, 자기 점수 사용, 물질·안전 이해는 스탯 기반이다. 국장·청장 명단은 미정이다. | `docs/CANON-BIBLE.md` 9.1, 게임 `GODOT/content/succession/election_rules.json` |
| B8 | 이일섭의 개막 위치는 서울대벤처타운(관악)이다(14:18). 오류2동은 과거 이력으로만 남긴다. 차예원·강민서는 이일섭과의 관계를 유지하고, 공작 표기는 지운다. 이일섭이 아닌 주군은 미정이다. | 위키 `data/sql/090-person-details.sql`(이일섭 업무 위치, 차예원·강민서·이일섭 관계), `data/sql/123-map-holdings.sql`, 게임 `GODOT/content/opening/overrides.json`, `GODOT/data/catalog/OpeningPersonCatalogAsset/` |
| B7 | 조재표는 자유도시들 소속, 이일섭 휘하, 시작은 이일섭 쪽 서울대벤처타운(관악)이다(14:21). 가신 링크 K1003→K998. | 위키 `data/sql/050-wiki-people.sql`, `data/sql/090-person-details.sql`, 게임 `GODOT/content/opening/vassalage.json` |
| B6 | 한재목의 직함·직위·생업은 `미정`이다. 「선출 군주」는 폐기하고 대체 직함을 짓지 않는다. | `docs/CANON-BIBLE.md` 2.10 Q2·6.2, 위키 `data/sql/050-wiki-people.sql`, 게임 `GODOT/data/i18n/ko.csv` |
| B9 | 강남역은 강남구로 세어 아크로 둔다(14:36). 서초구 17역은 자유도시들이다. | 위키 `data/sql/120-map-core.sql`, 게임 `GODOT/content/settlement/station-glance.json`, `GODOT/data/lore/territories.json` |
| B10 | 윤서린(K144)이 보유자이거나 주군인 모든 행과 서초·송파·강동 직영지 행은 보유자·주군을 `미정`(NULL)으로 둔다(14:39). 인물 삭제와 소속 변경은 없다. | 위키 `data/sql/123-map-holdings.sql`, `data/sql/090-person-details.sql`(내장 보유 행), 게임 `GODOT/data/catalog/OpeningFeudalCatalogAsset/OpeningFeudalCatalog.json`, `GODOT/data/lore/holdings.json` |
| B4·B5 | 구가 보이면 정본 2.4로 세 세력에 옮기고, 모호하면 `소속 미정`으로 둔다. 병합 시점 집계(위키 `050` 1,022명): 정부 361, 자유도시들 132, 아크 150, 미정 379. | 위키 `data/sql/050-wiki-people.sql`(`faction_id`, 미정은 `independent`), 게임 `GODOT/data/i18n/ko.csv`(소속) |
| B19 | 세 세력 밖 소속 표시는 지우고 지명은 남긴다. `구의수비대` 18명은 정부다(구의역은 광진구, 정본 2.4). `중립 대전` 인물은 미정이다. 소속 라벨 `대한민국정부`는 `정부`로 쓰고, 동방사·흰십자단 소속 라벨은 두지 않는다(사람별로 위키 소속을 따른다). | 위키 `data/sql/050-wiki-people.sql`, `data/sql/090-person-details.sql`, 게임 `GODOT/data/i18n/ko.csv`, `GODOT/localization/lore/en.json` |
| 최일석 | 최일석(person-1016)은 정부다. | 위키 `data/sql/050-wiki-people.sql`, `data/sql/090-person-details.sql`, 게임 `GODOT/data/i18n/ko.csv` |
| 지방공무원 조직 | 소속 라벨 `서울특별시 지방공무원 조직`은 위키 `090`과 게임에서 모두 지운다(16:32). 해당 36명의 소속은 `정부`이고 직함·생업은 그대로 둔다. | 위키 `data/sql/090-person-details.sql` |
| 무소속 4명 | 장우석·허다온·구찬솔·차유선은 `소속 미정`이다(대전 3명과 같은 처리). | 위키 `data/sql/050-wiki-people.sql`(`faction_id=independent`), `data/sql/090-person-details.sql`, 게임 `GODOT/data/i18n/ko.csv` |
| 관로 누수 점검 | 생업 `관로 누수 점검`은 정본 2.10(물 공급 설정 폐기)에 따라 `미정`으로 둔다. | 위키 `data/sql/050-wiki-people.sql`, 게임 `GODOT/data/i18n/ko.csv` |
| B18 | 시작 화면에 추천으로 보이는 인물은 세 지도자(김연규·이일섭·고예진)뿐이다(14:42). 다른 인물은 열람만 되고 시작할 수 없다. 인물 데이터는 지우지 않는다. | 게임 `GODOT/src/core/opening/opening_person_catalog.gd`(`is_recommended`), `GODOT/data/lore/bookmarks.json` |
| B1 | 국장·청장 명단은 시나리오 작업으로 미룬다(14:40). 명단이 비어 있는 동안 공석 선거는 `ElectionElectorRosterTbd`로 막힌다. | 게임 `GODOT/content/succession/election_rules.json`, `docs/CANON-BIBLE.md` 9.2 |
| B22 | 주요 역(의석) 공석 이벤트 `major_station_seat_vacancy`는 `disabled`로 둔다. 지우지 않는다(14:41). | 게임 `GODOT/content/events/events.json`, `GODOT/content/succession/election_rules.json`(`owner_question`) |

## 2. 시나리오 작업으로 미룬 것

현재 상태만 적는다. 지금 채우지 않는다.

| 번호 | 내용 |
|---|---|
| B1 | 국장·청장 명단. 딸린 꼬리: 류은비의 품계 `국장`과 직위 `흰십자단 단장`의 문구 조정(`docs/CANON-BIBLE.md` 6.2). |
| B3 | 클로당 당수·당원. `parties.json`의 당원은 비어 있고 당수는 `TBD`다. |
| B11 | 한서경의 개막 역할·생업. 직함 `계약 검토 담당`만 정해졌다. |
| B12 | 신종목의 합류 날짜. |
| B13 | 지연희·민웅기의 거처(지도자 곁 역). |
| B15 | 게임 `미정` 생업·직함을 지금 채울지(새 생업은 v4 후속). |
| B21 | 9.1·9.2의 나머지 `TBD`. 딸린 꼬리: 이홍원·정서온·정유라의 `추기경(잠정)`(6.2). |
| B22 | 주요 역(의석)의 범위. 위 1절의 `disabled` 상태를 유지한다. |
| 한재목 | 직함·직위·생업은 `미정`이다. 새 생업은 시나리오 작업에서 정한다. 전기 본문에 남은 옛 생업 서술은 그때 같이 고친다. |
| 조합원 품계 | 위키 `050`에서 품계가 `조합원`인 사람이 110명이다. 정본 2.6 사다리에는 이 품계가 없고, 아크에는 조합이 없다. 결정되지 않았다. |

## 3. 운영 항목

| 번호 | 내용 |
|---|---|
| B16 | 전체 시험 스위트(GdUnit)는 리나가 요청할 때만 돌린다. 지금은 실행하지 않았다. |
| B17 | 3라운드 시뮬레이션은 B1이 정해진 뒤에 한다. |
| B24 | `data/canon/wiki-canon.lock.json` 재고정은 보류 중이다. 시점이 정해지면 한다. |

## 4. 2026-12-11 전수 감사 정합화 결정 (소유자 리나 확정)

| 항목 | 결정 | 반영 위치 |
|---|---|---|
| 아크 표면 거점(강남구 단일) | 표면상 아크 근거지는 강남구 하나다. 서초·송파·강동(양재·암사·천호·길동·고덕·상일·명일·가락·잠실)에 현재 업무·거점이 놓인 기존 `arc` 인력(정서온 `person-1005` 포함)은 모두 `자유도시들`(`free-city`)로 옮기고 직함·본문의 `Arc` 표기를 뗀다. 강남구 핵심 아크 인물(배우진 `person-0116`, 이홍원 `person-0272`, 표지안 `person-0070`, 정유라 `person-0399`)은 아크를 유지하되 옛 강동·서초 관할 및 조합 문구를 강남구·아크 정본에 맞게 정리한다. | 위키 `050`, `090`, `Hostile-Ecology-Index`, `Hostile-Group-G10`, 게임 `gamedb.sql`, `ko.csv`, `en.json` |
| 개별 충돌 인물(현재 소속·거점 기준) | 출생지가 아니라 2126년 개막 시점 현재 소속·거점을 기준으로 맞춘다(위 `12-04` 최일석 행 대체): ① `최일석(person-1016)`은 구로·금천 수방사 무기고 직무에 맞춰 `자유도시들`로 이동하고 폐지 직급 `지방행정서기(8급)` 삭제. ② `정호준(person-0057)`은 강남구 대치1동 업무 거점에 맞춰 `아크`로 이동하고 옛 서초구 양재 본사 수식 정리. ③ `남윤경(person-0374)`은 명동역 역장(`정부`)을 유지하고 송파구 잠실 롯데월드타워 거주 문장 삭제. ④ `신종목(person-1009)`·`신준(person-1010)`은 개막 전 강남 논현2동에서 지내다 강북으로 넘어와 정부(김연규 휘하) 계약자가 되었음을 시점으로 명시. | 위키 `050`, `090`, `CANON-BIBLE.md` 6.2, 게임 `gamedb.sql`, `ko.csv`, `en.json` |
| 품계 사다리와 특수 조직 직제 분리 | `050`·`090`의 품계(`rank`/`rank_ko`/`fields.품계`) 열에는 `CANON-BIBLE.md` 2.6절 계급 사다리 값만 두고, 역이 없는 인물의 직능·보직 직급(`조합원`, `주사`, `경비대원`, `사령관` 등)과 산하 역장이 없는 `백온(person-0246)`·`류은비(person-0323)`의 품계 `국장`은 `일반 시민`으로 통일한다(`대치 대합실 역장 person-0073`은 `역장`, `한재목`·`민웅기`의 `미정`은 유지). 동방사 사령관·흰십자단 단장·응급처치원 등 특수 조직 직제와 생업은 직위·직함·직업 열에 그대로 보존한다. | 위키 `050`, `090`, `CANON-BIBLE.md` 6.2, 게임 `gamedb.sql`, `ko.csv`, `en.json` |
| `050` 세력·소속 단체 동기화 및 잔재 정리 | `050`의 `state_id`·`state_name`·`state_name_ko`를 `faction_id`(`government`/`free-city`/`arc`/`independent`)와 1:1로 맞추고, 비아크 인물의 `Arc` 직함 접두, `B19` `구의수비대` 잔재(`050`·`090`·`110`), `B10` `K144`·`kingdom-s06` 내장 참조(`090`), 에이전트 편집 지시 메타 문장(`090`)을 모두 제거한다. | 위키 `050`, `090`, `110`, 게임 `gamedb.sql`, `ko.csv`, `en.json` |
| OMO당·클로당·겨울 식량·금지어·공식 제목 | ① `OMO당(전임 대통령이 속했던 장부를 쥔 집권당)`·`클로당(야당)` 정의를 위키 세력·총람 문서, `040`, `김연규` 전기, 게임 `parties.json`·`events.json`에 동기화한다. ② `Unit-Roster-and-Tech-Tree`의 정부 식량 `"원종 씨앗으로 안정"` 오기를 정본 겨울 비용 구조로 바로잡는다. ③ `120-map-core.sql`의 `문화교회`는 일반 시설명(`종탑`)으로, 영문 `Arc priests`는 `Arc officiants`로 바꾸고 `canon-terms.json` 검수 패턴과 GDD `v4 이전 자료` 제목 표시를 보강한다. ④ 공식 제목은 위키 사이트 제목인 **`Seoul Metro Dynasties` / `서울 지하철 왕조`**를 정본으로 한다. | 위키 `030`, `040`, `120`, `docs/drafts/*`, `site/build.mjs`, `docs/canon-terms.json`, 게임 `parties.json`, `events.json` |

## 5. 2026-12-12 소설 1~3장 최종본 정본 동기화 (소유자 리나 확정)

| 항목 | 결정 | 반영 위치 |
|---|---|---|
| 지연희(`person-1017`) 역할 변경 | `지연희`의 역할·생업·직함 표기를 `경호원(Bodyguard)`에서 **`수행원(Attendant)`**(`고예진의 측근·수행원` / `Aide and Attendant to Go Ye-jin`)으로 변경한다. 아크 내부 근위는 동방사가 맡고, 지연희는 고예진 개인의 직속 수행원으로서 현장 조사·감청 취합·강북 추격대 인솔 및 타 세력 첫 접촉을 수행한다. | `docs/CANON-BIBLE.md` 2.11·6.1, `data/sql/030`, `050`, `090`, `docs/drafts/*` |
| 아크 기계신체 세례 사지 한정 및 제어 방식 | 외과·신경외과 의사가 없는 아크의 세례는 내장을 이식하지 않고 **팔다리 네 곳(사지)**까지만 기계로 교체하며, 접합부 센서가 어깨나 남은 근육·연골의 움직임을 읽어 구동하는 단순 명령 입력식(`구동 단자`)이다. 생각으로 움직이는 신경 직결은 자유도시 의사가 시술해야 한다. | `docs/CANON-BIBLE.md` 2.3, `data/sql/030`, `docs/drafts/*`, `site/build.mjs` |
| 고예진 1장 확정본 태도·추적 동기 반영 | 구버전 1장 문장 기반 해석(자기 의심 억압·사람을 잃고 싶지 않은 마음)을 대체하여, 고예진이 자신보다 나은 지성(AI)을 수리해 이용하고 세례를 스스로 푼 개종자들과 백야의 이탈을 기존 계산 밖의 새로운 변수(데이터)로 보아 직접 확인하려 `"살려서"` 데려오라 명하는 1장 확정본 기준으로 정리한다. | `docs/CANON-BIBLE.md` 2.3 |
