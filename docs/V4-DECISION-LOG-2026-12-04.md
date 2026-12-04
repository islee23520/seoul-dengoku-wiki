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
