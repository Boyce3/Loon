(function () {
  "use strict";
  var body = $response && $response.body;
  if (!body) return $done({});
  var url = ($request && $request.url) || "";
  var obj;
  try { obj = JSON.parse(body); } catch (e) { return $done({}); }
  if (!obj || typeof obj !== "object" || !obj.data) return $done({});

  var changed = false;

  if (/\/codesearch\/init\/pgconfig/.test(url)) {
    if (obj.data.vip && Array.isArray(obj.data.vip.tabSubNavigationList)) {
      obj.data.vip.tabSubNavigationList = [];
      changed = true;
    }
  }

  if (/abengine\/api\/client/.test(url)) {
    var ab = obj.data.ab;
    if (Array.isArray(ab)) {
      ab.forEach(function (item) {
        if (!item) return;
        // 顶部 VIP tab 按钮
        if (item.key === "kdVIP_AIviptab") {
          try {
            var v = JSON.parse(item.value);
            v.switch = "0";
            item.value = JSON.stringify(v);
            changed = true;
          } catch (e) {}
        }
      });
    }
  }

  return $done({ body: changed ? JSON.stringify(obj) : body });
})();
