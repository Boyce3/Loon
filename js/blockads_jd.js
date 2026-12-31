// JDPure.v18.js — 京东 16.2+ / 京东外卖 界面精简与去广告脚本 (Hey-sayiwanna) — Loon 版
// v18(Loon)：开关改为 Loon [Argument] switch 开关按钮；新增「我的页保留 PLUS 会员横幅」「我的页保留足迹/收藏/关注栏」两个开关；v18.37 起默认值：仅「我的页保留[足迹]」默认开，其余（保留特价 / 保留新品 / 保留 PLUS 会员横幅 / 保留钱包）默认关
//      首页推荐流删商品卡下方 tendency 紫色小尾巴，过滤「您是不是在找」卡片与伪装成商品卡的满意度/体验调研问卷卡，新版 uniformRecommend9c 同步清理；
//      商品详情页去「Ai 使用说明」胶囊（wareBusiness 的 markerCollect.paperBook 与 sku_interp_attrs.ai_info）；
//      搜索结果页去「AI导购新体验」引导条、「大家都在搜」卡片与「热门价格选择」价格筛选条（searchX 的 JDSP 多帧二进制事件流按原始字节清空 data.guideShopping / data.middleTags / data.priceAlternate，需 Loon binary_body_mode=true；search 明文响应同步清 middleTags 与 guideShopping）；
//      比价/价格保护页去右侧「调研问卷」（priceProMenu 的 showQuestionnaire 置 "0" 并清空 questionnaireUrl）；
//      白条频道页去「至高可得 24期免息」横幅与「借款享14天免息」专属补贴（getBtForH5 的 goodGiftAreaVo）；
//      钱包页去右上角「领鸡蛋」动图入口与右下角「抽800元」发票抽奖悬浮红包；
//      订单列表页去「我的常购」推荐模块（newPurchaseWareCheck 的 purchaseOrder）；搜索页搜索历史下方「我的常购」（searchMiddle 的 purchaseWareInfo）；
//      「我的」页去「等待收货…」灰色提示条（personinfo 的 tnData.logisticsInfo）、「超级18」活动横幅（tnData.bigSaleFloor）与「收藏」图标上的「较收藏时降¥2」动态气泡（personInfoAsync 的 motionDataList）；消息页去「打开系统通知」黑色提示条（basicConfig 的 pushGuideSwitch）；
//      订单列表页去订单卡上的营销引导条：queryListAsyncInfo 的 data.guide（开卡、宽带、延保、返京豆等）整段清空；newUserAllOrderList 与订单各状态页（待付款/待收货/待使用/已完成/待评价）的 orderList[*].operateGuideFloor（买后必看、白条账单、「需27年01月09日前完成收货」黄条等）逐项删除；搜索订单页与订单各状态页去搜索结果下方的商品推荐流（searchOrder / wait4Payment / wait4Delivery 等 showRecommend 置 false）；
//      足迹页去「¥300 限时补贴」 coupon 弹窗（browseHistory 的 newHistoryList[*].data[*].couponInfo）；收藏页去右下角「AI省钱」悬浮图标（活动 H5 页 floorList / floatLayerList 中的 picWords="AI省钱" 楼层）；关注「店铺」页去右下角红色「1分试」悬浮图标（SSR window.__react_data__ 的 floatLayer 楼层与 floatLayerList）；
//      售后/退换页去顶部绿色「聚力向善 守护成长」公益横幅与「寄件用京东快递·上门取送上门」横幅（ase_mc_commonQuery 的 banner_config 中 gybanner.png / jdwlbanner_1.jpg 条目），
//      去「处理中」「待评价」tab 下方的商品推荐流（intelligentRecommendSku 的 data.recommendSkuInfoList）；
//      评价中心页去左下角「限时送京豆 / 去领取」倒计时悬浮挂件（getUserAggregateCommentList 的 result.userAwardTaskInfo）与「评价官专享1分钱领好物」橙色横幅（getCommentCenterInfo 的 trial* 字段）；
//      消息页「优惠」下「活动日历」（queryMessagesV1326 的 headItemList 活动日历楼层与 taroConfig.message_activity_calendar_entry）；购物车加购后底部「续费PLUS本单即可用补贴」横幅（cart 的 cartInfo.plusHelperInfo）；清空购物车后「推荐榜单」与「优惠福利」券卡（cartRemove / cart 的 emptyCartRecommendFloor、coupon）；
//      物流详情/运输中页与订单详情页去「顺手寄1分起」「85折寄件券待使用」「优惠待使用 寄件最高立减10元」「添加小组件到桌面」与「你可能还喜欢」商品推荐（orderTrackBusiness 的 floors / others.showRecommendation，uniformRecommend 的 OrderCenter_Follow/Detail 与 userFlagInfo+dmTitle 响应特征兜底），去「等快递抢优惠」券楼层（obtainBffGrowingInfo 的 data.floorList）；
//      取消/退款订单详情页去「不满意？为您精心挑选以下商品」复购推荐楼层（queryFloorDetailInfo 的 async_recommendRepurchaseFloor，v18.31 实测已确认）；
//      消息页「物流」下「你可能还需要」相似商品挂载（queryMessages 的 taroConfig.jd_message_floor_mount_similar_products 与 querySimilarProducts 的 showList，v18.32 实测已确认）；
//      订单列表页去「智能筛选」tab（newUserAllOrderList 的 orderTabs 中 functionId=getAiPoweredServiceInfo，v18.33）；
//      「我的」页资产卡上方白卡位（「新到 280元券」「临期 200元券 距失效还有…」倒计时、「今日必领权益」「至高领66京豆」等轮播）= personinfoBusiness 资产楼层 tnData.equityWhiteCard，v18.34 整项删除；
//      v18.35：新版资产模板 jdmine_equityFloor_v26 把顶栏写死（equity_box 上边距固定 54tp、equity_top 无显示条件），数据删光照样留一块白和一个「>」箭头 ⇒ 资产楼层改用京东旧版模板 jdmine_simpleAssetsTN_new@15.34.0（没有顶栏，数据字段同新版，md5 7ca7d7d519068771032dafb71b78944f 已核对）；
//      v18.39：「我的」页钱包开关对应整块钱包区（新版为三合一楼层 threeInOneFloor_v26：钱包 + 京东服务 + 互动游戏，原 v18.38 只剔钱包列不对），关闭时整层隐藏；足迹/收藏/关注栏新版楼层名为 behaviorFloor / behaviorFloor_v26 / jdmine_behavior_move（tnData.behaviorList 含 liulanjilu/shangpinguanzhu/dianpuguanzhu），「保留[足迹]」打开时这些楼层一并放行（之前只放行 actionTNFloor，新版被 DROP 误删，v18.38 误判为京东不再下发）；
//      v18.36：底栏「东东」AI 图标相关改动全部移除（readCustomSurfaceList 不再处理，底栏/悬浮球恢复客户端原样，AI 入口由京东 App 自带设置关闭）；「我的」页资产卡旧模板替换（v18.34/v18.35）保留；
//      v18.40：去掉「我的」页顶部红色换肤背景 —— readCustomSurfaceList 的 modeMap.normal.head 里 pageCode=MYJD_TOP_BGIMAGE（红底「福」字渐变顶图）与 MYJD 的 imageUrl/imageUrlMd5 清空、colorType 置 DARK；personinfoBusiness 的 userInfoFloor_v26.headStyleConfig.textStyle.scope.light 由 #FFFFFF 改 #1A1A1A（头部白底深字，图标同步描深色）；其它页面皮肤与底部导航不动；
//      v18.41：去掉商品详情主图左下角「东东」狗头入口 —— wareBusiness 的 imageInfo.mainPicAigcInfo（{aigcType:"2", tag:"DONG_DONG"}）整段剪掉；mainAiHighlight 的 mainPicAigc 置空（aigcType "0"、ddIcon/ddUrl 清空、isShrinkAnimated "0"）；
//      v18.42：足迹页顶部「你近3天浏览了4款网络存储 · 对比一下」AI 选品对比卡 —— browseHistory 的 aiChooseEntry 整段删除，hasAiChoose 置 false，清空 aiChooseId/aiChooseEdition/aiEntryType/aiEntryPriorityType；
// v17：新增开关「我的页保留钱包」（默认关）：打开后京东「我的」的钱包栏（白条 / 金条 / 银行卡 / 钱包）和京东外卖「我的」的钱包楼层原样保留
// v16：京东外卖 App 首页顶部「钓个外卖」横条和「超级补贴」恢复原样（v15 的空楼层占位会多出一条白条），京东 App 秒送页照旧去掉
// v15：修京东外卖 App 首页第一家店被筛选栏盖住（外卖首页顶部楼层删空后 App 排版算错，现在留一个内容为空的楼层占位）
// v14：新品页连分页懒加载的楼层也一起藏（页面数据里的 paginationFlrs 名单）；外卖首页 / 翻页、搜索热榜先看有没有要去的东西，没有就不解析；
//      模块里把商品曝光 / 广告点击上报（sh.jd.com、ccc-x.jd.com）本地回成功，jddebug.com 探测域名直接解析到 0.0.0.0，不再等 DNS 超时
// v13：商品页去底部「您有 1 个红包即将过期」黄条（wareBusiness 的 BottomTipBar）和分享键上的「领福利」气泡（queryWechatDomainActivity_jsf）；
//      新品页改成「只藏不删」：v12 把楼层从页面数据里删掉，和服务器先渲染好的页面对不上，商品流顶上的分类就只剩文字了；
//      现在页面数据只去悬浮广告，其余楼层用样式藏起来；秒送购物页去右下角「下单返现」悬浮窗；
//      商品详情请求去掉 available-dictionary 头（模块里），服务器就不会回 Surge 解不开的字典压缩（dcb），脚本才处理得到
// v12：外卖「我的」去「每日赚钱 · 超级月卡 · 领券中心 · 亲密卡 · 签到领券」一排；
//      首页顶栏「特价」「新品」直接打开商品页，不再套多分栏容器（顶部「推荐 / 特价二手」「新品推荐 / 新奇集市…」那排没了）；
//      新品页只留商品流，去掉新发布 / 十点抢新 / 尖货抽签 / 天天领红包和悬浮广告；
//      秒送翻页接口 hours_feeds_page 也去插播横幅；
//      试关京东私有加密通道（basicConfig JDCronet 开关）：外卖往下滑时翻页请求先走私有通道被拒、要等十来秒才改走 HTTPS，就是「加载中」卡住的原因
// v11：只剩两个开关（顶栏保留「特价」「新品」），首页图标、特价分栏、搜索热榜、秒送常点 / 购物页图标 / 外卖横条全去，按 functionId 分发
// 整个脚本包在 try 里：任何意外都直接放行原响应，绝不让 Surge 干等到超时（那样 App 会卡住）
function jdpure() {
  const url = ($request && $request.url) || "";
  const ua = (() => { const h = ($request && $request.headers) || {}; for (const k of Object.keys(h)) if (k.toLowerCase() === "user-agent") return String(h[k]); return ""; })();

  // 1. 开关：Loon [Argument] 传来的对象（switch 是 true/false）→ 兼容旧 Surge 字符串参数 → 京东「设置 → 去广告设置」里保存的值（优先）
  const args = { top_keep_tejia: 0, top_keep_new: 0, keep_wallet: 0, keep_plus: 0, keep_behavior: 1 };
  const ARG_MAP = {
    "顶栏保留特价": "top_keep_tejia", "顶栏保留新品": "top_keep_new", top_keep_tejia: "top_keep_tejia", top_keep_new: "top_keep_new", keep_tejia: "top_keep_tejia", keep_new: "top_keep_new",
    "我的保留钱包": "keep_wallet", keep_wallet: "keep_wallet",
    "我的保留PLUS会员横幅": "keep_plus", keep_plus: "keep_plus",
    "我的保留足迹收藏栏": "keep_behavior", keep_behavior: "keep_behavior"
  };
  const store = typeof $persistentStore !== "undefined" ? $persistentStore : null;
  const readStore = (k) => { try { return store ? store.read(k) : null; } catch (_) { return null; } };
  const writeStore = (v, k) => { try { if (store) store.write(v, k); } catch (_) {} };
  const toBool = (v) => {
    if (typeof v === "boolean") return v ? 1 : 0;
    if (typeof v === "number") return v ? 1 : 0;
    const s = String(v).trim().toLowerCase();
    return (s === "true" || s === "1") ? 1 : 0;
  };
  const setArg = (k, v) => {
    const key = ARG_MAP[k];
    if (!key || v === "" || v == null) return;
    if (typeof v === "string" && v.indexOf("{{{") >= 0) return;
    args[key] = toBool(v);
  };
  const ORDER = ["top_keep_tejia", "top_keep_new", "keep_wallet", "keep_plus", "keep_behavior"];
  // Loon 插件对象参数：$argument 是 { 开关名: true/false }
  if ($argument && typeof $argument === "object") {
    for (const k of Object.keys($argument)) setArg(k, $argument[k]);
  }
  // 字符串参数，支持三种写法：
  //   ① 数组（Loon 老配置）："[true,false,false,false,false]" / "[1,0,0,0,0]"
  //   ② 旧 Surge：顶栏保留特价=1&顶栏保留新品=0
  //   ③ 单个 1/0
  else if (typeof $argument === "string" && $argument) {
    let a = $argument.trim();
    if (a.charAt(0) === "[" && a.charAt(a.length - 1) === "]") {
      const parts = a.slice(1, -1).split(",").map((x) => x.trim().replace(/^["']|["']$/g, ""));
      let idx = 0;
      for (const p of parts) {
        const eq = p.indexOf("=");
        if (eq > 0) setArg(p.slice(0, eq).trim(), p.slice(eq + 1).trim());
        else if (idx < ORDER.length) { args[ORDER[idx]] = toBool(p); idx++; }
      }
    } else if (a.indexOf("&") >= 0 || a.indexOf("=") >= 0) {
      for (const pair of a.split("&")) {
        const eq = pair.indexOf("=");
        if (eq <= 0) continue;
        let k = pair.slice(0, eq).trim(), v = pair.slice(eq + 1).trim();
        try { k = decodeURIComponent(k); v = decodeURIComponent(v); } catch (_) {}
        setArg(k, v);
      }
    } else if (ARG_MAP[a]) {
      setArg(a, "1");
    }
  }
  // 开关唯一来源：Loon 面板参数（已去掉 App 内「去广告设置」网页，不再读取本地保存值）
  // 顺手清掉历史遗留的本地保存值，避免旧设置干扰
  try { if (store && store.read("JDPure_settings")) store.write(undefined, "JDPure_settings"); } catch (_) {}
  // 2. 请求阶段：一律放行（App 内设置页已移除）
  if (typeof $response === "undefined") return $done({});
  // v18.15：核心脚本启用 Loon binary_body_mode=true 后 $response.body 是 Uint8Array；
  //   searchX 的 JDSP 事件流帧头带二进制长度，必须按原始字节处理，不能转成字符串再写回
  const rawBody = $response ? $response.body : "";
  let body = "";
  if (rawBody && typeof rawBody !== "string") {
    if (rawBody.length >= 16 && rawBody[0] === 0x4a && rawBody[1] === 0x44 && rawBody[2] === 0x53 && rawBody[3] === 0x50) {
      const out = patchJdsp(rawBody);
      return $done(out ? { body: out } : {});
    }
    body = utf8Decode(rawBody);
  } else if (typeof rawBody === "string") {
    body = rawBody;
  }
  if (body.length < 10) return $done({});

  // 3. H5 活动页（秒送「购物」页 / 新品页）
  if (/\/mall\/active\/(?:3qiRpDyYgnnYFbuzuTatBgbKdtFr|3ejBfFZtaQMQ4RYpBxHekmm9vyrs)\//.test(url)) return h5Page();
  // v18.24：收藏页右下角紫色「AI省钱」悬浮图标由活动 H5 页的 floorList / floatLayerList 下发，文本级剪掉对应对象
  if (/^https?:\/\/pro\.m\.jd\.com\/mall\/active\/3DNQ5L4CdX3wSLa8ZdzjNM11eapj\//i.test(url)) {
    const cut = cutAiSaveIcon(body);
    return $done(cut === body ? {} : { body: cut });
  }
  // v18.30：关注「店铺」页右下角红色「1分试」悬浮图标（SSR window.__react_data__ 的 floatLayer 楼层 / floatLayerList，图片 015309009057e863.gif）
  if (/^https?:\/\/pro\.m\.jd\.com\/mall\/active\/2WUEUPEgJ6bMgeW6CatRVTViJ9xU\//i.test(url)) {
    const mark = "window.__react_data__ = ";
    const st = body.indexOf(mark);
    const a = st < 0 ? -1 : st + mark.length;
    const b = a < 0 ? -1 : body.indexOf("\n", a);
    if (b > a) {
      let raw = body.slice(a, b).trimEnd();
      const semi = raw.endsWith(";");
      if (semi) raw = raw.slice(0, -1);
      let d = null;
      try { d = JSON.parse(raw); } catch (_) { d = null; }
      const ad = d && d.activityData;
      const isFloat = (f) => f && f.template === "floatLayer";
      if (ad && (ad.floorList.some(isFloat) || (Array.isArray(ad.floatLayerList) && ad.floatLayerList.length))) {
        ad.floorList = ad.floorList.filter((f) => !isFloat(f));
        if (Array.isArray(ad.orderedFloorList)) ad.orderedFloorList = ad.orderedFloorList.filter((f) => !isFloat(f));
        if (Array.isArray(ad.floatLayerList)) ad.floatLayerList = ad.floatLayerList.filter((f) => !isFloat(f));
        if ("haveFloatLayer" in ad) ad.haveFloatLayer = false;
        const json = JSON.stringify(d).replace(/<\//g, "<\\/").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
        return $done({ body: body.slice(0, a) + json + (semi ? ";" : "") + body.slice(b) });
      }
    }
    return $done({});
  }

  const m = url.match(/[?&]functionId=([^&#]+)/);
  let fid = m ? m[1] : "";
  try { fid = decodeURIComponent(fid); } catch (_) {}

  // 商品详情（约 200 KB，下单主流程）不整包解析再生成，只按文本原样剪掉几段，其余一个字节都不动
  // v18.2：主图右下角「Ai 使用说明」胶囊 = floors[*].data.markerCollect.paperBook（canReadUrl 是 AI 图标、readUrl 跳 aishopping 京东京言、type=2）。
  //        aigcFlag / aigcFlagV2 / sku_interp_title 都不是它的开关（实测改了没用），真正要剪的是 markerCollect。
  //        用 cutKey 按对象整段剪，避免 readUrl 里的转义引号被文本替换破坏；同时清掉 aigcFloorId / aigcBizInfo 兜底。
  if (fid === "wareBusiness") {
    let cut = cutKey(body, "BottomTipBar");
    cut = cutKey(cut, "markerCollect");
    // v18.41：商品主图左下角「东东」狗头入口的触发标记 imageInfo.mainPicAigcInfo（{aigcType:"2", tag:"DONG_DONG"}），整段剪掉
    cut = cutKey(cut, "mainPicAigcInfo");
    cut = cut.replace(/"aigcFloorId"\s*:\s*"[^"]*"/g, '"aigcFloorId":""');
    cut = cut.replace(/"aigcFlag(V2)?"\s*:\s*true/g, (mm) => mm.replace(/true$/, "false"));
    return $done(cut === body ? {} : { body: cut });
  }

  // v18.3：白条频道页接口没有 functionId，按 URL 路径识别
  if (!fid && /\/legogw\/newh5\/m\/getBtForH5(?:\?|$)/.test(url)) fid = "getBtForH5";
  const H = handlers();
  let handler = (Object.prototype.hasOwnProperty.call(H, fid) && H[fid]) || (/^uniformRecommend/.test(fid) ? recommend : /^hours_feeds_\d+$/.test(fid) ? hoursFeeds : /^queryMessages/.test(fid) ? queryMessages : /^(?:payFinish|getPayFinish)\w*$/.test(fid) ? payFinish : /^(?:dp|dianping)/.test(fid) ? dianping : null);
  // 通用兜底：新版京东「我的」页接口可能改名（不再是 personinfoBusiness）。
  // 不认 functionId，改看响应内容：含 floors 且带「我的」页特征楼层就按 personinfo 处理。
  if (!handler && /"floors"\s*:/.test(body) && /(?:plusFloor|behaviorFloor|simpleCardFloor|newAttentionCard|jdmine_behavior_move|walletList|cardList)/.test(body)) handler = personinfo;
  // 京东钱包页：明文 resultData 里带 moduleSortedMap + SUSPENSION_ICON_V3，按内容识别，不依赖 functionId（接口可能改名）
  if (!handler && /"moduleSortedMap"\s*:/.test(body) && /SUSPENSION_ICON_V3/.test(body)) handler = myWallet;
  // 比价/价格保护页：价格保护菜单接口是 POST 且 functionId 在请求体里，URL 上取不到，按响应内容识别（showQuestionnaire + questionnaireUrl）
  if (!handler && /"showQuestionnaire"\s*:/.test(body) && /"questionnaireUrl"\s*:/.test(body)) handler = priceProMenu;
  if (!handler) return $done({});
  // 大响应先看一眼有没有要改的东西，没有就不解析
  const NEED = {
    queryWechatDomainActivity_jsf: /bubbleTextContent/,
    hotSearchTerms: /"rankName"/,
    hours_feeds_page: /CMS_Banner|Retail_Hot_Products/,
    queryFloorDetailInfo: /async_recommendRepurchaseFloor|不满意？为您精心挑选/,
    querySimilarProducts: /"showList"|"productInfoList"|"wareInfoList"/,
    readCustomSurfaceList: /MYJD_TOP_BGIMAGE|"pageCode":"MYJD"/,
    mainAiHighlight: /"mainPicAigc"/,
    browseHistory: /aiChooseEntry|couponInfo/
  };
  const need = NEED[fid] || (/^hours_feeds_\d+$/.test(fid) ? /Operation_Tags|HotProductFloor|CMS_Banner|Retail_Hot_Products|"floorStyle":"?92\b/ : null);
  if (need && !need.test(body)) return $done({});
  const c = body.charAt(0) === "{" ? "{" : body.trimStart().charAt(0);
  if (c !== "{") return $done({});
  let obj;
  try { obj = JSON.parse(body); } catch (_) { return $done({}); }
  if (!obj || typeof obj !== "object") return $done({});
  let changed = false;
  try { changed = handler(obj) === true; } catch (_) { changed = false; }
  return $done(changed ? { body: JSON.stringify(obj) } : {});

  // ───────────────────────── H5 页 ─────────────────────────
  // 页面是服务器先渲染好再由页面脚本接管的，楼层不能从数据里删（删了对不上，样式会乱），只用样式藏：
  //   购物页：顶部两排图标（class=quickLinks）；新品页：除商品流（providerData 里带 tabList 的那层）以外的楼层（class=module_楼层号）。
  // 悬浮广告（「下单返现」「赢明星红包」）不在服务器渲染的页面里，可以安全地从数据里去掉
  function h5Page() {
    if (body.includes("jdpure-h5")) return $done({});
    const shop = url.includes("3qiRpDyYgnnYFbuzuTatBgbKdtFr");
    const hide = shop ? [".quickLinks"] : [];
    let out = body;
    const mark = "window.__react_data__ = ";
    const st = body.indexOf(mark);
    const a = st < 0 ? -1 : st + mark.length;
    const b = a < 0 ? -1 : body.indexOf("\n", a);
    if (b > a) {
      let raw = body.slice(a, b).trimEnd();
      const semi = raw.endsWith(";");
      if (semi) raw = raw.slice(0, -1);
      let d = null;
      try { d = JSON.parse(raw); } catch (_) { d = null; }
      const ad = d && d.activityData;
      if (ad && Array.isArray(ad.floorList)) {
        if (!shop) {
          const isFeed = (f) => f && f.providerData && Array.isArray(f.providerData.tabList);
          const feed = ad.floorList.find(isFeed);
          if (feed) {
            // 页面里已有的楼层 + 分页名单里往下滑才加载的楼层，除了商品流全藏
            const ids = new Set();
            for (const f of ad.floorList) if (f && f !== feed && f.moduleId != null) ids.add(String(f.moduleId));
            try { for (const g of JSON.parse(ad.paginationFlrs || "[]")) if (Array.isArray(g)) for (const id of g) ids.add(String(id)); } catch (_) {}
            ids.delete(String(feed.moduleId));
            for (const id of ids) if (/^\d+$/.test(id)) hide.push(".module_" + id);
          }
        }
        const isFloat = (f) => f && f.template === "floatLayer";
        if (ad.floorList.some(isFloat) || (Array.isArray(ad.floatLayerList) && ad.floatLayerList.length)) {
          ad.floorList = ad.floorList.filter((f) => !isFloat(f));
          if (Array.isArray(ad.orderedFloorList)) ad.orderedFloorList = ad.orderedFloorList.filter((f) => !isFloat(f));
          ad.floatLayerList = [];
          if ("haveFloatLayer" in ad) ad.haveFloatLayer = false;
          // 写回同一行；</ 和 U+2028/2029 要转义，不然会截断页面里的 <script>
          const json = JSON.stringify(d).replace(/<\//g, "<\\/").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
          out = body.slice(0, a) + json + (semi ? ";" : "") + body.slice(b);
        }
      }
    }
    const i = out.indexOf("</head>");
    if (hide.length && i > 0) out = out.slice(0, i) + '<style id="jdpure-h5">' + hide.join(",") + "{display:none!important}</style>" + out.slice(i);
    return $done(out === body ? {} : { body: out });
  }

  // ───────────────────────── 二进制工具 / JDSP 事件流 ─────────────────────────
  function utf8Decode(u8) {
    if (typeof TextDecoder !== "undefined") { try { return new TextDecoder("utf-8").decode(u8); } catch (_) {} }
    let s = "", i = 0; const n = u8.length;
    while (i < n) {
      const c = u8[i++];
      if (c < 0x80) s += String.fromCharCode(c);
      else if (c < 0xE0) s += String.fromCharCode(((c & 0x1F) << 6) | (u8[i++] & 0x3F));
      else if (c < 0xF0) s += String.fromCharCode(((c & 0x0F) << 12) | ((u8[i++] & 0x3F) << 6) | (u8[i++] & 0x3F));
      else { let cp = ((c & 0x07) << 18) | ((u8[i++] & 0x3F) << 12) | ((u8[i++] & 0x3F) << 6) | (u8[i++] & 0x3F); cp -= 0x10000; s += String.fromCharCode(0xD800 + (cp >> 10), 0xDC00 + (cp & 0x3FF)); }
    }
    return s;
  }
  function utf8Encode(str) {
    if (typeof TextEncoder !== "undefined") { try { return new TextEncoder().encode(str); } catch (_) {} }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c >= 0xD800 && c <= 0xDBFF && i + 1 < str.length) { const c2 = str.charCodeAt(i + 1); if (c2 >= 0xDC00 && c2 <= 0xDFFF) { c = 0x10000 + ((c - 0xD800) << 10) + (c2 - 0xDC00); i++; } }
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xC0 | (c >> 6), 0x80 | (c & 0x3F));
      else if (c < 0x10000) out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 0x3F), 0x80 | (c & 0x3F));
      else out.push(0xF0 | (c >> 18), 0x80 | ((c >> 12) & 0x3F), 0x80 | ((c >> 6) & 0x3F), 0x80 | (c & 0x3F));
    }
    return new Uint8Array(out);
  }
  // v18.15：searchX 是 application/vnd.jdsp.event-stream（JDSP 多帧事件流，Content-Encoding 可能是 br，由 Loon 解压后交给脚本）：
  //   帧 = "JDSP" + 1 字节类型 + 4 字节保留 + 4 字节序号(小端) + 3 字节长度(大端) + JSON 负载
  //   「AI导购新体验」引导条在 render_data 帧的 data.guideShopping（showText/timLineImg/timLineOpenAppUrl/biText 等字符串控制）；
  //   「大家都在搜」卡片在同帧的 data.middleTags（uet.b_search.floor_name="大家都在搜"）。
  //   v18.23：「热门价格选择」价格筛选条在同帧的 data.priceAlternate（title="热门价格选择" + priceData 价格区间）。
  //   帧长是二进制字节数，必须按原始字节就地改写：清空 guideShopping 的字符串/布尔开关、滤掉 middleTags 中的「大家都在搜」、
  //   删掉 priceAlternate，再用空格补齐到原帧长度，这样帧头、总长度和最后的 total_bytes 都不用动，其余帧一个字节不变。
  function patchJdsp(u8) {
    if (!(u8[0] === 0x4a && u8[1] === 0x44 && u8[2] === 0x53 && u8[3] === 0x50)) return null;
    const res = new Uint8Array(u8);
    let pos = 0; const N = u8.length; let changed = false;
    while (pos + 16 <= N && u8[pos] === 0x4a && u8[pos + 1] === 0x44 && u8[pos + 2] === 0x53 && u8[pos + 3] === 0x50) {
      const ln = (u8[pos + 13] << 16) | (u8[pos + 14] << 8) | u8[pos + 15];
      const start = pos + 16, end = start + ln;
      if (end > N) break;
      const text = utf8Decode(u8.subarray(start, end));
      if (text.indexOf("guideShopping") >= 0 || text.indexOf("middleTags") >= 0 || text.indexOf("priceAlternate") >= 0) {
        try {
          const o = JSON.parse(text);
          const d = o && o.data;
          let ch = false;
          // v18.22：搜索结果页「大家都在搜」卡片 = data.middleTags（按 uet.b_search.floor_name 识别，整组滤掉）
          if (d && Array.isArray(d.middleTags) && d.middleTags.length) {
            const kept = d.middleTags.filter((t) => !/大家都在搜|大家都在搜索/.test(JSON.stringify(t)));
            if (kept.length !== d.middleTags.length) { d.middleTags = kept; ch = true; }
          }
          // v18.23：「热门价格选择」= data.priceAlternate（title / priceData / scm guide.price_filter），整段删除
          if (d && d.priceAlternate && typeof d.priceAlternate === "object" &&
              (/热门价格|价格选择/.test(JSON.stringify(d.priceAlternate)) || d.priceAlternate.priceData)) {
            delete d.priceAlternate; ch = true;
          }
          const gs = d && d.guideShopping;
          if (gs && typeof gs === "object") {
            for (const k of Object.keys(gs)) {
              if (typeof gs[k] === "string" && gs[k] !== "") { gs[k] = ""; ch = true; }
              else if (typeof gs[k] === "boolean" && gs[k] === true) { gs[k] = false; ch = true; }
            }
          }
          if (ch) {
            const enc = utf8Encode(JSON.stringify(o));
            if (enc.length <= ln) {
              res.set(enc, start);
              for (let i = start + enc.length; i < end; i++) res[i] = 0x20;
              changed = true;
            }
          }
        } catch (_) {}
      }
      pos = end;
    }
    return changed ? res : null;
  }

  // v18.24：活动 H5 页里「AI省钱」悬浮图标在 floorList / floatLayerList 数组里各有一份，
  //         按括号平衡把含 "picWords":"AI省钱" 的整个 JSON 对象连同相邻逗号剪掉，其余 SSR 数据不动
  function cutAiSaveIcon(text) {
    return cutNamedObj(text, ['"picWords":"AI省钱"']);
  }
  // 文本级按标记剪掉所在 JSON 对象（括号平衡，避免破坏转义引号），用于 621 KB 的 SSR 页面
  function cutNamedObj(text, marks) {
    let out = text;
    for (const mark of marks) {
      for (let guard = 0; guard < 10; guard++) {
        const i = out.indexOf(mark);
        if (i < 0) break;
        const s = out.lastIndexOf("{", i);
        if (s < 0) break;
        let depth = 0, inStr = false, esc = false, e = -1;
        for (let p = s; p < out.length; p++) {
          const c = out.charAt(p);
          if (inStr) {
            if (esc) esc = false;
            else if (c === "\\") esc = true;
            else if (c === '"') inStr = false;
          } else {
            if (c === '"') inStr = true;
            else if (c === "{") depth++;
            else if (c === "}") { depth--; if (depth === 0) { e = p; break; } }
          }
        }
        if (e < 0) break;
        let from = s, to = e + 1;
        if (out.charAt(to) === ",") to++;
        else if (out.charAt(from - 1) === ",") from--;
        out = out.slice(0, from) + out.slice(to);
      }
    }
    return out;
  }

  // ───────────────────────── 工具 ─────────────────────────
  function isAd(it) {
    if (!it || typeof it !== "object") return false;
    if (it.isAd === 1 || it.isAd === true || it.isAd === "1" || it.adFlag === 1 || it.adFlag === true || it.adFlag === "1") return true;
    if (it.ad_info || it.advertInfo || it.adInfo || it.adSource) return true;
    if (typeof it.clickUrl === "string" && /(?:jzt|img-x|c-nfa|cm|bdsp(?:-x)?|dsp-x)\.jd\.com|ad\.3\.cn/i.test(it.clickUrl)) return true;
    return /^(?:recommend_surveyPositive|recommend_surveyProfile|recommend_JDUR_interactive|recommend_ad_\w+)$/i.test(String(it.templateId || it.mId || it.refId || it.floorType || it.moduleId || ""));
  }
  // 删掉对象里存在的键，返回是否删过
  function del(o, keys) {
    let hit = false;
    if (o && typeof o === "object") for (const k of keys) if (k in o) { delete o[k]; hit = true; }
    return hit;
  }
  // 过滤数组字段，返回是否变了
  function filt(o, k, keep) {
    const a = o && o[k];
    if (!Array.isArray(a)) return false;
    const b = a.filter(keep);
    if (b.length === a.length) return false;
    o[k] = b;
    return true;
  }
  // 特价页的 babelChannel：首页顶栏「特价」链接里带（16.2.0 是 ttt49），处理 welcomeHome 时记下来
  function isTejia(o) {
    const cp = o && o.channelPoint;
    if (!cp || !cp.babelChannel) return false;
    const ch = String(cp.babelChannel);
    return ch === "ttt49" || String(readStore("JDPure_tejia_channel") || "").split(",").includes(ch);
  }

  // ───────────────────────── 各接口 ─────────────────────────
  // 京东钱包页：
  //   右下角「抽800元」发票抽奖悬浮红包 = SUSPENSION_ICON_V3.resourceList（一个 gif）
  //   v18.6：右上角「领鸡蛋」动图入口 = PERSONAL_INFORMATION_NEW_V3.iconLabel（trackCode=HAOLILAI_DINGBU2，jumpUrl 跳 ipay 签到页）
  // 只清这两处，其余模块（银行卡/账单/生活服务/安全保障等正常功能）一律不动。
  function myWallet(obj) {
    const rd = obj && obj.resultData;
    if (!rd || !rd.data || !rd.data.moduleSortedMap) return false;
    const msm = rd.data.moduleSortedMap;
    let ch = false;
    const sus = msm.SUSPENSION_ICON_V3;
    if (sus && typeof sus === "object" && Array.isArray(sus.resourceList) && sus.resourceList.length) { sus.resourceList = []; ch = true; }
    // v18.6：右上角领鸡蛋入口
    const pi = msm.PERSONAL_INFORMATION_NEW_V3;
    if (pi && typeof pi === "object" && pi.iconLabel) { delete pi.iconLabel; ch = true; }
    return ch;
  }
  // v18.14：比价/价格保护页右侧「调研问卷」悬浮标（页面脚本按 showQuestionnaire 决定是否显示：2=按天数弹、1=显示、其他=不显示）
  // 置 "0" 即可不渲染；questionnaireUrl 指向 wj-dongjian.jd.com 问卷页，一并清空，避免页面其他位置再拉起
  function priceProMenu(obj) {
    const d = obj && obj.data;
    if (!d || typeof d !== "object") return false;
    let ch = false;
    if ("showQuestionnaire" in d && d.showQuestionnaire !== "0") { d.showQuestionnaire = "0"; ch = true; }
    if ("questionnaireUrl" in d && d.questionnaireUrl !== "") { d.questionnaireUrl = ""; ch = true; }
    return ch;
  }
  // functionId → 处理函数（函数声明会提升，上面分发时就能用）
  function handlers() {
    return {
      basicConfig, start, queryMessagesV1326: queryMessages, accountButtonV714: accountButton, msgConfig, cart, cartRemove: cart,
      qryAppBabelFloors: babelFloors, queryUpgradeMultiTab: babelTabs, welcomeHome,
      payFinish: payFinish, getPayFinish: payFinish, myOrderInfo, deliverLayer, orderTrackBusiness: deliverLayer, obtainBffGrowingInfo: orderGrowing,
      personinfoBusiness: personinfo, myjdSetBusiness: myjdSet, readCustomSurfaceList: surfaceSkin, jdDiscoveryFloorWithList: discovery, videoHb_newCustomerHbLayer: newCustomerHb,
      mainAiHighlight,
      hotSearchTerms, queryWechatDomainActivity_jsf: shareBubble, hours_home: hoursHome, hours_feeds_page: hoursFeedsPage, wmHome, getTabHomeInfo: tabHomeInfo, queryFloorDataForColor: floorDataForColor,
      sku_interp_title: aiInterp, sku_interp_attrs: aiInterp,
      getBtForH5: btForH5, newPurchaseWareCheck: noOftenBuy, searchMiddle,
      personInfoAsync, queryListAsyncInfo: orderGuide, newUserAllOrderList: orderStrip, searchOrder, search: searchResult,
      browseHistory, ase_mc_commonQuery: afsBanner, intelligentRecommendSku: afsRecommend, getUserAggregateCommentList: commentAwardTask, getCommentCenterInfo: commentOfficerTrial,
      queryFloorDetailInfo: orderRepurchase, querySimilarProducts: msgSimilarProducts,
      wait4Payment: orderStrip, wait4Delivery: orderStrip, waitForUse: orderStrip, userCompletedOrderList: orderStrip, wait4EvaluateNew: orderStrip
    };
  }
  // v18.18：我的页「收藏」上的动态降价气泡「较收藏时降¥2」= personInfoAsync 的 data.motionDataList 里
  //         targetFunctionId=shangpinguanzhu / itemKey 含 asyncMotionWareCollect 的动效条目；只滤掉这类，其它动效保留
  function personInfoAsync(obj) {
    const d = obj && obj.data;
    if (!d || !Array.isArray(d.motionDataList)) return false;
    const before = d.motionDataList.length;
    d.motionDataList = d.motionDataList.filter((m) => !(m && (String(m.targetFunctionId || "") === "shangpinguanzhu" || /asyncMotionWareCollect/.test(String(m.itemKey || "")))));
    return d.motionDataList.length !== before;
  }
  // v18.19：订单列表页订单卡下方的引导条 = queryListAsyncInfo 的 data.guide（key 是订单号，一个订单一条）；
  //         内容随商品/订单变化（「超级月卡·开卡再享6折」「宽带晚装赔·领150元」「京东延保」「本单返京豆」等），全部是营销条，整段清空
  function orderGuide(obj) {
    const d = obj && obj.data;
    if (!d || !d.guide || typeof d.guide !== "object" || !Object.keys(d.guide).length) return false;
    d.guide = {};
    return true;
  }
  // v18.20：订单列表页订单卡里那一条横条 = newUserAllOrderList 的 orderList[*].operateGuideFloor；
  //         内容随订单/商品变化（「买后必看 · 正确使用方法」「本单为白条支付，点击查看您的白条账单」「买药报销 80% 权益」「延保」等），这个位置整条去掉
  // v18.33：订单列表顶部「智能筛选」tab = newUserAllOrderList 的 orderTabs[*]（functionId=getAiPoweredServiceInfo），整项移除
  function orderStrip(obj) {
    let ch = false;
    if (obj && obj.showRecommend !== false && "showRecommend" in obj) { obj.showRecommend = false; ch = true; }
    const tabs = obj && obj.orderTabs;
    if (Array.isArray(tabs) && tabs.length) {
      const kept = tabs.filter((t) => !(t && (String(t.functionId || "") === "getAiPoweredServiceInfo" || /智能筛选/.test(String(t.name || "")))));
      if (kept.length !== tabs.length) { obj.orderTabs = kept; ch = true; }
    }
    const list = obj && obj.orderList;
    if (Array.isArray(list) && list.length) {
      for (const it of list) {
        if (it && typeof it === "object" && "operateGuideFloor" in it) { delete it.operateGuideFloor; ch = true; }
      }
    }
    return ch;
  }
  // v18.21：搜索订单页（订单列表里搜关键词）搜索结果下方的「商品推荐」双列流 = searchOrder 响应的 showRecommend；
  //         置 false 后页面不再挂载底部的 uniformRecommend 商品推荐（订单结果本身保留）
  function searchOrder(obj) {
    if (!obj || typeof obj !== "object") return false;
    let ch = false;
    if ("showRecommend" in obj && obj.showRecommend !== false) { obj.showRecommend = false; ch = true; }
    return ch;
  }
  // v18.31：取消/退款订单详情页「不满意？为您精心挑选以下商品」复购推荐 =
//         queryFloorDetailInfo 的 floors[*]（mId=async_recommendRepurchaseFloor，标题「不满意？为您精心挑选以下商品」，带 wareInfoList 商品流）
function orderRepurchase(obj) {
  if (!obj || !Array.isArray(obj.floors) || !obj.floors.length) return false;
  const isRec = (f) => f && (String(f.mId || "") === "async_recommendRepurchaseFloor" || /不满意？为您精心挑选|为您精心挑选以下商品/.test(String(f.data && f.data.title || "")));
  return filt(obj, "floors", (f) => !isRec(f));
}
// v18.32：消息页「物流」下「你可能还需要」相似商品列表 = querySimilarProducts 的 showList
//   （message_mount_benefits Taro 模板按 showList 渲染商品条，清空后不再挂载商品；实测已确认）
function msgSimilarProducts(obj) {
  if (!obj || typeof obj !== "object") return false;
  let ch = false;
  const roots = [obj, obj.data, obj.result];
  for (const r of roots) {
    if (!r || typeof r !== "object") continue;
    for (const k of ["showList", "productInfoList", "wareInfoList"]) {
      if (Array.isArray(r[k]) && r[k].length) { r[k] = []; ch = true; }
    }
    if (r.hasNext === true) { r.hasNext = false; ch = true; }
  }
  return ch;
}
  // v18.24：足迹页「¥300 无门槛 / 折上9.9折 / 仅可购买3C配件类商品」限时补贴弹窗 =
  //         browseHistory 响应 newHistoryList[*].data[*].couponInfo（amount/countdown/buttonText/closeTime 驱动弹窗）
  // v18.42：足迹页顶部「你近3天浏览了4款网络存储 · 对比一下」AI 选品对比卡 = browseHistory 响应的
  //   aiChooseEntry（loadedTitleText.value「你近3天浏览了N款XX」、buttonTextNew.value「对比一下」、categoryList 4 个缩略图），
  //   由 hasAiChoose / aiChooseId / aiChooseEdition / aiEntryType / aiEntryPriorityType 驱动。
  //   处理：整段删除 aiChooseEntry（不保留空壳，避免留下标题条/按钮的空白框），hasAiChoose 置 false，清空
  //   aiEntryType / aiEntryPriorityType / aiChooseId / aiChooseEdition；compareEntrance（右上角「对比」）、
  //   showSelectAllButton、newHistoryList 商品列表、more（功能反馈）、headerTitle 原样保留。
  function browseHistory(obj) {
    if (!obj || typeof obj !== "object") return false;
    let ch = false;
    if ("aiChooseEntry" in obj) { delete obj.aiChooseEntry; ch = true; }
    if (obj.hasAiChoose === true) { obj.hasAiChoose = false; ch = true; }
    for (const k of ["aiChooseId", "aiChooseEdition", "aiEntryType", "aiEntryPriorityType"]) {
      if (obj[k] && obj[k] !== "") { obj[k] = ""; ch = true; }
    }
    const list = obj.newHistoryList;
    if (!Array.isArray(list)) return ch;
    for (const g of list) {
      if (!g || !Array.isArray(g.data)) continue;
      for (const it of g.data) {
        if (it && typeof it === "object" && "couponInfo" in it) { delete it.couponInfo; ch = true; }
      }
    }
    return ch;
  }
  // v18.25：售后/退换列表页顶部绿色「聚力向善 守护成长 · 公益好物会场」横幅 =
  //         ase_mc_commonQuery（source=banner_config / specialMessage=banner_config）的 object[*] 中 gybanner.png 条目；
  //         把 showBanner 置 "0" 并清空 bannerUrl / jumpUrl，保留 object 的 key 结构与其它 banner
  // v18.27：同位置「寄件用京东快递·上门取送上门 / 新人寄件65折」横幅 = jdwlbanner_1.jpg 条目，一并置 showBanner="0"
  function afsBanner(obj) {
    if (!obj || typeof obj !== "object" || obj.specialMessage !== "banner_config") return false;
    const o = obj.object;
    if (!o || typeof o !== "object") return false;
    let ch = false;
    for (const k of Object.keys(o)) {
      const it = o[k];
      if (!it || typeof it !== "object") continue;
      if (/gybanner\.png|41w7U8GhAtVEYmJou6hqEwJGZbD5|jdwlbanner_1\.jpg/.test(JSON.stringify(it))) {
        it.showBanner = "0";
        it.bannerUrl = {};
        it.jumpUrl = "";
        ch = true;
      }
    }
    return ch;
  }
  // v18.27：售后/退换页「处理中」「待评价」tab 下方的商品推荐流 =
  //         intelligentRecommendSku 的 data.recommendSkuInfoList（每个售后单下发一组「为您推荐近90/365天最低价」商品），整段清空
  function afsRecommend(obj) {
    const d = obj && obj.data;
    if (!d || !Array.isArray(d.recommendSkuInfoList) || !d.recommendSkuInfoList.length) return false;
    d.recommendSkuInfoList = [];
    return true;
  }
  // v18.26：评价中心页左下角「限时送京豆 / 去领取」倒计时悬浮挂件 = getUserAggregateCommentList 的 result.userAwardTaskInfo
  //         （name=限时奖励30京豆、endTime 驱动倒计时、productInfos 里的商品图即挂件上展示的图），整段删除
  function commentAwardTask(obj) {
    const r = obj && obj.result;
    if (!r || !("userAwardTaskInfo" in r)) return false;
    delete r.userAwardTaskInfo;
    return true;
  }
  // v18.26：评价中心页「评价官专享1分钱领好物 · 立即领取」橙色横幅 = getCommentCenterInfo 的 result.commentOfficerInfoNew
  //         中 trial* 试用营销字段；评价官等级、积分、权益等个人信息保留
  function commentOfficerTrial(obj) {
    const o = obj && obj.result && obj.result.commentOfficerInfoNew;
    if (!o || typeof o !== "object") return false;
    let ch = false;
    for (const k of ["trialActivityAreaVoList", "trialInvitationText", "trialSwitch", "totalClaimableNum", "trialUserStatus"]) {
      if (k in o) { delete o[k]; ch = true; }
    }
    return ch;
  }
  // v18.23：搜索结果主接口 search 的明文响应里，「大家都在搜」卡片 = 顶层 middleTags（uet.b_search.floor_name="大家都在搜"）；
  //         同页的「AI导购新体验」引导条 = 顶层 guideShopping；按与 searchX 一致的规则清掉，其余商品与筛选数据不动
  function searchResult(obj) {
    if (!obj || typeof obj !== "object") return false;
    let ch = false;
    if (Array.isArray(obj.middleTags) && obj.middleTags.length) {
      const kept = obj.middleTags.filter((t) => !/大家都在搜|大家都在搜索/.test(JSON.stringify(t)));
      if (kept.length !== obj.middleTags.length) { obj.middleTags = kept; ch = true; }
    }
    if (obj.priceAlternate && typeof obj.priceAlternate === "object" &&
        (/热门价格|价格选择/.test(JSON.stringify(obj.priceAlternate)) || obj.priceAlternate.priceData)) {
      delete obj.priceAlternate; ch = true;
    }
    const gs = obj.guideShopping;
    if (gs && typeof gs === "object") {
      for (const k of Object.keys(gs)) {
        if (typeof gs[k] === "string" && gs[k] !== "") { gs[k] = ""; ch = true; }
        else if (typeof gs[k] === "boolean" && gs[k] === true) { gs[k] = false; ch = true; }
      }
    }
    return ch;
  }
  // v18.10：订单列表页「我的常购」推荐模块 = newPurchaseWareCheck 的 purchaseOrder（含 goodsList/title/关闭按钮等），整段清空
  function noOftenBuy(obj) {
    const po = obj && obj.purchaseOrder;
    if (!po || typeof po !== "object" || !Object.keys(po).length) return false;
    obj.purchaseOrder = {};
    return true;
  }
  // v18.17：搜索页（搜索历史下方）「我的常购」推荐模块 = searchMiddle 的 purchaseWareInfo 商品列表（purchaseWareInfoTitle/purchaseWareSeeMore/箭头/曝光事件一并清掉）
  function searchMiddle(obj) {
    if (!obj || typeof obj !== "object") return false;
    const list = obj.purchaseWareInfo;
    if (!Array.isArray(list) || (!list.length && !obj.purchaseWareInfoTitle && !obj.purchaseWareSeeMore)) return false;
    obj.purchaseWareInfo = [];
    for (const k of ["purchaseWareInfoTitle", "purchaseWareSeeMore", "purchaseWareSeeMoreArrow", "searchPurchaseWareEvent"]) if (k in obj) delete obj[k];
    return true;
  }
  // v18.3：白条频道页去广告
  //   diversityFloor      = 「至高可得 24期免息」粉色横幅（atmosphereMap 背景图 + jumpUrl 跳云鹅宝）
  //   lostRecallFloorNew  = 「借款享14天免息」专属补贴（parentLevelTitle=专属补贴）
  // 嵌在 resultData.resultList[*].templateData.sourceData.goodGiftAreaVo 下，整段删掉即可，不影响账单/还款等正常楼层
  function btForH5(obj) {
    const rd = obj && obj.resultData;
    if (!rd || !Array.isArray(rd.resultList)) return false;
    let ch = false;
    for (const fl of rd.resultList) {
      const gga = fl && fl.templateData && fl.templateData.sourceData && fl.templateData.sourceData.goodGiftAreaVo;
      if (!gga || typeof gga !== "object") continue;
      if ("diversityFloor" in gga) { delete gga.diversityFloor; ch = true; }
      if ("lostRecallFloorNew" in gga) { delete gga.lostRecallFloorNew; ch = true; }
    }
    return ch;
  }
  // v18.1：商品标题 / 参数行的 AI 解读气泡（sku_interp_title / sku_interp_attrs）
  function aiInterp(obj) {
    let ch = false;
    if (Array.isArray(obj.data) && obj.data.length) { obj.data = []; ch = true; }
    if (Array.isArray(obj.ai_info) && obj.ai_info.length) { obj.ai_info = []; ch = true; }
    if (Array.isArray(obj.attrs) && obj.attrs.length) {
      for (const a of obj.attrs) if (a && typeof a === "object" && a.ai_info) { delete a.ai_info; ch = true; }
    }
    return ch;
  }

  function basicConfig(obj) {
    const d = obj.data;
    if (!d || typeof d !== "object") return false;
    if (d.JDHttpToolKit && d.JDHttpToolKit.httpdns) { d.JDHttpToolKit.httpdns.httpdns = "0"; d.JDHttpToolKit.httpdns.dnsvip = ""; }
    if (d.JDHttpToolKit && d.JDHttpToolKit.dnsvipV6) d.JDHttpToolKit.dnsvipV6.dnsvip_v6 = "";
    const fc = d.JDFoundationConfig;
    if (fc && fc.NetworkConfig) { fc.NetworkConfig.encryptTransmission = "0"; fc.NetworkConfig.encryptFailedThreshold = 1; }
    if (fc && fc.PhcEngineConfig) fc.PhcEngineConfig.phcEngineConfig = "0";
    if (d.JDReact && d.JDReact.JDReactDNS) d.JDReact.JDReactDNS.switch = "0";
    if (d.JDCart && d.JDCart.requestEncryption) d.JDCart.requestEncryption.isRequestBodyEncrypt = "0";
    const s = d.JDSearch;
    if (s && s.couponEncryptBodySwitcher) s.couponEncryptBodySwitcher.shouldOpenEncrypt = "0";
    if (s && s.searchRequest) s.searchRequest.isEncryptBody = "0"; // 搜索请求不加密，走普通 HTTPS
    // 消息页底部推荐抽屉（source 101）本地缓存张数改 0，不然接口回空了还显示上次的
    const cc = d.JDUniformRecommend && d.JDUniformRecommend.cacheCardCount;
    if (cc && cc.value && typeof cc.value === "object") cc.value["101"] = "0";
    if (d.JDMyJd && d.JDMyJd.recommendPreloadSwitchV15110) d.JDMyJd.recommendPreloadSwitchV15110.value = "0";
    const msg = d.JDMessage;
    if (msg && msg.socketmonitor) { msg.socketmonitor.isSocketEstablishedAhead = 0; msg.socketmonitor.isSocketReport = 0; }
    if (msg && msg.pushguide) { msg.pushguide.popUpTimes = "0"; msg.pushguide.requestTimes = "0"; msg.pushguide.pushDialogStyle4 = "0"; }
    // v18.11：消息页底部「打开系统通知，物流优惠等消息不错过」提示条 = JDLogin.msg-switch.pushGuideSwitch
    const login = d.JDLogin;
    if (login && login["msg-switch"] && login["msg-switch"].pushGuideSwitch !== "0") login["msg-switch"].pushGuideSwitch = "0";
    if (d.JDXView && d.JDXView.TejiaTabTip && d.JDXView.TejiaTabTip.config) d.JDXView.TejiaTabTip.config.disable = true;
    if (d.JDXView && d.JDXView.xviewLaunchReqOptA2) d.JDXView.xviewLaunchReqOptA2.close = 1;
    // v12：私有加密通道（抓包里首字节 16 5f 58 的连接，模块一直在拦）的开关和走它的接口名单都在 JDCronet 里（加密的），删掉让请求直接走 HTTPS，
    //      省掉每次启动一百多次被拒的连接，也让秒送翻页不用先失败再等十来秒
    if (d.JDCronet) del(d.JDCronet, ["enc_switch", "enc_businessTask"]);
    return true;
  }

  // 开屏广告
  function start(obj) {
    let ch = false;
    if (Array.isArray(obj.images) && obj.images.length) { obj.images = []; ch = true; }
    if (Array.isArray(obj.data) && obj.data.length) { obj.data = []; ch = true; }
    if ("showTimesDaily" in obj && obj.showTimesDaily !== 0) { obj.showTimesDaily = 0; ch = true; }
    return ch;
  }

  // 推荐接口：只动首页（9）/ 特价页（93）/ 购物车（6）/ 消息页抽屉（101），商品卡片流（38 等）原样放行
  function recommend(obj) {
    if (/[?&]appid=MessageCenter(?:&|$)/i.test(url)) {
      for (const k of Object.keys(obj)) delete obj[k];
      Object.assign(obj, { code: "0", hasNext: false, wareInfoList: [], floors: [], data: [], list: [] });
      return true;
    }
    if (fid === "uniformRecommend") {
      // v18.24：订单中心各状态页空态下的双列商品推荐（请求体 clientPageId=OrderCenter_List），兜底清空商品流
      // v18.27：订单详情/物流跟踪页「你可能还喜欢」商品流（OrderCenter_Follow / Detail）；
      //         Loon 开启 binary_body_mode 后 $request.body 可能是 Uint8Array、且 POST 表单是 URL 编码，需解码后再匹配，
      //         并加响应特征兜底（userFlagInfo + dmTitle 同时存在，仅订单中心推荐流有此组合）
      let reqBody = "";
      try {
        const rb = ($request && $request.body) ? $request.body : "";
        reqBody = typeof rb === "string" ? rb : (rb instanceof Uint8Array ? utf8Decode(rb) : String(rb));
      } catch (_) {}
      try { reqBody = decodeURIComponent(reqBody.replace(/\+/g, " ")); } catch (_) {}
      const isOrderCenter = /OrderCenter_(?:List|Follow|Detail)/.test(reqBody)
        || /OrderCenter_(?:List|Follow|Detail)/i.test(url)
        || ("userFlagInfo" in obj && "dmTitle" in obj);
      if (isOrderCenter) {
        if (Array.isArray(obj.wareInfoList) && obj.wareInfoList.length) { obj.wareInfoList = []; obj.hasNext = false; return true; }
      }
      // 消息页抽屉：第 1 页带 recommend_message_tab，往下滑的每一页都带 userFlagInfo + isRetry + title（商品卡片流三个都没有）
      const isMsg = (obj.tabTnInfo && JSON.stringify(obj.tabTnInfo).includes("recommend_message_tab")) || ("userFlagInfo" in obj && "isRetry" in obj && "title" in obj);
      if (isMsg) {
        obj.wareInfoList = []; obj.tabs = []; obj.hasNext = false; delete obj.interactiveTab;
        return true;
      }
      // v18.8：非消息页（source=38 等商品流）过滤「您是不是在找」卡片
      //   特征：wname="你是不是在找" / itemType=33 / nonWareIcon，整卡片从 wareInfoList 删掉
      if (!Array.isArray(obj.wareInfoList)) return false;
      const kept = obj.wareInfoList.filter((it) => {
        if (!it || typeof it !== "object") return false;
        // 双条件：itemType=33 且（wname 含"在找" 或 带 nonWareIcon），避免误伤
        const is33 = String(it.itemType) === "33" || String(it.rt) === "33";
        const isFindCard = /在找/.test(String(it.wname || "")) || !!it.nonWareIcon;
        if (is33 && isFindCard) return false;
        if (String(it.wname || "") === "你是不是在找") return false;
        return true;
      });
      if (kept.length === obj.wareInfoList.length) return false;
      obj.wareInfoList = kept;
      return true;
    }
    if (fid === "uniformRecommend6") { // 购物车底部「快点来看看」
      if (!Array.isArray(obj.wareInfoList)) return false;
      obj.wareInfoList = []; obj.hasNext = false;
      if ("title" in obj) obj.title = "";
      if ("dmTitle" in obj) obj.dmTitle = "";
      return true;
    }
    const home = fid === "uniformRecommend9" || fid === "uniformRecommend9c", tejia = fid === "uniformRecommend93";
    if (!home && !tejia) return false;
    let ch = false;
    // v11：特价页商品流上面那排分类（推荐 / 特价权益 / 数码 / 休闲食品…31 个）整排去掉，只看「推荐」
    if (tejia && Array.isArray(obj.tabs) && obj.tabs.length) { obj.tabs = []; delete obj.tabTnInfo; ch = true; }
    const list = obj.wareInfoList;
    if (Array.isArray(list) && list.length) {
      const kept = list.filter((it) => {
        if (!it || isAd(it)) return false;
        // 问卷卡：「您对推荐结果满意吗」满意度问卷 + 「体验调研」问卷，都伪装成商品卡混在 wareInfoList 里。
        // 稳定标识 nonWareType=SURVEY_QUESTIONS；surveyTitle/surveyType 等字段兜底，防止京东改了 nonWareType。
        if (String(it.nonWareType || "") === "SURVEY_QUESTIONS" || it.surveyTitle || it.surveyType || it.surveyOptionList || it.surveyChoice) return false;
        if (it.isMonetized === true || it.isMonetized === "true" || it.isMonetized === "True") return false;
        if (String(it.itemType) === "66") return false;          // 直播间卡片
        if (home && String(it.isStoreGoods) === "1") return false; // 首页里的秒送外卖门店商品
        return true;
      });
      if (kept.length && kept.length !== list.length) { obj.wareInfoList = kept; ch = true; }
      // 首页商品点开走完整商品详情页（去掉 rec_mini 沉浸式卡片跳转）
      // v18.1：同时删掉每个商品卡下方的「XX怎么选 / XX装备推荐」紫色小尾巴（tendency 字段）
      if (home) for (const it of obj.wareInfoList) {
        if (!it) continue;
        if (it.tendency) { delete it.tendency; ch = true; }
        if (it.jumpUrlType === "rec_mini") { delete it.jumpUrlType; delete it.jumpDesUrl; delete it.isJumpApp; ch = true; }
      }
    }
    return ch;
  }

  // 消息页：「优惠」「互动」照常显示，点进去是空的；红点清零，活动日历去掉
  function queryMessages(obj) {
    let ch = false;
    const isPromo = (x) => x && (/^(?:Promotion|Interact)$/.test(String(x.tabName)) || String(x.accountType) === "2" || String(x.accountType) === "12" || x.tabId === "1_2" || x.tabId === "1_12");
    if (Array.isArray(obj.topTabList)) {
      for (const p of obj.topTabList.filter(isPromo)) {
        if (p.bubblesCount || p.redPoint || p.oldBubblesCount || p.oldRedPoint) ch = true;
        p.bubblesCount = 0; p.oldBubblesCount = 0; p.redPoint = false; p.oldRedPoint = false;
        if ("msgTitle" in p) p.msgTitle = "";
      }
      const cur = typeof obj.index === "number" ? obj.topTabList[obj.index] : null;
      if (cur && isPromo(cur)) {
        if (Array.isArray(obj.msgEntityList) && obj.msgEntityList.length) { obj.msgEntityList = []; ch = true; }
        if (Array.isArray(obj.msgAccountList) && obj.msgAccountList.length) { obj.msgAccountList = []; ch = true; }
        obj.cursor = null;
      }
    }
    if (Array.isArray(obj.headItemList) && obj.headItemList.length) {
      const kept = obj.headItemList.filter((h) => {
        const td = h && h.tnData;
        return !(td && (td.taroStyle === "message_activity_calendar_entry" || (Array.isArray(td.firstActivityList) && td.firstActivityList.length)));
      });
      if (kept.length !== obj.headItemList.length) { obj.headItemList = kept; ch = true; }
    }
    if (obj.taroConfig && "message_activity_calendar_entry" in obj.taroConfig) { delete obj.taroConfig.message_activity_calendar_entry; ch = true; }
    // v18.32：消息页「物流」下「你可能还需要」相似商品挂载模板（message_mount_benefits，实测已确认）
    if (obj.taroConfig && "jd_message_floor_mount_similar_products" in obj.taroConfig) { delete obj.taroConfig.jd_message_floor_mount_similar_products; ch = true; }
    if (obj.activityCard) { obj.activityCard = null; ch = true; }
    if (obj.harmonyShowTabFeeds === true) { obj.harmonyShowTabFeeds = false; ch = true; }
    return ch;
  }
  // 点进「优惠」时右上角的「权益中心」按钮
  function accountButton(obj) {
    if (!Array.isArray(obj.button) || !obj.button.some((b) => b && (/rights\.m\.jd\.com/.test(String(b.landPageUrl || "")) || b.name === "权益中心"))) return false;
    obj.button = null;
    return true;
  }
  // 消息页抽屉不吸底、露出高度 0
  function msgConfig(obj) {
    const ab = obj.abtestResultMap;
    let ch = false;
    if (ab && ab.feedStickyBottom && ab.feedStickyBottom.result && ab.feedStickyBottom.result.hitFeedStickyBottom === "1") { ab.feedStickyBottom.result.hitFeedStickyBottom = "0"; ch = true; }
    if (ab && ab.feedHeightTest && ab.feedHeightTest.result && ab.feedHeightTest.result.feedHeight !== "0") { ab.feedHeightTest.result.feedHeight = "0"; ch = true; }
    return ch;
  }
  // 购物车：去「推荐榜单」、优惠福利券卡、底部「续费PLUS本单即可用补贴」横幅
  function cart(obj) {
    let ch = del(obj, ["emptyCartRecommendFloor"]);
    if (obj.coupon && typeof obj.coupon === "object" && obj.coupon.couponId) { delete obj.coupon; ch = true; }
    if (obj.cartInfo && typeof obj.cartInfo === "object") {
      if (obj.cartInfo.plusHelperInfo) { delete obj.cartInfo.plusHelperInfo; ch = true; }
      if (obj.cartInfo.isShieldBottomRecommFlag === false) { obj.cartInfo.isShieldBottomRecommFlag = true; ch = true; }
    }
    return ch;
  }

  // 原生活动页：所有页面去弹出浮层；特价页只留商品流楼层
  function babelFloors(obj) {
    let ch = false;
    if (Array.isArray(obj.floatLayerList) && obj.floatLayerList.length) { obj.floatLayerList = []; ch = true; }
    if (isTejia(obj) && Array.isArray(obj.floorList)) {
      const feeds = obj.floorList.filter((f) => f && f.template === "feeds");
      if (feeds.length && feeds.length !== obj.floorList.length) { obj.floorList = feeds; ch = true; }
    }
    return ch;
  }
  // 特价页顶部分栏（推荐 / 9.9包邮 / 今日特价 / 特价二手…）只留第一个「推荐」
  function babelTabs(obj) {
    const mt = obj.upgradeMultiTab;
    if (!isTejia(obj) || !mt || !Array.isArray(mt.topTabList)) return false;
    let ch = false;
    if (mt.topTabList.length > 1) { mt.topTabList = mt.topTabList.slice(0, 1); mt.topTabIndex = 0; ch = true; }
    if (mt.tabConfig && del(mt.tabConfig, ["beckonLayerConfig"])) ch = true; // 进页面 10 秒后飘出来的动图
    return ch;
  }

  // 首页
  function welcomeHome(obj) {
    let ch = false;
    const mt = obj.multipleTabs && obj.multipleTabs.content;
    if (mt && Array.isArray(mt.data)) {
      // 顶栏：首页、秒送一直在；特价、新品看开关
      const keep = new Set(["首页", "秒送"]);
      if (args.top_keep_tejia) keep.add("特价");
      if (args.top_keep_new) keep.add("新品");
      for (const tb of mt.data) {
        if (tb && String(tb.tabName || "").trim() === "特价" && typeof tb.url === "string") {
          const bc = tb.url.match(/[?&]babelChannel=([A-Za-z0-9_]+)/);
          if (bc && bc[1] !== readStore("JDPure_tejia_channel")) writeStore(bc[1], "JDPure_tejia_channel");
        }
      }
      const kept = mt.data.filter((tb) => tb && (keep.has(String(tb.tabName || "").trim()) || String(tb.tabType) === "0"));
      if (kept.length && kept.length !== mt.data.length) { mt.data = kept; ch = true; }
      // v12：「特价」「新品」的链接去掉 mTabId，直接打开商品页，不再套顶部那排分栏（推荐 / 特价二手…）
      for (const tb of mt.data) {
        if (tb && /^(?:特价|新品)$/.test(String(tb.tabName || "").trim()) && typeof tb.url === "string" && /[?&]mTabId=/.test(tb.url)) {
          tb.url = tb.url.replace(/([?&])mTabId=[^&#]*&?/, "$1").replace(/[?&]$/, "");
          ch = true;
        }
      }
    }
    // 右上角轮播活动、活动日历引导、皮肤 / 浮层
    if (del(obj, ["promotionTabs", "calender", "floatLayer", "topBgImgBig", "pullDownFloor", "skinConfig", "searchIcon"])) ch = true;
    if (Array.isArray(obj.webViewFloorList) && obj.webViewFloorList.length) { obj.webViewFloorList = []; ch = true; }
    // 楼层：活动卡片（hybrid）、图标（dynamicIcon，v11 整排去掉）、各种浮层，只留搜索框和商品流
    const DROP = new Set(["hybrid", "dynamicIcon", "bottomXview", "float", "photoCeiling", "ruleFloat", "searchIcon", "topRotate", "tabBarAtmosphere", "xview", "popWindow", "appcenter", "kingkong", "categoryTab", "category", "subTab", "navTab", "topTab", "headTab", "multiTab"]);
    if (filt(obj, "floorList", (fl) => fl && !DROP.has(String(fl.type || "")) && !isAd(fl))) ch = true;
    return ch;
  }

  // 支付完成页 / 订单 / 物流页里的广告楼层
  function payFinish(obj) {
    const AD = new Set(["pay_finish_waimai_rec_floor", "pay_finish_plus_prize_floor", "pay_finish_three_gift_floor", "pay_finish_pull_weed_floor", "pay_finish_nine_box_floor", "pay_finish_compress_nineBox_floor", "pay_finish_channel_flow_floor", "pay_finish_share_growth_floor", "recommendfloor", "recommendFloor", "bannerFloor"]);
    const keep = (f) => f && !AD.has(String(f.mId || f.refId || f.moduleId || f.floorId || "")) && !isAd(f);
    let ch = filt(obj, "floors", keep);
    if (obj.data && filt(obj.data, "floors", keep)) ch = true;
    if (obj.result && filt(obj.result, "floors", keep)) ch = true;
    return ch;
  }
  function myOrderInfo(obj) {
    const AD = new Set(["bannerFloor", "bpDynamicFloor", "plusFloor", "recommendfloor", "recommendFloor", "order_detail_plant_grass", "plantGrassFloor", "waimaiRecFloor"]);
    return filt(obj, "floors", (f) => f && !AD.has(String(f.mId || f.refId || "")));
  }
  function deliverLayer(obj) {
    const AD = new Set(["banner", "jdDeliveryBanner", "recommendfloor", "recommendFloor", "order_detail_plant_grass", "plantGrassFloor"]);
    let ch = del(obj, ["bannerInfo"]);
    if (filt(obj, "floors", (f) => f && !AD.has(String(f.mId || f.refId || "")))) ch = true;
    // 物流详情 / 运输中页：顺手寄 1 分起、85 折寄件券、寄件最高立减 10 元、添加小组件提示、你可能还喜欢商品推荐
    if (fid === "orderTrackBusiness") {
      if (Array.isArray(obj.floors)) {
        const kept = obj.floors.filter((f) => {
          const d = f && f.data;
          if (!d || typeof d !== "object") return true;
          const lc = d.liveCard, cc = d.confCard;
          if (lc && /顺手寄/.test(String(lc.text || ""))) return false;
          if (cc && /寄件券/.test(String(cc.text || ""))) return false;
          const oa = d.openMessAlarmConf;
          if (oa && /添加小组件/.test(String(oa.mainCopy || ""))) return false;
          return true;
        });
        if (kept.length !== obj.floors.length) { obj.floors = kept; ch = true; }
        for (const f of obj.floors) {
          const p = f && f.data && f.data.allPackages;
          if (p && /优惠待使用|寄件最高立减/.test(String(p.text || ""))) { delete f.data.allPackages; ch = true; }
        }
      }
      if (obj.others && obj.others.showRecommendation !== false) { obj.others.showRecommendation = false; ch = true; }
    }
    return ch;
  }
// 物流详情页「等快递抢优惠」三张券楼层（obtainBffGrowingInfo，componentId=jd_order）
function orderGrowing(obj) {
    const d = obj && obj.data;
    const list = d && d.floorList;
    if (!Array.isArray(list) || !list.length) return false;
    const kept = list.filter((f) => {
      const fd = f && f.data;
      const t = fd && fd.floorTitle && String(fd.floorTitle.value || "");
      if (/等快递抢优惠/.test(t)) return false;
      if (Array.isArray(fd && fd.rightsList) && fd.rightsList.length && /限时专享好运神券/.test(JSON.stringify(fd.rightsList))) return false;
      return true;
    });
    if (kept.length === list.length) return false;
    d.floorList = kept;
    return true;
  }

  // 我的页
  function personinfo(obj) {
    // 新版京东「我的」页：楼层 mId 全是 marketTNFloorNew，靠 refId 区分：
    //   conciseUserInfoFloorTN = 用户信息 + PLUS会员横幅(userPlusInfo/concisePlusInfo)
    //   actionTNFloor          = 足迹/收藏/关注/买过(behaviorList)
    //   simpleCardFloorTN      = 钱包/服务(game)
    //   simpleAssetsFloorTN    = 资产(优惠券/京豆/红包)，cardListStatic 里夹着「抽奖开红包」横幅
    const DROP = new Set(["bigSaleFloor", "conciseBigSaleFloor", "conciseBigSaleTNFloor", "conciseBigSaleFloorTNLarge", "newBigSaleFloor", "newBigSaleFloorTN", "behaviorFloor", "behaviorFloor_v26", "jdmine_behavior_move", "buyOften", "newAttentionCard", "newStyleAttentionCard", "wmAttentionTN", "elder_attention", "newsFloor", "noticeFloor", "plusFloor", "recommendfloor", "recommendFloor", "recommendFloorTN", "iconToolFloor", "joyFloor", "gameFloor", "loanFloor", "financeFloor", "actionTNFloor", "simpleCardFloorTN"]);
    // v18.39：钱包开关 = 「我的」页钱包整块（新版是三合一楼层 threeInOneFloor_v26：钱包列 + 京东服务 + 互动游戏）——
    //   关闭时整层隐藏，打开时整块原样保留；判定按 refId/mId 名单或 tnConfig.templateId/url 命中 threeInOneFloor/simpleCardFloor/walletFloor
    //   （对齐上游 JDPure v31 的 WALLET_FLOORS / WALLET_TPL_RE），老版 simpleCardFloorTN 同样适用。
    const WALLET_FLOORS = new Set(["simpleCardFloorTN", "simpleCardFloor_v26", "threeInOneFloor", "threeInOneFloor_v26", "jdmine_threeInOneFloor_v26", "newWalletIdFloor", "walletFloor", "walletFloor_v26"]);
    const WALLET_TPL_RE = /(?:threeInOneFloor|simpleCardFloor|walletFloor)/i;
    const isWalletFloor = (f) => {
      const mid = String(f.mId || ""), rid = String(f.refId || "");
      if (WALLET_FLOORS.has(mid) || WALLET_FLOORS.has(rid)) return true;
      const tc = (f.data && f.data.tnConfig) || f.tnConfig;
      if (tc && typeof tc === "object" && (WALLET_TPL_RE.test(String(tc.templateId || "")) || WALLET_TPL_RE.test(String(tc.url || "")))) return true;
      return false;
    };
    if (args.keep_wallet) DROP.delete("simpleCardFloorTN");
    // PLUS 开关：保留 plusFloor（老版）；新版的 PLUS 横幅在 conciseUserInfoFloorTN 的 tnData 里，见下方 TN 处理
    if (args.keep_plus) DROP.delete("plusFloor");
    // 足迹开关：保留「足迹/收藏/关注」栏。老版楼层叫 actionTNFloor，新版叫 behaviorFloor / behaviorFloor_v26 / jdmine_behavior_move，
    //   数据都在 tnData.behaviorList（functionId = liulanjilu 浏览记录 / shangpinguanzhu 商品关注 / dianpuguanzhu 店铺关注）。
    //   v18.37 之前只放行 actionTNFloor，新版这几个名字一直留在 DROP 里 → 开了开关足迹栏照样被删（v18.38 说「京东不再下发」是错的）。
    const ACT_FIDS = new Set(["liulanjilu", "shangpinguanzhu", "dianpuguanzhu"]);
    const isActRow = (f) => {
      const t = f && f.data && f.data.tnData;
      return !!t && Array.isArray(t.behaviorList) && t.behaviorList.some((b) => b && ACT_FIDS.has(String(b.functionId || "")));
    };
    if (args.keep_behavior) for (const k of ["actionTNFloor", "behaviorFloor", "behaviorFloor_v26", "jdmine_behavior_move"]) DROP.delete(k);

    const POP = ["commonPopup", "commonPopup_dynamic", "floatLayer", "equityTips", "equityWindows", "equityFloatLayer", "page_tips", "page_windows", "vpage_windows", "freqCardInfoList", "lottieFatigue", "lottieFatigueInfo", "sidebarXview", "dialogXview", "tipsXview", "newPlusBlackCard", "plusBlackCard", "studentCard", "titleBarIconBubble", "titleBarIconBubbleHeadGp", "serviceStripInfo"];
    // tnData 里默认清掉的键：
    //   concisePlusInfo = 新版 PLUS 横幅；cardListStatic = 资产栏里夹带的「抽奖开红包」横幅；cardList/newsInfo = 推广卡
    // v18.12：logisticsInfo = 订单状态行下方的「等待收货 [城市]您的快件已领取…」灰色提示条
    // v18.16：bigSaleFloor = 用户信息卡下方的「超级18」活动横幅（标题图 + 礼遇有你/手机特惠 两个入口），整个对象删掉
    // v18.34：equityWhiteCard = 资产卡上方白卡位（「新到 280元券」「临期 200元券」倒计时、「今日必领权益」「至高领66京豆」等轮播），整项删掉
    const TN = ["cardList", "cardListStatic", "giftInfo", "lottieList", "lottieFatigue", "redDotList", "bannerList", "tipsInfo", "newsInfo", "concisePlusInfo", "logisticsInfo", "bigSaleFloor", "equityWhiteCard"];
    if (!args.keep_wallet) TN.push("walletList");
    // PLUS 开关打开：不清掉 PLUS 相关键
    if (args.keep_plus) for (const k of ["concisePlusInfo", "userPlusInfo", "newPlusBlackCard", "plusBlackCard"]) { const i = TN.indexOf(k); if (i >= 0) TN.splice(i, 1); const j = POP.indexOf(k); if (j >= 0) POP.splice(j, 1); }
    // 注意：足迹栏(behaviorList) 不在 TN 删除名单里，只要楼层 actionTNFloor 被放行，足迹栏就会显示。
    // 千万不要因为足迹开关去移除 cardListStatic —— 那会把「抽奖开红包」横幅一起放出来（这正是之前的 bug）。

    let ch = false;
    const clean = (floors) => {
      if (!Array.isArray(floors)) return floors;
      const out = [];
      for (const f of floors) {
        if (!f || typeof f !== "object") continue;
        const mid = String(f.mId || ""), rid = String(f.refId || "");
        // 足迹开关打开时：只要这层是带 behaviorList（浏览记录/商品关注/店铺关注）的足迹栏，不管楼层名叫什么都放行
        const keepAct = !!args.keep_behavior && isActRow(f);
        if (!keepAct && (DROP.has(mid) || DROP.has(rid))) { ch = true; continue; }
        // 钱包开关关闭时：整个钱包块（新版三合一 threeInOneFloor_v26 整层）隐藏
        if (!args.keep_wallet && isWalletFloor(f)) { ch = true; continue; }
        const d = f.data;
        if (d && typeof d === "object") {
          if (del(d, POP)) ch = true;
          if (Array.isArray(d.commonTips) && d.commonTips.length) { d.commonTips = []; ch = true; }
          if (Array.isArray(d.commonWindows) && d.commonWindows.length) { d.commonWindows = []; ch = true; }
          if (d.commentRemindInfo && Array.isArray(d.commentRemindInfo.infos) && d.commentRemindInfo.infos.length) { d.commentRemindInfo.infos = []; ch = true; }
          const td = d.tnData;
          if (td && typeof td === "object") {
            if (del(td, TN)) ch = true;
            // v11：资产栏里的「秒送」券入口
            if (filt(td, "equityList", (q) => !(q && q.functionId === "couponMiaoSong"))) ch = true;
          }
          // v18.35：资产楼层换回京东旧版模板。新版 jdmine_equityFloor_v26 把顶栏写死（equity_box 上边距固定 54tp、equity_top 无显示条件），
          //   equityWhiteCard 删光也会留一块白和一个「>」小尖头（模板资源 right_title_arrow_1.png）；旧版 jdmine_simpleAssetsTN_new@15.34.0
          //   本来就没有顶栏，数据字段与新版一致（优惠券/京豆/我的E卡/购物卡/更多 + equityList/more/encData 照常渲染；URL 与 md5 已与京东下发核对一致）
          const eqCfg = d.tnConfig;
          if (eqCfg && typeof eqCfg === "object" && /@jdmine_equityFloor_v26@[\d.]+$/.test(String(eqCfg.templateId || ""))) {
            d.tnConfig = {
              moduleName: "jdmine",
              mId: "equityFloor",
              refId: "equityFloor",
              templateId: "taroNative:taroNativeSpace@jdmine@jdmine_simpleAssetsTN_new@15.34.0",
              url: "https://storage.jd.com/mpaas2-public/product/854033558/jdmine_simpleAssetsTN_new/taroNative-jdmine_simpleAssetsTN_new-20261119204953328.zip",
              md5: "7ca7d7d519068771032dafb71b78944f"
            };
            ch = true;
          }
          // v18.40：去掉顶部红色换肤背景后（readCustomSurfaceList 里已清空 MYJD_TOP_BGIMAGE / MYJD 的 imageUrl），
          //   头部白底上白色文字/白色图标看不见，把 light 作用域的文字色从 #FFFFFF 改成 #1A1A1A（图标是单色 PNG 由模板按该色描色）
          const hsc = td && typeof td === "object" ? td.headStyleConfig : null;
          const ts = hsc && typeof hsc === "object" ? hsc.textStyle : null;
          const sc = ts && typeof ts === "object" ? ts.scope : null;
          if (sc && typeof sc === "object" && String(sc.light || "").toUpperCase() === "#FFFFFF") { sc.light = "#1A1A1A"; ch = true; }
          // v11：右上角「设置」上冒出来的「工具」气泡
          const nav = d.topNavigationBar;
          if (nav && Array.isArray(nav.settingInfos)) for (const s of nav.settingInfos) if (s && s.redDot && s.redDot.bubbleText) { delete s.redDot; ch = true; }
        }
        out.push(f);
      }
      return out;
    };
    if (Array.isArray(obj.floors)) obj.floors = clean(obj.floors);
    if (obj.others && Array.isArray(obj.others.floors)) obj.others.floors = clean(obj.others.floors);
    if (del(obj, ["titleBarIconBubble", "titleBarIconBubbleHeadGp", "equityTips", "equityWindows", "equityFloatLayer"])) ch = true;
    return ch;
  }

  // 设置页：App 内「去广告设置」入口已移除（开关只在 Loon 面板）；头像卡片里「我的生活 · 重要的人…」去掉；顺手清掉历史遗留的入口
  function myjdSet(obj) {
    if (!Array.isArray(obj.floors)) return false;
    let ch = false;
    for (const f of obj.floors) {
      const nodes = f && f.data && Array.isArray(f.data.nodes) ? f.data.nodes : [];
      for (const n of nodes) if (n && typeof n === "object") {
        if ("lifeInfo" in n) { delete n.lifeInfo; ch = true; }
        if (n.functionId === "jdpureSetting") { ch = true; }
      }
      if (Array.isArray(f.data && f.data.nodes)) {
        const before = f.data.nodes.length;
        f.data.nodes = f.data.nodes.filter((n) => !(n && n.functionId === "jdpureSetting"));
        if (f.data.nodes.length !== before) ch = true;
      }
    }
    return ch;
  }

  // v18.40：「我的」页顶部整块红色换肤背景（京东换肤「27Y新年购物季高点期大促换肤」等）来自 readCustomSurfaceList：
  //   result.modeMap.normal.head / dark.head 里 pageCode=MYJD_TOP_BGIMAGE 的 imageUrl 就是红底带「福」字和渐变的顶图
  //   （标题主题键 title_MYJD_TOP_BGIMAGE_imageUrl），pageCode=MYJD 是同一套皮的顶栏红底图。
  //   把这两项的 imageUrl / imageUrlMd5 / imageColor 清空（dark 模式下 MYJD_TOP_BGIMAGE 本来就是空的，属合法状态），
  //   normal 模式下把 colorType 改成 DARK（模板 judgeTheme：LIGHT→白字 #FFFFFF，DARK→深字 #1A1A1A），
  //   配合 personinfo 里把 headStyleConfig.textStyle.scope.light 改成 #1A1A1A（白底深字）；
  //   其它页面（商详/购物车/订单/搜索等）的皮肤和底部导航 navigationAll（五个 Tab 及顺序）原样保留。
  function surfaceSkin(obj) {
    const r = obj && obj.result;
    const mm = r && r.modeMap;
    if (!mm || typeof mm !== "object") return false;
    const CODES = { MYJD_TOP_BGIMAGE: 1, MYJD: 1 };
    let ch = false;
    for (const mk of Object.keys(mm)) {
      const head = mm[mk] && mm[mk].head;
      if (!Array.isArray(head)) continue;
      for (const it of head) {
        if (!it || typeof it !== "object" || !CODES[String(it.pageCode || "")]) continue;
        if (it.imageUrl || it.imageUrlMd5 || it.imageColor) { it.imageUrl = ""; it.imageUrlMd5 = ""; it.imageColor = ""; ch = true; }
        const want = mk === "dark" ? "LIGHT" : "DARK";
        if (it.colorType !== want) { it.colorType = want; ch = true; }
      }
    }
    return ch;
  }

  // v18.41：商品详情主图左下角「东东」狗头入口（白色狗头 + 紫色「东东」角标，贴在主图左下角）：
  //   展示由 wareBusiness 的 imageInfo.mainPicAigcInfo（{aigcType:"2", tag:"DONG_DONG"}）触发（见上面 wareBusiness 分支整段剪掉），
  //   图标和跳转由 mainAiHighlight 的 mainPicAigc 提供（ddIcon=东东狗头图，ddUrl 跳东东 AI 聊天页 pageName=dongdong，isShrinkAnimated）。
  //   这里把 mainPicAigc 置空（aigcType "0"、ddIcon/ddUrl 清空、isShrinkAnimated "0"），保留对象本身不删字段，
  //   避免客户端拿不到字段时回退默认东东图标（和底栏 aiJoy 删空会回退内置模板是同一个坑）；skuId / imgUrl 原样保留。
  function mainAiHighlight(obj) {
    const m = obj && obj.mainPicAigc;
    if (!m || typeof m !== "object") return false;
    let ch = false;
    if (m.aigcType !== "0") { m.aigcType = "0"; ch = true; }
    if (m.ddIcon !== "") { m.ddIcon = ""; ch = true; }
    if (m.ddUrl !== "") { m.ddUrl = ""; ch = true; }
    if ("isShrinkAnimated" in m && m.isShrinkAnimated !== "0") { m.isShrinkAnimated = "0"; ch = true; }
    return ch;
  }

  // 「逛」页只留「关注」分栏（底栏「逛」本身是主程序写死的，去不掉）
  function discovery(obj) {
    if (!Array.isArray(obj.indexBanner)) return false;
    const kept = obj.indexBanner.filter((b) => b && String(b.title || "").trim() === "关注");
    if (!kept.length || kept.length === obj.indexBanner.length) return false;
    kept[0].redPointStatus = 0;
    obj.indexBanner = kept; obj.defaultTabId = String(kept[0].id); obj.redShowTabId = "";
    return true;
  }
  function newCustomerHb(obj) {
    const d = obj.data;
    if (!d || typeof d !== "object") return false;
    del(d, ["popAlertInfo", "popSignInfo", "flipDownInfo", "layerConfigInfo", "layerGoldCoinCapsuleInfo", "newCustomerSignPopInfo", "popTipInfo", "guideDto", "interactiveInfoParam"]);
    d.isShow = 0; d.popHb = "0"; d.floatType = 0; d.desktopWidgetFlag = false;
    return true;
  }

  // v11：搜索页底部「京东热榜 / 今日热搜 / 数码极客…」榜单（京东和秒送的搜索页都是这个接口），「搜索发现」不动
  function hotSearchTerms(obj) {
    if (!Array.isArray(obj.data) || !obj.data.length) return false;
    obj.data = [];
    return true;
  }

  // v13：从 JSON 文本里剪掉 "key":{...}（连同一个逗号），只认对象值；找不到或结构不对就原样返回。
  //      商品页底部「您有 1 个红包即将过期，快去使用吧」黄条 = tnOverlayDataMap.BottomTipBar
  function cutKey(text, key) {
    const m = new RegExp('"' + key + '"\\s*:\\s*\\{').exec(text);
    if (!m) return text;
    let i = m.index + m[0].length, depth = 1, inStr = false;
    for (; i < text.length && depth; i++) {
      const ch = text.charCodeAt(i);
      if (inStr) { if (ch === 92) i++; else if (ch === 34) inStr = false; }
      else if (ch === 34) inStr = true;
      else if (ch === 123) depth++;
      else if (ch === 125) depth--;
    }
    if (depth) return text;
    let a = m.index, b = i;
    let j = b; while (j < text.length && /\s/.test(text[j])) j++;
    if (text[j] === ",") b = j + 1;
    else { let k = a - 1; while (k >= 0 && /\s/.test(text[k])) k--; if (text[k] === ",") a = k; else if (!(text[k] === "{" && text[j] === "}")) return text; }
    return text.slice(0, a) + text.slice(b);
  }
  // v13：商品页右上角分享键上冒出来的「领福利」气泡（分享裂变活动），分享本身不受影响
  function shareBubble(obj) {
    const d = obj.data;
    if (!d || typeof d !== "object" || !d.bubbleTextContent) return false;
    d.bubbleTextContent = ""; d.redDotStatus = 0; d.hitActivity = false; d.isHitActivity = false;
    return true;
  }

  // 秒送页（hours_home）
  function hoursHome(obj) {
    const r = obj.result;
    if (!r) return false;
    let ch = false;
    const sf = r.config && r.config.searchFloor;
    if (sf && Array.isArray(sf.data)) for (const s of sf.data) if (s && "searchWords" in s) { delete s.searchWords; ch = true; }
    // 顶部图标（floorStyle 37）和运营标签横条整排去掉
    if (filt(r, "data", (x) => x && String(x.floorStyle) !== "37" && !(x.tnConfigVO && x.tnConfigVO.businessCode === "nearby_HourlyGo_Operation_Tags") && !isAd(x))) ch = true;
    // v11：独立秒送页顶部「常点 · 首页 · 购物」去掉「常点」
    const tt = r.config && r.config.topTabFloor;
    if (tt && Array.isArray(tt.data) && tt.data.length > 1) {
      const kept = tt.data.filter((t) => !(t && String(t.tabName || t.name || "").trim() === "常点"));
      if (kept.length && kept.length !== tt.data.length) {
        if (!kept.some((t) => t && t.selectFlag)) { const home = kept.find((t) => t && String(t.tabName) === "首页"); if (home && "selectFlag" in home) home.selectFlag = 1; }
        tt.data = kept; ch = true;
      }
    }
    return ch;
  }
  // 外卖首页信息流（hours_feeds_xxxx）
  function hoursFeeds(obj) {
    const r = obj.result;
    if (!r) return false;
    let ch = false;
    // 「钓个外卖 · 再享6折 · 领券中心 · 签到领券」横条（92 / Operation_Tags）、「超级补贴」（38 / HotProductFloor）
    const isAdFloor = (x) => {
      const bc = String((x && x.tnConfigVO && x.tnConfigVO.businessCode) || "");
      return !!x && (String(x.floorStyle) === "92" || bc === "nearby_HourlyGo_Operation_Tags" || bc === "HourlyGo_HotProductFloor");
    };
    // v16：京东外卖 App 里这两层原样保留（删空会让筛选栏盖住第一家店，留空壳又多一条白条）；京东 App 的秒送页照旧去掉
    const hcf = r.homeChannelFloorVOS;
    if (!/JDWaimai/i.test(ua) && Array.isArray(hcf) && hcf.some(isAdFloor)) {
      r.homeChannelFloorVOS = hcf.filter((x) => x && !isAdFloor(x));
      ch = true;
    }
    // v11：插在店铺中间的横幅（今日特价 / 偏好助手 = type 220 CMS_Banner）、超市穿插（type 210 Retail_Hot_Products）
    if (Array.isArray(r.feedsDataList)) {
      for (const tab of r.feedsDataList) {
        if (!tab || !Array.isArray(tab.feedsDataVOList)) continue;
        const before = tab.feedsDataVOList.length;
        const kept = tab.feedsDataVOList.filter(isStoreItem);
        if (kept.length && kept.length !== before) {
          tab.feedsDataVOList = kept;
          if ("feedsTabDataSize" in tab) tab.feedsTabDataSize = typeof tab.feedsTabDataSize === "number" ? kept.length : String(kept.length); // 条数和列表对上（原来是字符串）
          ch = true;
        }
      }
    }
    return ch;
  }
  // 店铺流里插播的横幅（今日特价 / 偏好助手 = CMS_Banner）、超市穿插（Retail_Hot_Products）
  function isStoreItem(x) {
    return !!x && !/^HourlyGo_(?:CMS_Banner|Retail_Hot_Products\w*)$/.test(String((x.tnConfigVO && x.tnConfigVO.businessCode) || ""));
  }
  // v12：往下滑翻页（hours_feeds_page，第 2 页起）同样去插播；feedsTabDataSize 是累计条数，删几条就减几条
  function hoursFeedsPage(obj) {
    const r = obj.result;
    if (!r || !Array.isArray(r.data)) return false;
    const kept = r.data.filter(isStoreItem);
    const n = r.data.length - kept.length;
    if (!n || !kept.length) return false;
    r.data = kept;
    if (r.feedsTabDataSize != null && !isNaN(Number(r.feedsTabDataSize))) {
      const v = Math.max(0, Number(r.feedsTabDataSize) - n);
      r.feedsTabDataSize = typeof r.feedsTabDataSize === "number" ? v : String(v);
    }
    return true;
  }
  function wmHome(obj) {
    if (!Array.isArray(obj.floors)) return false;
    // v12：「每日赚钱 · 超级月卡 · 领券中心 · 亲密卡 · 签到领券」那一排 = newIconfloorTN
    const keepWallet = !!args.keep_wallet;
    obj.floors = obj.floors.filter((f) => f && (keepWallet || f.mId !== "newWalletIdFloor") && f.mId !== "recommendfloor" && f.refId !== "newIconfloorTN");
    const TNW = keepWallet ? ["newsInfo", "cardList", "cardListStatic"] : ["newsInfo", "cardList", "cardListStatic", "walletList"];
    for (const f of obj.floors) if (f.data && f.data.tnData) del(f.data.tnData, TNW);
    return true;
  }
  function dianping(obj) {
    const d = obj.data;
    if (!d || !(d.tabList || d.searchDTO || d.wishlistDTO)) return false;
    let ch = false;
    if (d.searchDTO && del(d.searchDTO, ["searchWords"])) ch = true;
    if (d.wishlistDTO && del(d.wishlistDTO, ["bubbleTip"])) ch = true;
    if (Array.isArray(d.tabList)) {
      d.tabList = d.tabList.filter((t) => t && (t.code === "recommendation" || t.code === "find_food")).map((t) => {
        if (t.code === "recommendation" && Array.isArray(t.dpHomeFeedTabResultDTOList)) t.dpHomeFeedTabResultDTOList = t.dpHomeFeedTabResultDTOList.slice(0, 2);
        t.dpHomeBannerResultDTOList = [];
        return t;
      });
      ch = true;
    }
    return ch;
  }
  function tabHomeInfo(obj) { return obj.result ? del(obj.result, ["iconInfo", "roofTop"]) : false; }
  function floorDataForColor(obj) {
    if (!obj.CHANNEL_FLOOR_RES || !obj.CHANNEL_FLOOR_RES.itemDataMap) return false;
    obj.CHANNEL_FLOOR_RES.itemDataMap = {};
    return true;
  }

}
try { jdpure(); } catch (_) { $done({}); }
