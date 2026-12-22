(() => {
  "use strict";
  const sites = {
    box:["box","文件快递柜","File Locker"], token:["token","Token 看板","Token Usage"],
    ip:["ip","IP 透视","IP Lens"],asspp:["asspp","多区应用中心","App Center"],
    drive:["drive","聚合云盘","Cloud Drive"],bot:["bot","视觉机器人","Vision Bot"],
    status:["status","集群监控","Fleet Monitor"],traffic:["traffic","流量中枢","Traffic"],
    buffett:["buffett","投研终端","Research"]
  };
  const aliases = {pan:"drive",sub:"traffic","status-k9x2":"status",sg:"bot"};
  const host=location.hostname.match(/^([a-z0-9-]+)\.lmlu\.de$/)?.[1];
  const site=sites[aliases[host]||host];
  if(!site||document.getElementById("lmlu-bar"))return;
  const [key,zh,en]=site;
  const art={"logo":"<svg class=\"lm-computer\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 36 32\" shape-rendering=\"crispEdges\">\n  <!-- Compact computer, keyboard, and wired mouse. -->\n  <path fill=\"#21221f\" d=\"M5 1h22v1h2v1h1v20h-1v2h-3v1h1v2h1v2h-1v1H1v-1H0v-2h1v-2h1v-1h3v-2H3V3h1V2h1z\"/>\n  <path fill=\"#b2b0a5\" d=\"M23 3h5v1h1v18h-1v1h-4zM6 23h19v2H6z\"/>\n  <path fill=\"#f5f3e9\" d=\"M5 2h18v1h1v18h-1v1H5v-1H4V3h1z\"/>\n  <path fill=\"#21221f\" d=\"M7 4h14v1h1v10h-1v1H7v-1H6V5h1zM15 18h7v1h-7zM24 3h1v18h-1zM26 5h1v7h-1z\"/>\n  <path fill=\"#ff6729\" d=\"M8 5h12v1h1v8h-1v1H8v-1H7V6h1zM6 18h2v2H6z\"/>\n  <path fill=\"#21221f\" d=\"M10 8h2v2h-2zM16 8h2v2h-2zM10 11h1v1h6v-1h1v1h-1v1h-6v-1h-1z\"/>\n  <path fill=\"#fffefa\" d=\"M8 6h3v1H9v1H8zM5 3h17v1H5zM3 26h22v1h1v2H2v-2h1z\"/>\n  <path fill=\"#807e74\" d=\"M3 29h23v1H2v-1zM5 21h18v1H5zM25 14h1v1h-1zM27 15h1v1h-1zM25 16h1v1h-1zM27 17h1v1h-1zM25 18h1v1h-1zM27 19h1v1h-1z\"/>\n  <path fill=\"#21221f\" d=\"M4 27h2v1H4zM7 27h2v1H7zM10 27h2v1h-2zM13 27h2v1h-2zM16 27h2v1h-2zM19 27h2v1h-2zM22 27h2v1h-2zM6 29h2v1H6zM9 29h10v1H9zM20 29h3v1h-3zM30 18h3v1h1v3h-1v2h2v1h1v5h-1v1h-5v-1h-1v-5h1v-1h2v-3h1v-1h-1v-1h-2z\"/>\n  <path fill=\"#f5f3e9\" d=\"M30 26h1v-1h1v2h1v-2h1v1h1v3h-1v1h-3v-1h-1z\"/>\n</svg><svg class=\"logotype\" viewBox=\"0 0 57 10\" aria-hidden=\"true\" fill=\"currentColor\">\n              <path d=\"M0 0h4v8h2v2H3V9H2V2H0zM8 3h9v1h1v6h-2V5h-2v5h-2V5h-2v5H8zM20 0h4v8h2v2h-3V9h-1V2h-2zM28 3h2v5h3V3h2v7h-6V9h-1z\"/>\n              <path class=\"ink-orange\" d=\"M37 8h2v2h-2z\"/>\n              <path d=\"M46 0h2v10h-6V9h-1V4h1V3h4zM43 5v3h3V5z\" fill-rule=\"evenodd\"/>\n              <path transform=\"translate(50)\" d=\"M1 3h5v1h1v3H2v1h5v2H1V9H0V4h1zM2 5v1h3V5z\" fill-rule=\"evenodd\"/>\n            </svg>","ip":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M8 1h8v1h2v1h2v2h1v2h1v7h-1v2h1v1h2v2h2v2h1v3h-1v1h-4v-1h-1v-2h-2v-2h-2v-2h-2v1H8v-1H6v-1H4v-2H3v-2H2V7h1V5h1V3h2V2h2z\"/>\n              <path class=\"paper\" d=\"M8 3h8v1h2v1h1v2h1v6h-1v2h-2v1h-2v1H8v-1H6v-1H5v-2H4V7h1V5h1V4h2z\"/>\n              <path class=\"shade\" d=\"M17 5h1v2h1v6h-1v1h-1v1h-2v1H8v-1h5v-1h2v-1h2z\"/>\n              <path class=\"ink-orange\" d=\"M7 7h2v6H7zM11 7h5v1h1v3h-1v1h-3v1h-2zM20 17h1v1h2v2h2v3h-2v-2h-2v-2h-2v-1h1z\"/>\n              <path class=\"paper\" d=\"M13 8h2v2h-2z\"/>\n              <path d=\"M23 3h1v2h2v1h-2v2h-1V6h-1V5h1zM2 18h1v2h2v1H3v2H2v-2H0v-1h2z\"/>\n            </svg>","drive":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M10 2h7v1h2v2h1v2h3v1h2v2h1v4h-2v2H5v-1H3v-2H2V9h1V7h2V6h3V4h2z\"/>\n              <path class=\"paper\" d=\"M11 4h5v1h2v2h1v2h4v1h1v3h-1v1H5v-1H4v-3h1V8h4V6h2z\"/>\n              <path class=\"shade\" d=\"M21 10h2v3h-2v1H6v-1h12v-1h3z\"/>\n              <path d=\"M4 17h20v1h1v1h1v5H2v-5h1v-1h1z\"/>\n              <path class=\"shade\" d=\"M4 20h20v2H4z\"/>\n              <path class=\"paper\" d=\"M5 18h18v1H5zM10 12h8v6h-8z\"/>\n              <path class=\"ink-orange\" d=\"M12 8h4v5h3v1h-1v1h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1v-1H9v-1h3z\"/>\n              <path d=\"M18 20h2v1h-2zM21 20h2v1h-2z\"/>\n              <path class=\"ink-orange\" d=\"M5 20h4v2H5z\"/>\n            </svg>","box":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M12 1h4v1h3v1h2v1h3v1h2v15h-2v1h-2v1h-3v1h-2v1h-2v1h-3v-1h-2v-1H8v-1H5v-1H3v-1H2V5h2V4h3V3h2V2h3z\"/>\n              <path class=\"paper\" d=\"M12 3h4v1h3v1h3v1h2v13h-3v1h-2v1h-3v1h-4v-1h-2v-1H7v-1H4V6h3V5h2V4h3z\"/>\n              <path class=\"shade\" d=\"M14 11h3v-1h3V9h2V8h2v11h-3v1h-2v1h-3v1h-2z\"/>\n              <path d=\"M3 6h3v1h3v1h3v1h4V8h3V7h3V6h3v2h-3v1h-2v1h-3v1h-2v12h-2V11h-2v-1H8V9H6V8H3z\"/>\n              <path class=\"ink-orange\" d=\"M6 7h2V6h3V5h2V4h3V3h2v1h2v1h-1v1h-3v1h-2v1h-3v6H7V8H6z\"/>\n              <path d=\"M5 16h2v1h3v1h1v1H9v-1H6v-1H5zM18 17h1v1h-1zM20 16h1v1h-1zM22 15h1v1h-1zM18 19h1v1h-1zM20 18h1v1h-1zM22 17h1v1h-1z\"/>\n            </svg>","asspp":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M6 2h20v17h-4v4H1V6h5z\"/>\n              <path class=\"shade\" d=\"M8 4h16v13H8z\"/>\n              <path class=\"paper\" d=\"M8 4h16v2H8z\"/>\n              <path d=\"M6 6h16v13H6z\"/>\n              <path class=\"paper\" d=\"M3 8h17v13H3z\"/>\n              <path class=\"ink-orange\" d=\"M3 8h17v3H3z\"/>\n              <path d=\"M3 11h17v1H3zM4 9h1v1H4zM6 9h1v1H6zM8 9h1v1H8zM5 14h4v4H5zM11 14h4v4h-4zM17 14h1v1h2v1h2v1h2v1h2v2h-3v1h1v2h1v2h-4v-1h-1v-2h-1v1h-2z\"/>\n              <path class=\"shade\" d=\"M6 15h2v2H6z\"/>\n              <path class=\"ink-orange\" d=\"M12 15h2v2h-2z\"/>\n              <path class=\"paper\" d=\"M18 16h1v1h2v1h2v1h-2v2h1v2h-1v-2h-1v-1h-1v1h-1z\"/>\n            </svg>","token":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M5 4h10v1h3v2h1v13h-2v2H5v-1H2v-2H1V7h1V5h3z\"/>\n              <path class=\"paper\" d=\"M5 6h10v1h2v1h-2v1H5V8H3V7h2zM3 10h2v1h10v1H5v-1H3zM3 14h2v1h10v1H5v-1H3zM3 18h2v1h10v1H5v-1H3z\"/>\n              <path class=\"shade\" d=\"M5 10h11v2H5zM5 14h10v2H5zM5 18h9v2H5z\"/>\n              <path d=\"M14 7h8v1h2v2h2v2h1v7h-1v2h-2v2h-2v1h-8v-1h-2v-2h-2v-2H9v-7h1v-2h2V8h2z\"/>\n              <path class=\"ink-orange\" d=\"M15 9h6v1h2v2h1v1h1v5h-1v1h-1v2h-2v1h-6v-1h-2v-2h-1v-1h-1v-5h1v-1h1v-2h2z\"/>\n              <path class=\"paper\" d=\"M15 10h5v1h-5v1h-1v2h-1v-2h1v-1h1z\"/>\n              <path d=\"M15 13h7v2h-3v5h-2v-5h-2zM22 1h1v2h2v1h-2v2h-1V4h-2V3h2z\"/>\n            </svg>","buffett":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M1 22h26v2H1zM3 14h6v8H3zM11 11h6v11h-6zM19 7h6v15h-6z\"/>\n              <path class=\"paper\" d=\"M5 16h2v6H5z\"/>\n              <path class=\"shade\" d=\"M13 13h2v9h-2z\"/>\n              <path class=\"ink-orange\" d=\"M21 9h2v13h-2zM3 10h2V8h2V6h2V4h2v1h2v2h2V5h2V3h2V2h-2V1h6v5h-2V4h-1v1h-2v2h-2v2h-4V7h-2V6H9v2H7v2H5v2H3z\"/>\n            </svg>","bot":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M12 1h4v1h1v3h-2v2h7v1h2v3h2v1h1v7h-1v1h-2v2h-2v1H6v-1H4v-2H2v-1H1v-7h1v-1h2V8h2V7h7V5h-2V2h1z\"/>\n              <path class=\"ink-orange\" d=\"M13 2h2v2h-2zM2 13h2v5H2zM24 13h2v5h-2z\"/>\n              <path class=\"paper\" d=\"M7 9h14v1h1v10h-1v1H7v-1H6V10h1z\"/>\n              <path class=\"shade\" d=\"M7 19h14v2H7zM20 10h2v10h-2z\"/>\n              <path d=\"M9 11h10v1h1v5h-1v1H9v-1H8v-5h1zM12 19h4v1h-4z\"/>\n              <path class=\"ink-orange\" d=\"M10 13h2v3h-2zM16 13h2v3h-2z\"/>\n              <path d=\"M24 3h1v2h2v1h-2v2h-1V6h-2V5h2z\"/>\n            </svg>","status":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M5 2h18v1h1v1h1v1h1v6h-1v1h1v5h-1v1h1v5H2v-5h1v-1H2v-5h1v-1H2V5h1V4h1V3h1z\"/>\n              <path class=\"shade\" d=\"M6 3h16v1h1v1H5V4h1zM4 7h20v3H4zM4 13h20v3H4zM4 19h20v3H4z\"/>\n              <path class=\"paper\" d=\"M4 6h19v3H4zM4 12h19v3H4zM4 18h19v3H4z\"/>\n              <path d=\"M10 7h6v1h-6zM10 13h6v1h-6zM10 19h6v1h-6zM18 7h1v1h-1zM20 7h1v1h-1zM18 13h1v1h-1zM20 13h1v1h-1zM18 19h1v1h-1zM20 19h1v1h-1z\"/>\n              <path class=\"ink-orange\" d=\"M5 7h3v2H5zM5 13h3v2H5zM5 19h3v2H5z\"/>\n              <path d=\"M5 23h4v1H5zM19 23h4v1h-4z\"/>\n            </svg>","traffic":"<svg class=\"art\" viewBox=\"0 0 28 26\" aria-hidden=\"true\">\n              <path d=\"M7 2h3v2h2v2h2v2h2v3h-5v7H5v-7H1V8h2V6h2V4h2zM17 7h6v7h4v3h-2v2h-2v2h-2v2h-3v-2h-2v-2h-2v-2h-2v-3h5z\"/>\n              <path class=\"ink-orange\" d=\"M7 5h2v1h1v1h2v2H9v7H7V9H4V8h1V7h1V6h1z\"/>\n              <path class=\"shade\" d=\"M19 9h2v7h3v1h-2v2h-2v1h-1v-1h-1v-1h-1v-1h-1v-1h3z\"/>\n              <path class=\"paper\" d=\"M19 9h1v9h-1z\"/>\n              <path d=\"M5 19h6v1H5zM5 21h6v2H5zM17 5h6v1h-6zM17 2h6v2h-6z\"/>\n            </svg>"};
  const root=document.documentElement, $=s=>document.querySelector(s);
  const page=key==="bot" ? (location.pathname==="/login"?"login":location.pathname==="/console"?"console":"panel") :
    key==="status"&&location.pathname==="/login"?"login":"main";
  root.dataset.lmlu=key;
  root.dataset.lmluPage=page;
  const bar=document.createElement("div");
  bar.id="lmlu-bar";
  bar.setAttribute("role","banner");
  bar.innerHTML='<a class="lm-logo" href="https://lmlu.de/" aria-label="LMLU.DE">'+art.logo+'</a>'+
    '<span class="lm-name"></span><div id="lmlu-native"></div>'+
    '<a class="lm-back" href="https://lmlu.de/">主页 ↗</a>'+
    '<button id="lmlu-theme" type="button" aria-label="切换明暗" title="切换明暗">'+
    '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path class="lm-moon" d="M20.9 13.1A9 9 0 0 1 10.8 3a9.1 9.1 0 1 0 10.1 10.1Z"/>'+
    '<g class="lm-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g></svg></button>';
  document.body.prepend(bar);
  const prefs=$('#lmlu-theme');
  function theme(dark){
    root.dataset.lmluTheme=dark?"dark":"light";
    prefs.setAttribute("aria-pressed",String(dark));
  }
  let saved;
  try{saved=localStorage.getItem("lmlu-theme")}catch{}
  theme(saved?saved==="dark":root.classList.contains("dark"));
  function appTheme(){
    if(key!=="asspp")return;
    const button=$("#root aside>div:last-child>button[title]:only-child");
    if(button&&/^(日间模式|夜间模式|跟随系统|light( mode)?|dark( mode)?|system( default)?|auto)$/i.test(button.title))return button;
  }
  prefs.onclick=()=>{
    const nativeTheme=appTheme();
    if(nativeTheme){
      nativeTheme.click();
      return;
    }
    const dark=root.dataset.lmluTheme!=="dark";
    theme(dark);
    try{localStorage.setItem("lmlu-theme",dark?"dark":"light")}catch{}
    if(key==="ip"||key==="asspp")root.classList.toggle("dark",dark);
  };
  if(key==="ip"||key==="asspp"){
    new MutationObserver(()=>theme(root.classList.contains("dark"))).observe(root,{attributes:true,attributeFilter:["class"]});
    if(saved&&!appTheme())root.classList.toggle("dark",saved==="dark");
  }

  function icon(k=key){
    const span=document.createElement("span");
    span.className="lm-art";
    span.setAttribute("aria-hidden","true");
    span.innerHTML=art[k];
    return span;
  }
  function text(selector,value){
    const t=$(selector);
    if(t&&t.textContent!==value)t.textContent=value;
  }
  function native(selector){
    const node=$(selector);
    if(node)$("#lmlu-native").append(node);
  }
  function pageTitle(selector){
    const el=$(selector);
    if(!el)return;
    const wrap=document.createElement("div");
    wrap.className="lm-title";
    el.before(wrap);
    wrap.append(icon(),el);
  }
  function locale(english){
    text("#lmlu-bar .lm-name",english?en:zh);
    text("#lmlu-bar .lm-back",english?"Home ↗":"主页 ↗");
    prefs.title=english?"Toggle theme":"切换明暗";
    prefs.setAttribute("aria-label",prefs.title);
    if(key==="box"){
      const labels={tabChannelBtn:["取件","Collect"],tabUploadBtn:["寄存","Send"],adminModeBtn:["管理台","Admin"],
        enterDoorTitle:["取件码","Pickup code"],doorBtn:["取件","Open"],newChannelTitleText:["新建通道","New channel"],
        newCodeLabelText:["取件码","Pickup code"],btnRandomCode:["随机生成","Generate"],newChannelNameLabelText:["通道名称","Channel name"],
        chSubFileBtn:["文件","Files"],chSubImgBtn:["图片","Images"],chSubTextBtn:["文本","Text"],newSubFileBtn:["文件","Files"],
        newSubImgBtn:["图片","Images"],newSubTextBtn:["文本","Text"],btnSubmitNew:["创建并上传","Create and upload"],btnSubmitNewText:["创建并保存","Create and save"],
        btnDownloadAll:["全部下载","Download all"],btnCopyShare:["复制链接","Copy link"],btnSubmitChannelText:["发送","Send"],
        langToggleBtn:["EN","中文"],siteTitleText:[zh,en]};
      for(const [id,v] of Object.entries(labels))text("#"+id,v[Number(english)]);
      $("#newCodeInput").placeholder=english?"Choose a pickup code":"自定义或随机生成";
      $("#doorCodeInput").placeholder=english?"Enter pickup code":"输入取件码";
    }
    if(key==="token"){
      text(".hero h1",english?"Usage & cost":"用量与费用");
      text("#btnModeTokens","Token");
      text("#btnModeUSD",english?"Cost ($)":"费用 ($)");
      text('[data-i18n="cardAGSplit"]',"Gemini");
      text('[data-i18n="cardCodexSplit"]',"Codex");
      text('#trendChartTitle',english?"Daily usage":"每日用量");
      text("#langToggle",english?"中文":"EN");
    }
    if(key==="status")text("#probe-lang-btn",english?"中文":"EN");
  }
  function translate(id){
    const button=$(id);
    if(!button)return;
    const update=()=>locale(/中文|简中|\bzh\b|中国/i.test(button.textContent));
    button.addEventListener("click",()=>requestAnimationFrame(update));
    update();
    window.addEventListener("DOMContentLoaded",()=>requestAnimationFrame(update),{once:true});
  }
  text("#lmlu-bar .lm-name",zh);
  switch(key){
    case "box":{
      native(".header-actions");
      const main=$("body>main");
      if(!main)break;
      const surface=document.createElement("div");
      surface.className="lm-locker";
      const visual=document.createElement("div");
      visual.className="lm-parcel";
      visual.innerHTML='<span aria-hidden="true"></span><small>BOX.LMLU.DE</small>';
      main.before(surface);surface.append(visual,main);
      main.querySelector(".hero").prepend(icon());
      translate("#langToggleBtn");
      break;
    }
    case "token":{
      native(".nav-controls");
      pageTitle(".hero h1");
      document.title=zh+" · LMLU.DE";
      translate("#langToggle");
      // ECharts initializes before this theme changes the dashboard's column widths.
      const resizeCharts=new ResizeObserver(entries=>{
        for(const {target} of entries){
          const chart=window.echarts?.getInstanceByDom(target);
          if(!chart||!target.clientWidth||!target.clientHeight)continue;
          if(chart.getWidth()!==target.clientWidth||chart.getHeight()!==target.clientHeight){
            chart.resize({silent:true});
          }
        }
      });
      document.querySelectorAll("#trendChart,#shareChart").forEach(box=>resizeCharts.observe(box));
      break;
    }
    case "traffic":{
      native(".top-actions");
      pageTitle(".wrap h1");
      text(".wrap h1","订阅与流量");
      text("#btn-refresh","刷新");
      const names=["在线订阅","节点数","已用流量","访问方式"];
      document.querySelectorAll(".kpi-label").forEach((t,i)=>{if(names[i])t.textContent=names[i]});
      text(".kpi:last-child .kpi-val","白名单 / 密码");
      break;
    }
    case "status":{
      if(page==="login"){ $(".login-card")?.prepend(icon());break; }
      native(".topbar-right");
      pageTitle(".page-heading h1");
      translate("#probe-lang-btn");
      break;
    }
    case "bot":{
      if(page==="panel")pageTitle("main header h1");
      if(page==="console"){
        pageTitle(".title-group h1");
        text(".card-header h2","实时屏幕");
        document.querySelectorAll(".wrap button,.wrap .tab").forEach(btn=>{
          for(const child of btn.childNodes)if(child.nodeType===Node.TEXT_NODE)
             child.nodeValue=child.nodeValue.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u,"");
        });
      }
      if(page==="login"){
        text("h1","视觉机器人");text("#btn","登录 →");
        $(".card")?.prepend(icon());
      }
      break;
    }
    case "buffett":pageTitle("header h1");text("header h1","投研终端");break;
  }
  if(key==="drive"||key==="asspp"){
    const app=$("#root")||$("#app");
    function paint(){
      if(key==="drive"){
        const box=$(".obj-box");
        const list=box?.querySelector(":scope>.list");
        const empty=list && list.childElementCount===1 && list.firstElementChild.matches(".title");
        const noticeInView=box?.querySelector(":scope>.lm-blank");
        if(!empty)noticeInView?.remove();
        if(empty&&!noticeInView){
          const notice=document.createElement("div");
          notice.className="lm-blank";
          notice.append(icon());
          const label=document.createElement("strong");
          label.textContent="暂无文件";
          notice.append(label);
          box.append(notice);
        }
      }else if(key==="asspp"){
        const control=appTheme();
        if(control){
          root.dataset.lmluNativeTheme="true";
          const system=/跟随系统|system|auto/i.test(control.title);
          prefs.toggleAttribute("data-system",system);
          prefs.title=control.title;
          prefs.setAttribute("aria-label","切换主题 · "+control.title);
          theme(root.classList.contains("dark"));
        }else{
          delete root.dataset.lmluNativeTheme;
          prefs.removeAttribute("data-system");
        }
        const hero=$("main section.isolate");
        if(hero){
          hero.classList.add("lm-welcome");
          const h=hero.querySelector("h1");
          if(h&&/Asspp Web/i.test(h.textContent))h.textContent=/欢迎/.test(h.textContent)?"多区应用中心":"App Center";
        }
      }
    }
    let frame;
    if(app){
      const changes={childList:true,subtree:true};
      if(key==="asspp")changes.attributeFilter=["title"];
      new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()})}).observe(app,changes);
      paint();
    }
  }
})();
