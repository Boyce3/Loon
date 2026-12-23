const url = $request.url;
const header = $request.headers;
const headopt = header["Operation-Type"] || header["operation-type"];
const isQuanX = typeof $task !== "undefined";

if (url.includes("/mobilepaas.abchina.com.cn:441/mgw")) {
  const listbankabc = [
    "com.bankabc.recommendcenter.homepage.gethpadverinfo",
    "com.abchina.mbank.common.homepage.getStartParam"
  ];
  if (isQuanX) {
    if (listbankabc?.includes(headopt)) {
      $done({ status: "HTTP/1.1 404 Not Found" });
    } else {
      $done({});
    }
  } else {
    if (listbankabc?.includes(headopt)) {
      $done();
    } else {
      $done({});
    }
  }
} else {
  $done({});
}
