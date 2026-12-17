// Menu "Tải app": nút nhỏ góc trái dưới trên mọi site *.tuandv.id.vn (nginx sub_filter
// gắn vào qua snippets/tdv-chat-inject.conf). Trang https://tuandv.id.vn/download/ dùng
// chính file này để in danh sách đầy đủ. Thêm/bớt app: chỉ sửa mảng APPS bên dưới.
(function () {
  if (window.__tdvAppsMenu) return;
  // Trong app Android của hệ thống (WebView tự gắn tên app vào User-Agent) thì không hiện nút.
  if (/(KinhDichApp|XSMBApp|CoVayApp|LeChuaApp|DaoMauApp|TVVApp|MeetingApp|JobSearchApp|ConnectDoctorApp|TdvChatApp|UniApp|TraSoApp)\//.test(navigator.userAgent)) return;
  window.__tdvAppsMenu = true;

  var APPS = [
    { name: 'Trò chuyện', desc: 'Chat, gọi thoại/video — đổ chuông cả khi tắt app', url: 'https://tuandv.id.vn/download/TdvChat.apk', icon: '💬' },
    { name: 'Tra Số VN', desc: 'Tra cứu số; lọc tin nhắn, cuộc gọi và thông báo lạ', url: 'https://vn-phone.tuandv.id.vn/download/TraSoVN.apk', icon: '📞' },
    { name: 'Kinh Dịch', desc: 'Học tư duy biến đổi, gieo quẻ, giải mộng', url: 'https://tuandv.id.vn/download/KinhDich.apk', icon: '☯️' },
    { name: 'XSMB', desc: 'Kết quả xổ số miền Bắc', url: 'https://tuandv.id.vn/download/XSMB.apk', icon: '🎰' },
    { name: 'Học Cờ Vây', desc: '48 bài học cờ vây tương tác', url: 'https://tuandv.id.vn/download/CoVay.apk', icon: '⚫' },
    { name: 'Lễ Chùa Từ Xa', desc: 'Đặt mâm lễ, phát bài khấn tại đền/chùa', url: 'https://tuandv.id.vn/download/LeChua.apk', icon: '🛕' },
    { name: 'Đạo Mẫu', desc: 'Di sản thờ Mẫu; vấn hầu, dâng lễ, tâm nguyện từ xa', url: 'https://tuandv.id.vn/download/DaoMau.apk', icon: '🪷' },
    { name: 'Triệu Việt Vương', desc: 'Linh Địa Việt: điểm thờ, di sản, dâng lễ từ xa', url: 'https://tuandv.id.vn/download/TVV.apk', icon: '⛩️' },
    { name: 'AI Meeting', desc: 'Ghi âm và tóm tắt cuộc họp', url: 'https://tuandv.id.vn/download/Meeting.apk', icon: '🎙️' },
    { name: 'AI Job Search', desc: 'Dashboard việc làm quét hằng ngày', url: 'https://tuandv.id.vn/download/JobSearch.apk', icon: '💼' },
    { name: 'ConnectDoctor', desc: 'Kết nối bệnh nhân và bác sĩ', url: 'https://tuandv.id.vn/download/ConnectDoctor.apk', icon: '🩺' },
    { name: 'RemoteDesk Viewer', desc: 'Điều khiển máy tính từ điện thoại', url: 'https://remote.tuandv.id.vn/dl/RemoteDesk-Viewer-Android.apk', icon: '🖥️' },
    { name: 'RemoteDesk Agent', desc: 'Cho phép điều khiển chiếc điện thoại này', url: 'https://remote.tuandv.id.vn/dl/RemoteDesk-Android.apk', icon: '📲' },
    { name: 'UniveralMonitor', desc: 'Xem vẹt và người ở nhà: trực tiếp, lịch sử, báo động', url: 'https://tuandv.id.vn/download/UniMonitor.apk', icon: '🦜' },
    { name: 'BirdMonitor', desc: 'Cài lên điện thoại cạnh lồng: camera và loa', url: 'https://birdapi.tuandv.id.vn/api/android/apk', icon: '🐦' },
  ];
  var ALL = 'https://tuandv.id.vn/download/';
  var isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);

  var css =
    '.tdv-am,.tdv-am *{box-sizing:border-box;font:14px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;letter-spacing:normal;text-transform:none}' +
    '.tdv-am-btn{position:fixed;left:14px;z-index:2147483646;height:38px;padding:0 13px;border-radius:999px;border:1px solid #262b35;' +
    'background:#171a21;color:#e8eaed;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);display:flex;align-items:center;gap:6px}' +
    '.tdv-am-btn:hover{border-color:#5eb594}' +
    '.tdv-am-pop{position:fixed;left:14px;z-index:2147483647;width:300px;max-width:calc(100vw - 28px);max-height:70vh;overflow:auto;' +
    'background:#171a21;color:#e8eaed;border:1px solid #262b35;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.45);padding:8px;display:none}' +
    '.tdv-am-pop.open{display:block}' +
    '.tdv-am-h{padding:6px 8px 8px;color:#9aa0a6;font-size:12px}' +
    '.tdv-am-list{display:flex;flex-direction:column;gap:2px}' +
    '.tdv-am a.tdv-am-item{display:flex;gap:10px;align-items:center;padding:9px 8px;border-radius:10px;color:#e8eaed;text-decoration:none}' +
    '.tdv-am a.tdv-am-item:hover{background:#222733}' +
    '.tdv-am-ic{font-size:22px;width:30px;text-align:center;flex:none}' +
    '.tdv-am-t b{display:block;font-weight:600}.tdv-am-t span{display:block;color:#9aa0a6;font-size:12px}' +
    '.tdv-am-dl{margin-left:auto;color:#5eb594;font-size:18px;flex:none}' +
    '.tdv-am-f{display:block;text-align:center;padding:8px;color:#5eb594 !important;text-decoration:none;font-size:13px}' +
    '.tdv-am-note{margin:4px 8px 6px;padding:7px 9px;border-radius:8px;background:#2a2417;color:#e0c48a;font-size:12px}';

  function list() {
    var box = document.createElement('div');
    box.className = 'tdv-am-list';
    APPS.forEach(function (a) {
      var el = document.createElement('a');
      el.className = 'tdv-am-item';
      el.href = a.url;
      el.setAttribute('download', '');
      el.innerHTML = '<span class="tdv-am-ic"></span><span class="tdv-am-t"><b></b><span></span></span><span class="tdv-am-dl">⬇</span>';
      el.querySelector('.tdv-am-ic').textContent = a.icon;
      el.querySelector('b').textContent = a.name;
      el.querySelector('.tdv-am-t span').textContent = a.desc;
      box.appendChild(el);
    });
    return box;
  }

  function note() {
    if (!isIOS) return null;
    var n = document.createElement('div');
    n.className = 'tdv-am-note';
    n.textContent = 'Đây là file APK, chỉ cài được trên điện thoại Android.';
    return n;
  }

  function init() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    // Trang /download/: in danh sách ngay vào trang, không cần nút nổi.
    var host = document.getElementById('tdv-apps');
    if (host) {
      host.classList.add('tdv-am');
      var nn = note();
      if (nn) host.appendChild(nn);
      host.appendChild(list());
      return;
    }

    // Né huy hiệu "hệ sinh thái" (góc trái dưới, chỉ có khi đã đăng nhập).
    var low = /(?:^|; )tdv_identity=/.test(document.cookie) ? 58 : 14;

    var wrap = document.createElement('div');
    wrap.className = 'tdv-am';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tdv-am-btn';
    btn.style.bottom = low + 'px';
    btn.title = 'Tải ứng dụng Android';
    btn.innerHTML = '<span>📱</span><span>Tải app</span>';
    var pop = document.createElement('div');
    pop.className = 'tdv-am-pop';
    pop.style.bottom = low + 46 + 'px';
    var h = document.createElement('div');
    h.className = 'tdv-am-h';
    h.textContent = 'Ứng dụng Android (APK)';
    pop.appendChild(h);
    var nn2 = note();
    if (nn2) pop.appendChild(nn2);
    pop.appendChild(list());
    var all = document.createElement('a');
    all.className = 'tdv-am-f';
    all.href = ALL;
    all.textContent = 'Trang tải app →';
    pop.appendChild(all);

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      pop.classList.toggle('open');
    });
    pop.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { pop.classList.remove('open'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pop.classList.remove('open'); });

    wrap.appendChild(pop);
    wrap.appendChild(btn);
    document.body.appendChild(wrap);
  }

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
