<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Quản trị demo · Member Center</title>
<style>
  :root{--blue:#273aa2;--green:#118b39;--red:#c62828;--bg:#f3f5fa;--text:#202435;--muted:#778095;--line:#e8eaf1;--shadow:0 8px 24px rgba(31,43,90,.08)}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--text);font-family:Arial,Helvetica,sans-serif;font-size:14px}
  button,input,select{font:inherit}
  button{cursor:pointer}
  [hidden]{display:none!important}
  .wrap{max-width:780px;margin:0 auto;padding:0 14px 60px}
  .top{background:#171e36;color:#fff;padding:18px 0}
  .top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:0}
  .top h1{font-size:19px;margin:0}.top small{display:block;color:#c5cbe0;font-size:11px;margin-top:4px}
  .top a,.top button{color:#fff;background:#ffffff1c;border:1px solid #ffffff44;border-radius:20px;padding:7px 12px;font-size:12px;text-decoration:none}
  .top .acts{display:flex;gap:8px;flex-wrap:wrap}
  .tabs{display:flex;gap:7px;flex-wrap:wrap;margin:16px 0}
  .tabs button{border:1px solid #dce0e9;background:#fff;border-radius:20px;padding:8px 13px;font-size:12px;font-weight:700;color:#4a5578}
  .tabs button.active{background:var(--blue);border-color:var(--blue);color:#fff}
  .card{background:#fff;border-radius:14px;box-shadow:var(--shadow);padding:16px;margin-bottom:14px}
  .card h2{font-size:16px;margin:0 0 4px}.card h3{font-size:14px;margin:0 0 10px}
  .sub{color:var(--muted);font-size:12px;line-height:1.5;margin:0 0 12px}
  .metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}
  .metric{background:#fff;border-radius:14px;padding:15px;box-shadow:var(--shadow)}
  .metric span{font-size:11px;color:var(--muted)}.metric strong{display:block;font-size:22px;margin-top:7px}
  label{display:block;font-size:12px;font-weight:700;margin:12px 0 6px}
  input,select{width:100%;border:1px solid #dce0e9;border-radius:10px;padding:11px 12px;background:#fff;outline:none}
  input:focus,select:focus{border-color:#6478dc;box-shadow:0 0 0 3px #6478dc18}
  .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  @media(max-width:520px){.row{grid-template-columns:1fr}}
  .btn{border:0;border-radius:10px;padding:11px 16px;font-weight:700;color:#fff;background:var(--blue)}
  .btn.green{background:var(--green)}.btn.red{background:var(--red)}.btn.gray{background:#e9ecf4;color:#3f4b6b}
  .btn.sm{padding:7px 10px;font-size:12px}
  .btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
  .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
  .chips button{border:1px solid #dce0e9;background:#fff;border-radius:18px;padding:6px 12px;font-size:12px;font-weight:700}
  .chips button.active{background:#273aa2;color:#fff;border-color:#273aa2}
  .list .it{display:flex;align-items:center;gap:11px;padding:11px 0;border-bottom:1px solid var(--line)}
  .list .it:last-child{border-bottom:0}
  .list .info{flex:1;min-width:0}.list .info strong{display:block;font-size:13px;word-break:break-word}
  .list .info small{display:block;color:var(--muted);font-size:11px;margin-top:4px}
  .thumb{width:48px;height:48px;border-radius:9px;object-fit:cover;background:#eef0f6;flex:none;display:flex;align-items:center;justify-content:center;font-size:20px}
  .badge{font-size:10px;border-radius:20px;padding:5px 9px;white-space:nowrap;background:#e9f7ee;color:#168145}
  .badge.off{background:#eef0f6;color:#68718a}
  .plus{color:#168145;font-weight:800}.minus{color:var(--red);font-weight:800}
  .balance{font-size:30px;font-weight:800;color:#e04436;margin:4px 0 2px}
  .prev{width:92px;height:92px;border-radius:12px;object-fit:cover;border:1px solid #dce0e9;margin-top:8px;background:#eef0f6}
  .notice{background:#fff7e8;border:1px solid #ffe1ac;color:#8c5912;border-radius:12px;padding:10px 12px;font-size:12px;line-height:1.5;margin:12px 0}
  .gate{max-width:380px;margin:60px auto}
  .toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:#171e36;color:#fff;padding:11px 16px;border-radius:12px;font-size:13px;z-index:50;max-width:92%;box-shadow:0 8px 24px #0004}
  .toast.err{background:#b42318}
  table{width:100%;border-collapse:collapse;font-size:12px}th,td{text-align:left;padding:8px 6px;border-bottom:1px solid var(--line)}th{color:var(--muted);font-weight:700}
  .pw{position:relative}.pw input{padding-right:48px}
  .pw .eye{position:absolute;right:5px;top:50%;transform:translateY(-50%);border:0;background:none;font-size:19px;line-height:1;padding:8px 9px;cursor:pointer;width:auto}
  .acct{cursor:pointer;border-radius:10px;padding-left:8px;padding-right:8px}.acct:hover{background:#f3f5fb}.acct.sel{background:#eaeeff;outline:2px solid #273aa2}
</style>
</head>
<body>

<!-- CỔNG ĐĂNG NHẬP ADMIN -->
<div id="gate" class="wrap gate" hidden>
  <div class="card">
    <h2>Đăng nhập Admin</h2>
    <p class="sub">Khu vực quản trị demo, tách riêng khỏi trang thành viên.</p>
    <form id="gateForm" autocomplete="off">
      <label for="gUser">Tài khoản</label>
      <input id="gUser" type="text" required autocomplete="username" autocapitalize="none">
      <label for="gPass">Mật khẩu</label>
      <input id="gPass" type="password" required autocomplete="current-password">
      <div class="btns"><button class="btn" type="submit" style="width:100%">ĐĂNG NHẬP</button></div>
      <p id="gateMsg" class="sub" style="color:#b45309;margin:12px 0 0;min-height:16px"></p>
    </form>
    <div class="notice" id="gateHint" hidden>Tài khoản mặc định: <strong>admin</strong> · Mật khẩu: <strong>admin123</strong><br>Hãy đổi mật khẩu trong tab Tổng quan sau khi vào.</div>
    <div class="notice">Tài khoản Admin chỉ lưu trên trình duyệt này để chặn người dùng bấm nhầm. Đây không phải bảo mật thật.</div>
  </div>
</div>

<!-- BẢNG ĐIỀU KHIỂN -->
<div id="app" hidden>
  <header class="top"><div class="wrap">
    <div><h1>ADMIN · QUẢN TRỊ DEMO</h1><small>Điều khiển dữ liệu của trang thành viên (index.html)</small></div>
    <div class="acts"><a href="index.html" target="_blank" rel="noopener">Mở trang thành viên ↗</a><button type="button" data-act="logout">Đăng xuất</button></div>
  </div></header>
  <div class="wrap">
    <div class="tabs" id="tabs">
      <button data-act="tab" data-tab="overview" class="active">Tổng quan</button>
      <button data-act="tab" data-tab="coin">+ / − Xèng</button>
      <button data-act="tab" data-tab="products">Sản phẩm</button>
      <button data-act="tab" data-tab="orders">Đơn hàng</button>
      <button data-act="tab" data-tab="vip">Cấp VIP</button>
      <button data-act="tab" data-tab="requests">Yêu cầu</button>
    </div>

    <!-- TỔNG QUAN -->
    <section id="t-overview">
      <div class="metrics" id="metrics"></div>
      <div class="card"><h3>Theo từng cấp VIP</h3><div style="overflow-x:auto"><table><thead><tr><th>Cấp</th><th>Sản phẩm</th><th>Đơn hàng</th><th>Đã gửi</th></tr></thead><tbody id="vipTable"></tbody></table></div></div>
      <div class="card"><h3>Dữ liệu</h3><p class="sub">Đưa toàn bộ dữ liệu demo về trạng thái ban đầu (số dư 0, VIP 1 có 15 đơn, không có sản phẩm và ảnh).</p><button class="btn red sm" data-act="reset-all">Đặt lại toàn bộ dữ liệu demo</button></div>
      <div class="card"><h3>Đổi mật khẩu Admin</h3>
        <label for="cpOld">Mật khẩu hiện tại</label><input id="cpOld" type="password" autocomplete="current-password">
        <div class="row"><div><label for="cpNew">Mật khẩu mới (≥ 6 ký tự)</label><input id="cpNew" type="password" autocomplete="new-password"></div><div><label for="cpNew2">Nhập lại mật khẩu mới</label><input id="cpNew2" type="password" autocomplete="new-password"></div></div>
        <div class="btns"><button class="btn sm" data-act="pw-change">ĐỔI MẬT KHẨU</button></div>
      </div>
    </section>

    <!-- XÈNG -->
    <section id="t-coin" hidden>
      <div class="card">
        <h2>Chọn tài khoản thành viên</h2>
        <p class="sub">Bấm vào một tài khoản (ví dụ Nguyen Van B) để xem số xèng và cộng / trừ xèng cho tài khoản đó.</p>
        <input id="acctSearch" placeholder="Tìm theo tên hoặc email">
        <div class="list" id="acctList" style="margin-top:8px"></div>
      </div>
      <div class="card" id="coinHint"><p class="sub" style="margin:0">Chưa chọn tài khoản nào. Hãy bấm vào một tài khoản ở trên để cộng / trừ xèng.</p></div>
      <div id="coinPanel" hidden>
        <div class="card">
          <h2 id="coinWho"></h2>
          <div class="balance" id="coinBalance">0 xèng</div>
          <label for="cAmt">Số xèng</label>
          <input id="cAmt" inputmode="numeric" placeholder="Ví dụ: 100.000">
          <label for="cNote">Ghi chú (không bắt buộc)</label>
          <input id="cNote" maxlength="80" placeholder="Lý do điều chỉnh">
          <div class="btns"><button class="btn green" data-act="coin-add">+ CỘNG XÈNG</button><button class="btn red" data-act="coin-sub">− TRỪ XÈNG</button></div>
          <p class="sub" style="margin-top:10px">Không cho trừ quá số dư hiện có của tài khoản này.</p>
        </div>
        <div class="card"><h3>Lịch sử điều chỉnh của tài khoản này</h3><div class="list" id="coinLog"></div></div>
      </div>
    </section>

    <!-- SẢN PHẨM -->
    <section id="t-products" hidden>
      <div class="card">
        <h2 id="pTitle">Thêm sản phẩm</h2>
        <div class="chips" id="pChips"></div>
        <div class="row">
          <div><label for="pName">Tên sản phẩm</label><input id="pName" maxlength="80"></div>
          <div><label for="pPrice">Giá (xèng)</label><input id="pPrice" inputmode="numeric" placeholder="0"></div>
        </div>
        <label for="pFile">Hình ảnh</label>
        <input id="pFile" type="file" accept="image/*">
        <div id="pPrevBox" hidden><img id="pPrev" class="prev" alt=""><div class="btns" style="margin-top:6px"><button class="btn gray sm" data-act="p-img-clear">Xóa ảnh</button></div></div>
        <div class="btns"><button class="btn" data-act="p-save" id="pSaveBtn">THÊM SẢN PHẨM</button><button class="btn gray" data-act="p-cancel" id="pCancelBtn" hidden>Hủy sửa</button></div>
      </div>
      <div class="card"><h3 id="pListTitle">Danh sách sản phẩm</h3><div class="list" id="pList"></div></div>
    </section>

    <!-- ĐƠN HÀNG -->
    <section id="t-orders" hidden>
      <div class="card">
        <h2 id="oTitle">Thêm đơn hàng</h2>
        <div class="chips" id="oChips"></div>
        <label for="oName">Tên đơn hàng</label><input id="oName" maxlength="80" placeholder="Để trống để tự đặt tên theo số thứ tự">
        <label for="oProduct">Sản phẩm của đơn (không bắt buộc)</label><select id="oProduct"></select>
        <label for="oFile">Hình ảnh đơn hàng</label>
        <input id="oFile" type="file" accept="image/*">
        <div id="oPrevBox" hidden><img id="oPrev" class="prev" alt=""><div class="btns" style="margin-top:6px"><button class="btn gray sm" data-act="o-img-clear">Xóa ảnh</button></div></div>
        <div class="btns"><button class="btn" data-act="o-save" id="oSaveBtn">THÊM ĐƠN HÀNG</button><button class="btn gray" data-act="o-cancel" id="oCancelBtn" hidden>Hủy sửa</button></div>
      </div>
      <div class="card">
        <h3 id="oListTitle">Danh sách đơn hàng</h3>
        <div class="btns" style="margin:0 0 8px"><button class="btn gray sm" data-act="o-reset">Đặt lại trạng thái "Chưa gửi" của cấp này</button></div>
        <div class="list" id="oList"></div>
      </div>
    </section>

    <!-- CẤP VIP -->
    <section id="t-vip" hidden>
      <div class="card"><h2>Giá và thưởng hiển thị</h2><p class="sub">Chữ hiển thị trên thẻ VIP ở trang thành viên.</p>
        <div id="vipForm"></div>
        <div class="btns"><button class="btn" data-act="vip-save">LƯU</button></div>
      </div>
    </section>

    <!-- YÊU CẦU -->
    <section id="t-requests" hidden>
      <div class="card"><h2>Yêu cầu demo từ trang thành viên</h2><div class="list" id="reqList" style="margin-top:8px"></div>
        <div class="btns"><button class="btn red sm" data-act="req-clear">Xóa tất cả yêu cầu</button></div></div>
    </section>
  </div>
</div>
<div id="toast" class="toast" hidden></div>
<script>
  // ===== KHO DỮ LIỆU DÙNG CHUNG (index.html và admin.html cùng đọc/ghi khóa này) =====
  const STORE_KEY='vipDemoStoreV1';
  const pad=n=>String(n).padStart(2,'0');
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=n=>Number(n).toLocaleString('vi-VN');
  const money=n=>fmt(n)+' xèng';
  function defaultStore(){
    const vip={
      1:{price:'500.000',rate:'1% (mẫu)'},2:{price:'7.500.000',rate:'2% (mẫu)'},3:{price:'12.500.000',rate:'7% (mẫu)'},
      4:{price:'Đang cập nhật',rate:'Đang cập nhật'},5:{price:'Đang cập nhật',rate:'Đang cập nhật'},6:{price:'Đang cập nhật',rate:'8% (mẫu)'}
    };
    const counts={1:15,2:20,3:25,4:0,5:0,6:49};
    const orders=[];let id=1;
    for(let v=1;v<=6;v++)for(let i=1;i<=counts[v];i++)orders.push({id:id++,vip:v,name:'Đơn hàng VIP '+v+' - #'+pad(i),productId:null,image:'',sent:false});
    return {v:1,balance:0,log:[],wallets:{},vip,products:[],orders,requests:[],nextId:id,reqSeq:0};
  }
  // Ví xèng riêng cho từng tài khoản: S.wallets[email] = {balance, log}
  function getWallet(s,email,create){
    if(create){s.wallets=s.wallets||{};return s.wallets[email]||(s.wallets[email]={balance:0,log:[]});}
    return (s.wallets&&s.wallets[email])||{balance:0,log:[]};
  }
  function loadStore(){
    try{const s=JSON.parse(localStorage.getItem(STORE_KEY)||'null');if(s&&s.v===1)return s;}catch(e){}
    return defaultStore();
  }
  function saveStore(s){try{localStorage.setItem(STORE_KEY,JSON.stringify(s));return true;}catch(e){return false;}}
  function simpleHash(str){
    let h1=0xdeadbeef,h2=0x41c6ce57;
    for(let i=0;i<str.length;i++){const ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}
    h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
    h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
    return (4294967296*(2097151&h2)+(h1>>>0)).toString(16);
  }

  const $=id=>document.getElementById(id);
  const ADMIN_KEY='vipDemoAdminV2',ADMIN_SESSION='vipDemoAdminSession2';
  const DEF_USER='admin',DEF_PASS='admin123',DEF_SALT='adm';
  let S=loadStore();
  let tab='overview',pVip=1,oVip=1,editP=null,editO=null,pImg,oImg; // pImg/oImg: undefined = giữ nguyên, '' = xóa, chuỗi = ảnh mới

  // ===== ĐĂNG NHẬP ADMIN (tài khoản mặc định: admin / admin123) =====
  function adminRec(){
    let r=null;
    try{r=JSON.parse(localStorage.getItem(ADMIN_KEY)||'null');}catch(e){}
    if(!r||!r.user||!r.hash){
      r={user:DEF_USER,salt:DEF_SALT,hash:simpleHash(DEF_SALT+'|'+DEF_PASS)};
      try{localStorage.setItem(ADMIN_KEY,JSON.stringify(r));}catch(e){}
    }
    return r;
  }
  function initGate(){
    $('gate').hidden=false;$('app').hidden=true;
    const r=adminRec();
    $('gateHint').hidden=!(r.user===DEF_USER&&r.hash===simpleHash(DEF_SALT+'|'+DEF_PASS));
  }
  $('gateForm').addEventListener('submit',e=>{
    e.preventDefault();
    const u=$('gUser').value.trim().toLowerCase(),p=$('gPass').value,rec=adminRec(),msg=$('gateMsg');
    if(u!==String(rec.user).toLowerCase()||simpleHash(rec.salt+'|'+p)!==rec.hash){msg.textContent='Tài khoản hoặc mật khẩu Admin không đúng.';return;}
    sessionStorage.setItem(ADMIN_SESSION,'1');$('gateForm').reset();msg.textContent='';enterAdmin();
  });
  function enterAdmin(){$('gate').hidden=true;$('app').hidden=false;S=loadStore();renderAll();}
  function changePw(){
    const rec=adminRec(),o=$('cpOld').value,n1=$('cpNew').value,n2=$('cpNew2').value;
    if(simpleHash(rec.salt+'|'+o)!==rec.hash){toast('Mật khẩu hiện tại không đúng.',true);return;}
    if(n1.length<6){toast('Mật khẩu mới cần ít nhất 6 ký tự.',true);return;}
    if(n1!==n2){toast('Hai mật khẩu mới chưa khớp.',true);return;}
    const salt=Math.random().toString(36).slice(2);
    try{localStorage.setItem(ADMIN_KEY,JSON.stringify({user:rec.user,salt,hash:simpleHash(salt+'|'+n1)}));}catch(err){toast('Không lưu được mật khẩu mới.',true);return;}
    ['cpOld','cpNew','cpNew2'].forEach(id=>$(id).value='');
    toast('Đã đổi mật khẩu Admin.');
  }

  // ===== TIỆN ÍCH =====
  let toastTimer;
  function toast(text,err){const t=$('toast');t.textContent=text;t.className='toast'+(err?' err':'');t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3200);}
  function commit(){
    if(!saveStore(S)){S=loadStore();toast('Không lưu được: bộ nhớ trình duyệt đã đầy. Hãy dùng ảnh nhỏ hơn hoặc xóa bớt ảnh cũ.',true);renderAll();return false;}
    renderAll();return true;
  }
  const num=v=>parseInt(String(v||'').replace(/\D/g,''),10)||0;
  function bindMoney(el){el.addEventListener('input',()=>{const d=el.value.replace(/\D/g,'');el.value=d?Number(d).toLocaleString('vi-VN'):'';});}
  ['cAmt','pPrice'].forEach(id=>bindMoney($(id)));
  function readImage(file){
    return new Promise((res,rej)=>{
      if(!file||!file.type.startsWith('image/'))return rej(new Error('Vui lòng chọn một file ảnh.'));
      const fr=new FileReader();
      fr.onload=()=>{const img=new Image();
        img.onload=()=>{const max=480,sc=Math.min(1,max/Math.max(img.width,img.height));
          const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*sc));c.height=Math.max(1,Math.round(img.height*sc));
          const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
          res(c.toDataURL('image/jpeg',0.72));};
        img.onerror=()=>rej(new Error('Không đọc được ảnh này.'));img.src=fr.result;};
      fr.onerror=()=>rej(new Error('Không đọc được file.'));fr.readAsDataURL(file);
    });
  }
  const chips=(cur,act)=>[1,2,3,4,5,6].map(n=>`<button data-act="${act}" data-vip="${n}" class="${n===cur?'active':''}">VIP ${n}</button>`).join('');
  const thumb=src=>src?`<img class="thumb" src="${src}" alt="">`:`<div class="thumb">📦</div>`;

  // ===== RENDER =====
  function renderAll(){renderMetrics();renderCoin();renderProducts();renderOrders();renderVipForm();renderRequests();}
  function renderMetrics(){
    const sent=S.orders.filter(o=>o.sent).length;
    $('metrics').innerHTML=[['Thành viên',listAccounts().length],['Tổng xèng',money(Object.values(S.wallets||{}).reduce((s,w)=>s+w.balance,0))],['Sản phẩm',S.products.length],['Đơn hàng',`${sent}/${S.orders.length} đã gửi`],['Yêu cầu demo',S.requests.length]].map(m=>`<div class="metric"><span>${m[0]}</span><strong>${esc(m[1])}</strong></div>`).join('');
    $('vipTable').innerHTML=[1,2,3,4,5,6].map(n=>{const o=S.orders.filter(x=>x.vip===n);return `<tr><td><strong>VIP ${n}</strong></td><td>${S.products.filter(p=>p.vip===n).length}</td><td>${o.length}</td><td>${o.filter(x=>x.sent).length}</td></tr>`;}).join('');
  }
  const ACCOUNTS_KEY='vipDemoAccountsV2',OLD_ACCOUNT_KEY='vipDemoAccountV1';
  let acct='',acctQ='';
  function listAccounts(){
    let acc={};
    try{acc=JSON.parse(localStorage.getItem(ACCOUNTS_KEY)||'{}')||{};}catch(e){acc={};}
    try{const o=JSON.parse(localStorage.getItem(OLD_ACCOUNT_KEY)||'null');if(o&&o.email&&!acc[o.email])acc[o.email]={name:o.name};}catch(e){}
    if(!acc['vip1@gmail.com'])acc['vip1@gmail.com']={name:'Thành viên VIP 1'};
    return Object.keys(acc).map(e=>({email:e,name:acc[e].name||e}));
  }
  function renderCoin(){
    const all=listAccounts(),q=acctQ.trim().toLowerCase();
    if(acct&&!all.some(a=>a.email===acct))acct='';
    const list=all.filter(a=>!q||a.name.toLowerCase().includes(q)||a.email.includes(q));
    $('acctList').innerHTML=list.length?list.map(a=>`<div class="it acct${a.email===acct?' sel':''}" data-act="acct-pick" data-email="${esc(a.email)}"><div class="thumb">👤</div><div class="info"><strong>${esc(a.name)}</strong><small>${esc(a.email)}</small></div><strong style="font-size:13px">${money(getWallet(S,a.email,false).balance)}</strong></div>`).join(''):'<p class="sub">Không có tài khoản nào khớp. Thành viên cần đăng ký ở trang thành viên trước.</p>';
    const sel=all.find(a=>a.email===acct);
    $('coinPanel').hidden=!sel;$('coinHint').hidden=!!sel;
    if(!sel)return;
    const w=getWallet(S,acct,false);
    $('coinWho').textContent=sel.name+' · '+sel.email;
    $('coinBalance').textContent=money(w.balance);
    $('coinLog').innerHTML=w.log.length?w.log.map(l=>`<div class="it"><div class="info"><strong class="${l.sign>0?'plus':'minus'}">${l.sign>0?'+':'−'} ${money(l.amt)}</strong><small>${esc(l.t)}${l.note?' · '+esc(l.note):''}</small></div><div style="font-size:12px;color:var(--muted)">Còn ${money(l.after)}</div></div>`).join(''):'<p class="sub">Chưa có điều chỉnh nào cho tài khoản này.</p>';
  }
  $('acctSearch').addEventListener('input',e=>{acctQ=e.target.value;renderCoin();});
  function renderProducts(){
    $('pChips').innerHTML=chips(pVip,'p-vip');
    const list=S.products.filter(p=>p.vip===pVip);
    $('pListTitle').textContent=`Sản phẩm VIP ${pVip} (${list.length})`;
    $('pList').innerHTML=list.length?list.map(p=>`<div class="it">${thumb(p.image)}<div class="info"><strong>${esc(p.name)}</strong><small>${money(p.price)}</small></div><button class="btn gray sm" data-act="p-edit" data-id="${p.id}">Sửa</button><button class="btn red sm" data-act="p-del" data-id="${p.id}">Xóa</button></div>`).join(''):'<p class="sub">Chưa có sản phẩm nào cho cấp này.</p>';
  }
  function renderOrders(){
    $('oChips').innerHTML=chips(oVip,'o-vip');
    const keep=$('oProduct').value;
    const prods=S.products.filter(p=>p.vip===oVip);
    $('oProduct').innerHTML='<option value="">— Không gắn sản phẩm —</option>'+prods.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
    if([...$('oProduct').options].some(o=>o.value===keep))$('oProduct').value=keep;
    const list=S.orders.filter(o=>o.vip===oVip);
    $('oListTitle').textContent=`Đơn hàng VIP ${oVip} (${list.length})`;
    $('oList').innerHTML=list.length?list.map(o=>{
      const p=S.products.find(x=>x.id===o.productId);
      return `<div class="it">${thumb(o.image||(p&&p.image)||'')}<div class="info"><strong>${esc(o.name)}</strong><small>${p?'Sản phẩm: '+esc(p.name):'Không gắn sản phẩm'}</small></div><span class="badge ${o.sent?'':'off'}">${o.sent?'Đã gửi':'Chưa gửi'}</span><button class="btn gray sm" data-act="o-edit" data-id="${o.id}">Sửa</button><button class="btn red sm" data-act="o-del" data-id="${o.id}">Xóa</button></div>`;
    }).join(''):'<p class="sub">Chưa có đơn hàng nào cho cấp này.</p>';
  }
  function renderVipForm(){
    if($('vipForm').contains(document.activeElement))return;
    $('vipForm').innerHTML=[1,2,3,4,5,6].map(n=>`<div class="row"><div><label>VIP ${n} · Mức hiển thị</label><input data-vp="${n}" value="${esc(S.vip[n].price)}" maxlength="40"></div><div><label>VIP ${n} · Thưởng hiển thị</label><input data-vr="${n}" value="${esc(S.vip[n].rate)}" maxlength="40"></div></div>`).join('');
  }
  function renderRequests(){
    $('reqList').innerHTML=S.requests.length?S.requests.map(r=>`<div class="it"><div class="info"><strong>${esc(r.id)}</strong><small>${r.email?esc(r.email)+' · ':''}${esc(r.time)} · ${esc(r.status)}</small></div><strong style="font-size:12px">${money(r.amount)}</strong></div>`).join(''):'<p class="sub">Chưa có yêu cầu nào.</p>';
  }
  function showTab(t){
    tab=t;
    document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===t));
    ['overview','coin','products','orders','vip','requests'].forEach(n=>$('t-'+n).hidden=n!==t);
  }

  // ===== FORM SẢN PHẨM =====
  function resetProdForm(){editP=null;pImg=undefined;$('pName').value='';$('pPrice').value='';$('pFile').value='';$('pPrevBox').hidden=true;$('pTitle').textContent='Thêm sản phẩm';$('pSaveBtn').textContent='THÊM SẢN PHẨM';$('pCancelBtn').hidden=true;}
  function setPrev(boxId,imgId,src){$(boxId).hidden=!src;if(src)$(imgId).src=src;}
  function resetOrdForm(){editO=null;oImg=undefined;$('oName').value='';$('oProduct').value='';$('oFile').value='';$('oPrevBox').hidden=true;$('oTitle').textContent='Thêm đơn hàng';$('oSaveBtn').textContent='THÊM ĐƠN HÀNG';$('oCancelBtn').hidden=true;}
  $('pFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{pImg=await readImage(f);setPrev('pPrevBox','pPrev',pImg);}catch(err){toast(err.message,true);e.target.value='';}});
  $('oFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{oImg=await readImage(f);setPrev('oPrevBox','oPrev',oImg);}catch(err){toast(err.message,true);e.target.value='';}});

  // ===== HÀNH ĐỘNG =====
  function coin(sign){
    if(!acct){toast('Hãy chọn một tài khoản trước.',true);return;}
    const amt=num($('cAmt').value);
    if(!amt||amt<=0){toast('Hãy nhập số xèng hợp lệ.',true);return;}
    S=loadStore();
    const w=getWallet(S,acct,true);
    if(sign<0&&amt>w.balance){toast(`Không thể trừ ${money(amt)}: tài khoản này chỉ còn ${money(w.balance)}.`,true);renderAll();return;}
    const after=w.balance+sign*amt;
    if(!Number.isSafeInteger(after)){toast('Số xèng quá lớn.',true);return;}
    w.balance=after;
    w.log.unshift({t:new Date().toLocaleString('vi-VN'),sign,amt,note:$('cNote').value.trim(),after});
    w.log=w.log.slice(0,100);
    if(commit()){$('cAmt').value='';$('cNote').value='';toast((sign>0?'Đã cộng ':'Đã trừ ')+money(amt)+' cho '+acct+'.');}
  }
  function saveProduct(){
    const name=$('pName').value.trim();
    if(!name){toast('Hãy nhập tên sản phẩm.',true);return;}
    S=loadStore();
    if(editP){
      const p=S.products.find(x=>x.id===editP);
      if(!p){toast('Sản phẩm không còn tồn tại.',true);resetProdForm();renderAll();return;}
      p.name=name;p.price=num($('pPrice').value);if(pImg!==undefined)p.image=pImg;
    }else{
      S.products.push({id:S.nextId++,vip:pVip,name,price:num($('pPrice').value),image:pImg||''});
    }
    if(commit()){resetProdForm();toast('Đã lưu sản phẩm.');}
  }
  function saveOrder(){
    S=loadStore();
    if(editO){
      const o=S.orders.find(x=>x.id===editO);
      if(!o){toast('Đơn hàng không còn tồn tại.',true);resetOrdForm();renderAll();return;}
      o.name=$('oName').value.trim()||o.name;o.productId=num($('oProduct').value)||null;if(oImg!==undefined)o.image=oImg;
    }else{
      const count=S.orders.filter(o=>o.vip===oVip).length;
      S.orders.push({id:S.nextId++,vip:oVip,name:$('oName').value.trim()||`Đơn hàng VIP ${oVip} - #${pad(count+1)}`,productId:num($('oProduct').value)||null,image:oImg||'',sent:false});
    }
    if(commit()){resetOrdForm();toast('Đã lưu đơn hàng.');}
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-act]');if(!b)return;
    const a=b.dataset.act,id=Number(b.dataset.id);
    switch(a){
      case 'acct-pick':acct=b.dataset.email;renderCoin();break;
      case 'tab':showTab(b.dataset.tab);break;
      case 'pw-change':changePw();break;
      case 'logout':sessionStorage.removeItem(ADMIN_SESSION);initGate();break;
      case 'coin-add':coin(1);break;
      case 'coin-sub':coin(-1);break;
      case 'p-vip':pVip=Number(b.dataset.vip);resetProdForm();renderProducts();break;
      case 'p-save':saveProduct();break;
      case 'p-cancel':resetProdForm();break;
      case 'p-img-clear':pImg='';$('pFile').value='';$('pPrevBox').hidden=true;break;
      case 'p-edit':{S=loadStore();const p=S.products.find(x=>x.id===id);if(!p)break;editP=id;pImg=undefined;$('pName').value=p.name;$('pPrice').value=p.price?fmt(p.price):'';$('pFile').value='';setPrev('pPrevBox','pPrev',p.image);$('pTitle').textContent='Sửa sản phẩm';$('pSaveBtn').textContent='LƯU THAY ĐỔI';$('pCancelBtn').hidden=false;window.scrollTo({top:0,behavior:'smooth'});break;}
      case 'p-del':{if(!confirm('Xóa sản phẩm này? Các đơn hàng đang gắn sản phẩm sẽ chuyển sang "không gắn sản phẩm".'))break;S=loadStore();S.products=S.products.filter(x=>x.id!==id);S.orders.forEach(o=>{if(o.productId===id)o.productId=null;});if(editP===id)resetProdForm();commit();break;}
      case 'o-vip':oVip=Number(b.dataset.vip);resetOrdForm();renderOrders();break;
      case 'o-save':saveOrder();break;
      case 'o-cancel':resetOrdForm();break;
      case 'o-img-clear':oImg='';$('oFile').value='';$('oPrevBox').hidden=true;break;
      case 'o-edit':{S=loadStore();const o=S.orders.find(x=>x.id===id);if(!o)break;editO=id;oImg=undefined;$('oName').value=o.name;renderOrders();$('oProduct').value=o.productId?String(o.productId):'';$('oFile').value='';setPrev('oPrevBox','oPrev',o.image);$('oTitle').textContent='Sửa đơn hàng';$('oSaveBtn').textContent='LƯU THAY ĐỔI';$('oCancelBtn').hidden=false;window.scrollTo({top:0,behavior:'smooth'});break;}
      case 'o-del':{if(!confirm('Xóa đơn hàng này?'))break;S=loadStore();S.orders=S.orders.filter(x=>x.id!==id);if(editO===id)resetOrdForm();commit();break;}
      case 'o-reset':{S=loadStore();S.orders.forEach(o=>{if(o.vip===oVip)o.sent=false;});commit();toast(`Đã đặt lại trạng thái các đơn VIP ${oVip}.`);break;}
      case 'vip-save':{S=loadStore();document.querySelectorAll('[data-vp]').forEach(i=>{S.vip[i.dataset.vp].price=i.value.trim();});document.querySelectorAll('[data-vr]').forEach(i=>{S.vip[i.dataset.vr].rate=i.value.trim();});if(commit())toast('Đã lưu cấp VIP.');break;}
      case 'req-clear':{if(!confirm('Xóa tất cả yêu cầu demo?'))break;S=loadStore();S.requests=[];commit();break;}
      case 'reset-all':{if(!confirm('Đặt lại TOÀN BỘ dữ liệu demo (số dư, sản phẩm, đơn hàng, ảnh, yêu cầu)? Không thể hoàn tác.'))break;S=defaultStore();resetProdForm();resetOrdForm();commit();toast('Đã đặt lại dữ liệu demo.');break;}
    }
  });

  // Đồng bộ khi trang thành viên (hoặc tab admin khác) ghi dữ liệu
  window.addEventListener('storage',e=>{if((e.key===STORE_KEY||e.key===ACCOUNTS_KEY)&&!$('app').hidden){S=loadStore();renderAll();}});

  if(!localStorage.getItem(STORE_KEY))saveStore(S);
  if(sessionStorage.getItem(ADMIN_SESSION)==='1'&&adminRec())enterAdmin();else initGate();
  // Nút con mắt: hiện/ẩn mật khẩu
  function addEyes(){
    document.querySelectorAll('input[type=password]').forEach(i=>{
      if(i.parentNode.classList.contains('pw'))return;
      const w=document.createElement('div');w.className='pw';
      i.parentNode.insertBefore(w,i);w.appendChild(i);
      const b=document.createElement('button');b.type='button';b.className='eye';b.textContent='👁️';b.setAttribute('aria-label','Hiện mật khẩu');
      b.addEventListener('click',()=>{const show=i.type==='password';i.type=show?'text':'password';b.textContent=show?'🙈':'👁️';b.setAttribute('aria-label',show?'Ẩn mật khẩu':'Hiện mật khẩu');});
      w.appendChild(b);
      if(i.form)i.form.addEventListener('reset',()=>setTimeout(()=>{i.type='password';b.textContent='👁️';}));
    });
  }
  addEyes();
</script>
</body>
</html>
