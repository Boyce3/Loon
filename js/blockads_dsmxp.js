/**
 * 德施曼智能锁 App 去广告脚本
 * 适用 Loon http-response（requires-body），兼容 Surge / Quantumult X 共同子集
 *
 * 生效项：首页配置广告位、广告位/发现页横幅、弹窗、全局广告开关、
 *         商城商品列表、首页AI、发现页帖子与话题；
 *         H5 静态元素（客服球、增值服务、客服卡、订单/售后卡、商品区留白）。
 * 不处理：商城/发现原生 tab、首页搜索框、顶部双12横幅（按要求保留）。
 */
(function () {
  var url = $request.url;
  var body = $response.body;
  var noop = function () { $done({}); };

  // H5 页面要隐藏的元素。只用语义类名或精确 scoped 类，
  // 严禁裸用 [data-v-xxx]（会误伤主容器导致白屏）。
  var HIDE_CSS = ''
    + '.online-service{display:none!important}'                    // 右下角客服球
    + '[data-v-1a454500]{display:none!important}'
    + '[data-v-78b5f1cf]{display:none!important}'                  // 增值服务宫格
    + '.consult-card,.consult-tags{display:none!important}'        // 商城客服卡
    + '[data-v-263b8c4b]{display:none!important}'                  // 我的订单卡
    + '[data-v-4c9a91bc]{display:none!important}'                  // 售后卡
    + '.goods-list-wrapper{min-height:0!important}';               // 商品清空后的留白

  // H5 样式表：末尾追加隐藏规则
  if (/cdncos\.dsmxp\.com\/h5\/.*\.css/.test(url)) {
    if (!body) return noop();
    if (body.indexOf('.online-service{display:none!important}') >= 0) return noop();
    return $done({ body: body + '\n' + HIDE_CSS });
  }

  // H5 页面 HTML：head 里注入隐藏样式
  if (/vueh5\.dsmxp\.com\/(mall\/home|mine\/index)/.test(url)) {
    if (!body) return noop();
    var tag = '<style id="dsmxp-ad-style">' + HIDE_CSS + '</style>';
    var html = body;
    if (html.indexOf('</head>') >= 0) html = html.replace('</head>', tag + '</head>');
    else if (html.indexOf('</body>') >= 0) html = html.replace('</body>', tag + '</body>');
    else if (html.indexOf('</html>') >= 0) html = html.replace('</html>', tag + '</html>');
    else html = tag + html;
    return $done({ body: html });
  }

  // JSON 接口改写
  if (!body) return noop();
  try {
    var obj = JSON.parse(body);
    if (!obj || typeof obj !== 'object') return noop();
    var changed = false;
    var data = obj.data;

    // 首页设备配置
    if (/deviceV2\/lock\/detailAndConfigV3/.test(url)) {
      var list = data || [];
      for (var i = 0; i < list.length; i++) {
        var d = list[i];
        if (!d || typeof d !== 'object') continue;
        if (d.bannerViewList && d.bannerViewList.length) { d.bannerViewList = []; changed = true; }
        if (d.appBottomBarEntranceInfo) { d.appBottomBarEntranceInfo.showEntrance = false; changed = true; }
        if (d.productAd && d.productAd.materials && d.productAd.materials.length) { d.productAd.materials = []; changed = true; }
        if (d.indexTradeInEntranceView) { d.indexTradeInEntranceView.showTradeInEntrance = false; changed = true; }
      }
    }

    // 广告位 / 发现页横幅
    if (/advertise\/get|community_api\/community\/app\/banner\/list/.test(url)) {
      if (Array.isArray(data) && data.length) { obj.data = []; changed = true; }
    }

    // 发现页帖子与话题
    if (/community_api\/community\/app\/feed\/list/.test(url)) {
      if (data && Array.isArray(data.list) && data.list.length) {
        data.list = []; data.hasMore = false; changed = true;
      }
    }
    if (/community_api\/community\/app\/topic\/(hot|list)/.test(url)) {
      if (Array.isArray(data) && data.length) { obj.data = []; changed = true; }
      else if (data && Array.isArray(data.list) && data.list.length) { data.list = []; changed = true; }
    }

    // 首页弹窗
    if (/homePagePopUp\/(get|appMallPopUpList)/.test(url)) {
      if (Array.isArray(data) && data.length) { obj.data = []; changed = true; }
    }

    // 全局广告开关
    if (/app\/config\/adConfigV2/.test(url)) {
      var adList = data || [];
      for (var a = 0; a < adList.length; a++) {
        var ad = adList[a];
        if (!ad || typeof ad !== 'object') continue;
        ['marketingPushing', 'adShakeIt', 'adPersonalized', 'adShow', 'openScreenAd'].forEach(function (k) {
          if (ad[k] === true) { ad[k] = false; changed = true; }
        });
        if (ad.advertisementInfo) {
          for (var k2 in ad.advertisementInfo) {
            if (ad.advertisementInfo[k2]) { ad.advertisementInfo[k2] = 0; changed = true; }
          }
        }
      }
    }

    // 首页 AI 灰度开关
    if (/ai\/grey\/check/.test(url) && Array.isArray(data)) {
      for (var g = 0; g < data.length; g++) {
        if (data[g] === true) { data[g] = false; changed = true; }
      }
    }

    // 商城商品列表
    if (/mall\/item\/query/.test(url)) {
      if (data && Array.isArray(data.list) && data.list.length) {
        data.list = []; data.totalCount = 0; data.totalPage = 0; changed = true;
      }
    }

    return changed ? $done({ body: JSON.stringify(obj) }) : noop();
  } catch (e) {
    noop();
  }
})();
