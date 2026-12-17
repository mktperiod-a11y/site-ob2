/*
 * 측정 공용 스크립트. 무비시소(site-ms1)의 public/analytics.js 와 같은 규칙이다.
 *
 *   <script src="assets/analytics.js" data-ga-id="G-XXXXXXX" data-ga-host="example.com" defer></script>
 *
 * 하는 일
 *  1. 운영 주소(data-ga-host)에서만 GA4(gtag.js)를 불러온다. 로컬·미리보기 주소에서는 아무것도 보내지 않는다.
 *  2. page_view 는 Google 태그가 화면을 열 때 한 번 보낸다. 콘텐츠ZONE이 ?tab=, ?page= 를
 *     history.replaceState 로 바꾸는 것은 새 화면으로 세지 않는다.
 *     → GA 관리 화면의 "브라우저 기록 이벤트 기반 페이지 변경"은 꺼 둔다(두 번 세지 않게).
 *  3. data-ga-event 가 붙은 요소의 클릭과 폼 제출을 받아 이벤트로 보낸다.
 *     - 매개변수: 같은 요소의 data-ga-* 속성 (data-ga-search-term="..." → search_term)
 *     - 폼: 안쪽 입력칸에 data-ga-param="이름"을 붙이면 그 값을 함께 보낸다
 *     - 폼 안쪽 클릭은 보내지 않는다(제출로 한 번만 센다)
 *  4. 화면 코드가 직접 보내는 이벤트는 window.gtag("event", 이름, 매개변수) 로 받는다.
 *
 * 개인정보(이메일·이름 등)는 어떤 속성에도 넣지 않는다.
 */
(function () {
  var script = document.currentScript;
  var id = script && script.getAttribute("data-ga-id");
  var host = script && script.getAttribute("data-ga-host");
  if (!id || !host || location.hostname !== host) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  // GA4 측정 ID(G-)는 gtag.js 로 바로 보내고, GTM 컨테이너(GTM-)는 gtm.js 를 쓴다.
  var ga4 = /^G-/.test(id);
  if (ga4) window.gtag("config", id);

  var tag = document.createElement("script");
  tag.async = true;
  tag.src = ga4
    ? "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id)
    : "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(id);
  document.head.appendChild(tag);

  // 매개변수 값은 100자까지만 받는다.
  function clip(value) {
    return String(value).trim().slice(0, 100);
  }

  // data-ga-search-term → search_term. data-ga-event 자체는 이벤트 이름이라 뺀다.
  function paramsOf(element) {
    var params = {};
    for (var i = 0; i < element.attributes.length; i++) {
      var attribute = element.attributes[i];
      var match = /^data-ga-(.+)$/.exec(attribute.name);
      if (!match || match[1] === "event") continue;
      params[match[1].replace(/-/g, "_")] = clip(attribute.value);
    }
    return params;
  }

  document.addEventListener(
    "click",
    function (event) {
      var target = event.target;
      var element = target && target.closest ? target.closest("[data-ga-event]") : null;
      if (!element || element.tagName === "FORM") return;
      window.gtag("event", element.getAttribute("data-ga-event"), paramsOf(element));
    },
    true,
  );

  document.addEventListener(
    "submit",
    function (event) {
      var form = event.target;
      if (!form || !form.getAttribute || !form.getAttribute("data-ga-event")) return;
      var params = paramsOf(form);
      var fields = form.querySelectorAll("[data-ga-param]");
      for (var i = 0; i < fields.length; i++) {
        var value = clip(fields[i].value || "");
        if (value) params[fields[i].getAttribute("data-ga-param")] = value;
      }
      window.gtag("event", form.getAttribute("data-ga-event"), params);
    },
    true,
  );
})();
