// 뚝딱 안내문 (/DDUKDDAK/) - 오프라인 지원 서비스 워커
// 범위: self.registration.scope = .../DDUKDDAK/
// v21: 민철보드(/MinCheol/) 저장소에서 DDUKDDAK 저장소로 분리 배포.
//      manifest에 고유 id(/DDUKDDAK/), start_url·scope를 절대 경로로 명시 → 캐시를 새로 받도록 버전 갱신
// v22: 제목 예시·빠른 문구 0.45초 길게 누르기 개선(흔들림 20px 허용, touch-action pan-y,
//      고치기 화면 열릴 때 반짝·진동·바로 입력). 새 파일을 받도록 버전 갱신
// v23: 제목 예시 고치기를 '버튼 제목'만 바꾸도록 단순하게 (기본 내용 칸 없음, 저장해도 내용은 그대로)
// v24: 제목 예시 4개로 줄이고, 1단계는 제목만 · 2단계 빠른 문구는 '덧붙이기'가 아니라 '바꾸기',
//      기본 내용은 비우고 안내 예시는 placeholder로, 안내 띠는 폭 맞춤
// v25: 긴 문구 버튼이 단어 중간에서 끊기지 않게 (word-break:keep-all)
// v26: 2단계 순서를 내용 입력 → 빠른 문구 4개 → 날짜 넣기 → 밑줄 그을 말로 바꿈
// v27: 폰에서 자판이 올라올 때 미리보기 띠가 화면 위로 잘려 나가던 문제 수정
//      (보이는 화면 기준으로 붙박이 · 한 줄 배치를 그리드 대신 보통 흐름으로)
// v28: 1단계 '제목 고르기' 머리 줄 오른쪽에 제목 색상 4개(빨강·파랑·초록·검정) 추가.
//      미리보기·인쇄·사진(PNG)·보관 양식·최근 기록에 색을 함께 저장
// v29: 종이 가장자리 여백(10mm→5.8mm)과 테두리 안쪽 여백을 줄여 종이를 꽉 채우고,
//      짧은 제목('누수 주의')이 더 크게 들어가도록 제목 몫을 넓힘. 새 파일을 받도록 버전 갱신
// v30: 2단계 내용 입력 예시(placeholder)에서 '작업합니다.' 뒤 띄어쓰기가 붙어 보이던 것 수정
//      ('작업합니다.잠시' → '작업합니다. 잠시'). 새 파일을 받도록 버전 갱신
// v31: 처음 화면 미리보기에 '제목 / 내용' 예시를 보여 준다 (#9184). 제목 칸 기본값을 비우고
//      (placeholder로 예시 안내), 제목·내용이 모두 비면 인쇄·사진·카톡 대신 안내 문구.
//      앱을 열기만 해도 저장되던 옛 기본 제목 '누수 주의'만 있는 기기는 1회 빈 처음 화면으로.
// v32: 맨 아래 관리 설정에서 중복되는 '✏️ 예시 편집·문구 편집' 버튼을 빼고 기본값 되돌리기만 남김 (#9220).
//      (예시·문구는 0.5초 길게 누르기로 고치므로 편집 버튼이 필요 없음)
// v33: 사진으로 받기·카톡으로 보내기 저장을 PNG에서 고화질 JPG(image/jpeg, quality 0.95, .jpg)로 변경 (#9245)
// v34: '💬 카톡으로 보내기' → '📤 공유하기'로 이름 변경, PC처럼 파일 공유를 지원하지 않는 곳에서는 버튼을 감춤 (#9270)
// v35: PC(넓은 화면 min-width:981px)에서는 '⚡ 빠른 방법(말로 쓰기·카톡 붙여넣기)' 섹션을 감춤 (#9300)
// v36: '카톡 공지 붙여넣기' → '📋 글 붙여넣기'로 이름을 풀어 씀 (문자·카톡 등 복사한 글 공통), 공유 안내 문구도 일반화 (#9311)
// v37: PC(넓은 화면)에서는 '📤 공유하기'도 감춤 — PC는 인쇄·사진으로 받기 두 가지만 (#9270)
// v38: v33에서 주석 한 줄을 잘못 닫아 toast·safeTitle·needRealText가 주석에 묻혔던 것을 되살림
//      (v33~v37에서 안내 문구가 뜨지 않고 '사진으로 받기'·공유가 동작하지 않던 문제)
// v39: 본문 보호 비율 0.62 → 0.76(1줄)/0.78(2줄 이상) — '주차 금지' + 2줄에서 본문이 41px로
//      쪼그라들지 않고 크게(제목 238→189, 본문 41→63) 나오게 (#9346)
// v40: 제목 예시·빠른 문구를 길게 눌러 기본값을 고치는 동안 휴대폰 미리보기 띠를 자동으로 접고,
//      고치기 창을 닫으면 원래(펼침)대로 되돌림 (#9450). 저장된 접기 설정은 바꾸지 않음
// v41: 고치기 창을 닫아 미리보기가 다시 펼쳐질 때 보던 버튼 자리가 화면에서 밀리지 않게 스크롤 보정 (#9499).
//      안내 문구 '누르면 빨간 밑줄'·'아래 1번부터'의 띄어쓰기가 줄바꿈에서도 붙어 보이지 않게 묶음
// v42: '말로 쓰기' 안내를 삑(제목)·삐빅(내용) 소리로만 바로 듣게 단순화 (#9554 → #9570).
//      안드로이드 크롬에서 소리가 안 나오던 TTS 말로 안내(speechSynthesis)와 말로/삑 소리 전환 버튼을 뺌
// v43: 앱 조작 화면(폰·PC UI)만 taste-skill 원칙으로 다듬음 — 평평한 와인 헤더, 1px 헤어라인 카드,
//      단일 와인 강조색(선택·주요 동작), 조용한 도움말 줄, 플랫 버튼. 인쇄용 A4 캔버스·기능은 그대로
const CACHE_NAME = 'ddakddak-notice-v43';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(ASSETS.map((url) =>
        fetch(new Request(url, { cache: 'reload' }))
          .then((res) => (res && res.ok ? cache.put(url, res) : null))
          .catch(() => null)
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        // 같은 도메인의 루트 앱 캐시(mincheol-board-*)는 지우지 않는다.
        // 예전 /MinCheol/notice/에 있던 ddakddak-notice-v20 캐시는 새 주소의 v21로 정리된다.
        keys.filter((key) => key.startsWith('ddakddak-notice-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (!req.url.startsWith(self.location.origin)) return;

  const scopePath = new URL(self.registration.scope).pathname; // /DDUKDDAK/
  const url = new URL(req.url);
  // 이 앱 범위(/DDUKDDAK/) 밖의 요청은 건드리지 않는다 (민철보드 /MinCheol/ 앱 보호)
  if (!url.pathname.startsWith(scopePath)) return;

  const isHTML = req.mode === 'navigate' ||
    url.pathname === scopePath ||
    url.pathname === scopePath + 'index.html';

  if (isHTML) {
    // 네트워크 우선: 최신 HTML을 받아 캐시에 넣고, 오프라인이면 캐시 사용
    event.respondWith(
      fetch(req.url, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put('./', copy.clone());
              cache.put('./index.html', copy);
            });
            return res;
          }
          return caches.match(req, { ignoreSearch: true }).then((cached) => cached || res);
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then((cached) => cached || caches.match('./index.html'))
          .then((cached) => cached || caches.match('./'))
        )
    );
    return;
  }

  // 정적 자산은 캐시 우선
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => new Response('오프라인 상태입니다.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }));
    })
  );
});
