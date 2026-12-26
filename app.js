(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],D=864e5,f2=n=>String(n).padStart(2,'0');
const homNay=()=>{const n=new Date();return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())};let TD=homNay();
const wd=t=>new Date(t).getUTCDay()!=0,dm=t=>{const d=new Date(t);return f2(d.getUTCDate())+'/'+f2(d.getUTCMonth()+1)};
const full=t=>t?dm(t)+'/'+new Date(t).getUTCFullYear():'',iso=t=>t?new Date(t).toISOString().slice(0,10):'';
const IC='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
const CHEV='<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const CHEV_R='<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
const THU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 19 17H9l-4.5 3.5V5.5A1.5 1.5 0 0 1 5 4Z"/><path d="M9 9.5h6M9 13h4"/></svg>';
const RMO=matchMedia('(prefers-reduced-motion:reduce)').matches;
let act='kc';
$('#chuPnH').media='all';setTimeout(()=>$('#chao').remove(),2600);

/* ==================== GỌI MÁY CHỦ ==================== */
const MAY='https://script.google.com/macros/s/AKfycbzbx70WauHIAoROY0h1RehSmZVyEQwQbs9z8YPnbK3T2cSsHS-tEA2kMSEWdA0Dml2eyQ/exec',KK='pnh-khoa',layKhoa=()=>{try{return localStorage.getItem(KK)||''}catch{return ''}};
/* vai: chu (thấy hết), phu (cộng sự), khach (công trình giả, không lưu) */
const VK='pnh-vai',HHK='pnh-han',doc_=k=>{try{return localStorage.getItem(k)||''}catch{return ''}};
let VAI=doc_(VK)||'chu',henThoat=0,HAN=+doc_(HHK)||0;
const laChu=()=>VAI=='chu',laPhu=()=>VAI=='phu',laKhach=()=>VAI=='khach',KHONG_LUU='Bản xem thử, không lưu';
function thoat(t){
  try{[KK,VK,HHK,'pnh-nhap-1','pnh-muc-2'].forEach(k=>localStorage.removeItem(k));t&&sessionStorage.setItem('pnh-bao',t)}catch{}
  location.reload();
}
const HET=''; // khách hết 3 tiếng: về màn đăng nhập, không báo gì (user chọn)
function datVai(v,han){
  VAI=v||'chu';HAN=han||0;document.body.dataset.vai=VAI;
  try{localStorage.setItem(VK,VAI);localStorage.setItem(HHK,HAN)}catch{}
  clearTimeout(henThoat);if(HAN)henThoat=setTimeout(()=>thoat(HET),Math.max(0,HAN-Date.now()));
}
datVai(VAI,HAN);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&HAN&&Date.now()>=HAN)thoat(HET)});
async function goi(than,cho){
  let r;
  try{r=await fetch(MAY,{method:'POST',body:JSON.stringify(than),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(cho)});r=await r.text()}
  catch{throw new Error('mất kết nối')}
  try{r=JSON.parse(r)}catch{throw new Error('Google đang bận, thử lại sau ít phút')}
  if(r.ok)return r.v;
  if(r.ma=='khoa')thoat(laKhach()?HET:'Cần đăng nhập lại.');
  throw new Error(r.loi||'Google báo lỗi');
}
const S=(ham,...a)=>{
  const khoa=layKhoa();
  if(!khoa){moGhep('');return Promise.reject(new Error('chưa đăng nhập'))}
  if(laKhach()&&['ghiTienDo','moPhieu','guiFile','guiAnh','chotPhieu'].includes(ham)){const b=a[4]||'';return Promise.resolve(/^gui/.test(ham)?Math.floor(b.length*3/4)-(b.endsWith('==')?2:b.endsWith('=')?1:0):true)}
  return goi({ham,khoa,a},ham=='guiFile'?6e5:ham=='guiAnh'||ham=='xemFile'?18e4:9e4);
};

/* ==================== NỐI ĐIỆN THOẠI ==================== */
function moGhep(t){
  const g=$('#ghepWrap');
  $('#tdl').hidden=true;$('#tdl').textContent='';
  if(g.hidden){
    g.hidden=false;$('main').hidden=$('.nav').hidden=true;
    $('#appRoot').classList.add('is-pairing');
    $('#ghb').textContent=t;scrollTo(0,0);
  }
}
$$('form').forEach(f=>f.addEventListener('submit',e=>e.preventDefault()));
$('#ghep').addEventListener('submit',async()=>{
  const m=$('#ghm').value.replace(/\D/g,''),b=$('#ghb'),n=$('#ghn');
  if(n.disabled)return;
  if(m.length<6)return b.textContent='Mã có từ 6 số.';
  n.disabled=true;b.textContent='Đang vào';
  try{
    const r=await goi({ham:'vao',ma:m},9e4);
    localStorage.setItem(KK,r.khoa);datVai(r.vai,r.han);localStorage.removeItem('pnh-muc-2');
    return location.reload();
  }catch(e){b.textContent='Chưa vào được: '+e.message+'.'}
  n.disabled=false;
});
$('#thoat').onclick=()=>thoat('');

/* ==================== TÊN RIÊNG & FORM TẠO MỚI ==================== */
const RIENG={};
function tenRieng(r){
  themNT(r.nhaThau||[]);RIENG.congSu=r.congSu;RIENG.chia=r.chia;
  if(r.congSu){
    LICH.VIEC.forEach(v=>{if(v.w=='Cộng sự')v.w=r.congSu});
    $$('#gtm').forEach(e=>e.textContent=e.textContent.replaceAll('cộng sự',r.congSu));
    CT&&veHet();
  }
}
const tenLoai=h=>h=='PDF'?'PDF hiện trạng':h; // chỉ đổi chữ hiện, dữ liệu vẫn ghi 'PDF'
const nhan=(n,m,v)=>{const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type=m?'checkbox':'radio';i.name=n;i.value=v;s.textContent=n=='hs'?tenLoai(v):v;l.append(i,s);return l};
$$('.ch[data-n]').forEach(c=>{const v=c.textContent.trim().split('|');c.textContent='';v.forEach(x=>c.append(nhan(c.dataset.n,'m' in c.dataset,x)))});
const vals=n=>$$(`input[name=${n}]:checked`).map(i=>i.value),val=n=>vals(n)[0]||'',iv=s=>$(s).value.trim();
const nod=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[\\/:*?"<>|]/g,'').trim();
const camel=s=>nod(s).split(/\s+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join('');
const DT={nn:TD,kc:null,bg:null};let boNgay='';
const loaiCT=()=>val('loai')=='Khác'?iv('#lk').replace(/\s+/g,' '):val('loai');

const DON={thietke:'Thiết kế',thicong:'Thi công nội thất'};let don='';
function datDon(v){
  don=v;if(v=='thietke'&&DT.kc){DT.kc=null;act='bg'}
  $('#cd').hidden=!!v;$('#f').hidden=!v;$('#crg').hidden=true;$('#dhd').hidden=!v||khoa;
  $('#s0Sub').textContent=v?'Đơn '+DON[v].toLowerCase():'Chọn loại đơn trước, phiếu và thư mục sẽ theo đó.';
  if(v)upd();
}
$$('[data-don]').forEach(b=>b.onclick=()=>{datDon(b.dataset.don);scrollTo(0,0)});
$('#dhd').onclick=()=>{datDon('');scrollTo(0,0)};

function hopLe(){
  const x=[];
  if(DT.kc&&DT.kc<DT.nn){DT.kc=null;x.push('ngày khởi công')}
  if(DT.bg&&DT.bg<=(DT.kc||DT.nn-D)){DT.bg=null;x.push('hạn bàn giao')}
  boNgay=x.length?`Đã bỏ ${x.join(' và ')} vì nằm trước ngày nhận, cần chọn lại.`:'';
}

const C39={0:'nnnwwnwnn',1:'wnnwnnnnw',2:'nnwwnnnnw',3:'wnwwnnnnn',4:'nnnwwnnnw',5:'wnnwwnnnn',6:'nnwwwnnnn',7:'nnnwnnwnw',8:'wnnwnnwnn',9:'nnwwnnwnn',A:'wnnnnwnnw',B:'nnwnnwnnw',C:'wnwnnwnnn',D:'nnnnwwnnw',E:'wnnnwwnnn',F:'nnwnwwnnn',G:'nnnnnwwnw',H:'wnnnnwwnn',I:'nnwnnwwnn',J:'nnnnwwwnn',K:'wnnnnnnww',L:'nnwnnnnww',M:'wnwnnnnwn',N:'nnnnwnnww',O:'wnnnwnnwn',P:'nnwnwnnwn',Q:'nnnnnnwww',R:'wnnnnnwwn',S:'nnwnnnwwn',T:'nnnnwnwwn',U:'wwnnnnnnw',V:'nwwnnnnnw',W:'wwwnnnnnn',X:'nwnnwnnnw',Y:'wwnnwnnnn',Z:'nwwnwnnnn','-':'nwnnnnwnw','*':'nwnnwnwnn'};
function code(t){
  let x=0,h='';
  for(const c of `*${t}*`){
    const pat=C39[c]||C39['-'];
    [...pat].forEach((k,i)=>{const w=k=='w'?3:1;if(i%2==0)h+=`<path d="M${x} 0h${w}v10h-${w}z"/>`;x+=w});
    x++;
  }
  $('#bc').setAttribute('viewBox',`0 0 ${x-1} 10`);$('#bc').innerHTML=h;$('#bt').textContent=t;
}

function cal(host,curFn,pick,vw){
  const v=vw||(d=>[d.getUTCFullYear(),d.getUTCMonth()])(new Date(curFn()||DT.kc||TD));
  const s=Date.UTC(v[0],v[1],1),n=new Date(Date.UTC(v[0],v[1]+1,0)).getUTCDate(),o=(new Date(s).getUTCDay()+6)%7,rg=host.id=='crg',som=!rg?0:act=='bg'?(DT.kc?DT.kc+D:DT.nn):DT.nn;
  host.innerHTML=`<div class="cal">${rg?`<p class="vi">${act=='kc'?'Chọn ngày khởi công':'Chọn hạn bàn giao'}</p>`:''}<header><span>Tháng ${v[1]+1}, ${v[0]}</span><span class="ar"><button type="button" aria-label="Tháng trước"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" aria-label="Tháng sau"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></span></header><div class="cg">${['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<span>${x}</span>`).join('')}${'<i></i>'.repeat(o)}${Array.from({length:n},(_,i)=>{const t=s+i*D,on=rg?t==DT.kc||t==DT.bg:t==DT.nn,mid=rg&&DT.kc&&DT.bg&&t>DT.kc&&t<DT.bg;return `<button type="button" data-t="${t}" ${t<som?'disabled':''} aria-label="${full(t)}" ${on?'aria-pressed="true"':''} class="${on?'on':mid?'in2':''} ${wd(t)?'':'su'} ${t==TD?'td':''}">${i+1}</button>`}).join('')}</div></div>`;
  const [a,b]=host.querySelectorAll('header button');
  const mvv=k=>{const d=new Date(Date.UTC(v[0],v[1]+k,1));cal(host,curFn,pick,[d.getUTCFullYear(),d.getUTCMonth()]);host.querySelectorAll('header button')[k<0?0:1].focus()};
  a.onclick=()=>mvv(-1);b.onclick=()=>mvv(1);
  host.querySelectorAll('.cg button').forEach(x=>x.onclick=()=>pick(+x.dataset.t,v));
}

const rcal=v=>cal($('#crg'),()=>DT[act]||DT.kc,(t,v)=>{
  boNgay='';
  if(act=='kc'){DT.kc=t;if(DT.bg&&DT.bg<=t)DT.bg=null;act='bg';upd();rcal(v)}
  else{DT.bg=t;$('#crg').hidden=true;upd();$('#bg').focus()}
},v);

$('#nn').onclick=()=>{
  const c=$('#cnn');c.hidden=!c.hidden;$('#nn').setAttribute('aria-expanded',!c.hidden);
  if(!c.hidden)cal(c,()=>DT.nn,t=>{DT.nn=t;hopLe();c.hidden=true;$('#nn').setAttribute('aria-expanded',false);upd();$('#nn').focus()});
};
['kc','bg'].forEach(k=>$('#'+k).onclick=()=>{const c=$('#crg'),same=act==k&&!c.hidden;act=k;c.hidden=same;upd();if(!same)rcal()});

const MAX=35*1048576,files={},mb=n=>n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1).replace('.',',')+' MB';
const tenSach=s=>s.normalize('NFC').replace(/[\\/:*?"<>|\u0000-\u001f]/g,'').replace(/\s+/g,' ').trim().replace(/^\.+|[. ]+$/g,'')||'file';
function them(h,ds){const L=files[h]=files[h]||[],qua=[];for(const f of ds){if(f.size>MAX){qua.push(f.name);continue}let t=tenSach(f.name),n=2;const i=t.lastIndexOf('.'),a=i>0?t.slice(0,i).slice(0,90).trimEnd():t.slice(0,90).trimEnd(),b=i>0?t.slice(i):'';t=a+b;while(L.some(x=>x.ten.toLowerCase()==t.toLowerCase()))t=`${a} (${n++})${b}`;L.push({ten:t,f,xong:false})}files[h].qua=qua}
/* chỉ image/* thì Android mở bảng chọn ảnh, chạm là chọn nhiều; lẫn .pdf vào là nó mở trình quản lý file, phải nhấn giữ */
const nhanLoai=h=>h=='PDF'?'.pdf':h!='CAD'&&h!='Chỉ giới xây dựng'?'image/*':'';
function drawFiles(){
  $('#fl').textContent='';
  vals('hs').forEach(h=>{
    const L=files[h]||[],r=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small'),l=document.createElement('label'),n=document.createElement('input');
    b.textContent=tenLoai(h);s.textContent=L.length?`${L.length} file, ${mb(L.reduce((x,y)=>x+y.f.size,0))}: ${L.map(x=>x.ten).join(', ')}`:'Chưa có file';b.append(s);
    if(L.qua?.length){const q=document.createElement('small');q.className='qua';q.textContent=`Quá 35 MB, chép bằng máy tính: ${L.qua.join(', ')}`;b.append(q)}
    l.textContent=L.length?'Thêm file':'Chọn file';n.type='file';n.multiple=true;
    n.accept=nhanLoai(h);
    n.setAttribute('aria-label','Chọn file cho '+tenLoai(h));n.onchange=()=>{them(h,[...n.files]);drawFiles()};
    l.append(n);r.append(b,l);
    if(L.length){const x=document.createElement('button');x.type='button';x.className='btn-link muted';x.textContent='Bỏ hết';x.onclick=()=>{delete files[h];drawFiles()};r.append(x)}
    $('#fl').append(r);
  });
}

const NEED=19;let khoa=false;
function doc(){
  const t=val('tu'),nt=val('nt'),k=val('kieu'),th=t=='PnH'?'PnH':t?(nt=='Thêm mới'?iv('#ntm'):nt):'',ds=k=='Hàng đặt lẻ'?[...vals('hm').filter(x=>x!='Khác'),...(vals('hm').includes('Khác')?iv('#kh').split('\n').map(x=>x.trim()).filter(Boolean):[])]:[];
  return {th,k,ds,hm:k=='Hàng đặt lẻ'?ds.join(', '):k};
}
const duong=()=>{const d=new Date(DT.nn);return `${d.getUTCFullYear()} T${f2(d.getUTCMonth()+1)}.${f2(d.getUTCDate())} - [${nod(doc().th)||'?'}] ${camel(loaiCT())||'?'}_${camel(iv('#vt'))||'?'} - ${nod(iv('#ten'))||'?'}`};

function upd(){
  const tk=don=='thietke';
  $('#s0Sub').textContent=don?'Đơn '+DON[don].toLowerCase():'Chọn loại đơn trước, phiếu và thư mục sẽ theo đó.';
  $('#lhm').textContent=tk?'Hạng mục thiết kế':'Hạng mục thi công';
  $('#okc').hidden=$('#tkc').hidden=tk;
  $('#lbg').textContent=tk?'Hạn giao hồ sơ':'Hạn bàn giao dự kiến';
  $('#tbg').textContent=tk?'Giao hồ sơ':'Bàn giao';
  $('#dhd').hidden=!don||khoa;
  const t=val('tu'),nt=val('nt'),k=val('kieu');
  $('#snt').hidden=t!='Nhà thầu';$('#ntm').hidden=nt!='Thêm mới';
  $('#lk').hidden=val('loai')!='Khác';$('#shm').hidden=k!='Hàng đặt lẻ';$('#skh').hidden=$('#shm').hidden||!vals('hm').includes('Khác');
  [['nn',''],['kc','Chọn ngày'],['bg','Chọn ngày']].forEach(([i,e])=>{
    const b=$('#'+i);b.innerHTML=`<span class="${DT[i]?'':'no'}">${full(DT[i])||e}</span>${IC}`;b.classList.toggle('act',i!='nn'&&!$('#crg').hidden&&act==i);
  });
  const w=$('#wdx');w.textContent='';w.className='notice';w.hidden=true;
  if(DT.kc&&DT.bg){
    let n=0;for(let x=DT.kc;x<=DT.bg;x+=D)if(wd(x))n++;w.hidden=false;
    if(n>=NEED)w.textContent=`${n} ngày làm việc, đã trừ Chủ nhật.`;
    else{
      let e=DT.kc,c=wd(e)?1:0;while(c<NEED){e+=D;if(wd(e))c++}
      const b=document.createElement('button');b.type='button';b.textContent=`Đổi hạn thành ${full(e)}`;b.onclick=()=>{DT.bg=e;$('#crg').hidden=true;upd()};
      w.className='notice warn';w.append(`Hơi gấp: có ${n} ngày làm việc, lịch mẫu từ đặt ván tới bàn giao là ${NEED} ngày. Hạn này vẫn lưu được.`,b);
    }
  }else if(boNgay){w.hidden=false;w.className='notice warn';w.textContent=boNgay}
  const {th,hm}=doc(),o={don:DON[don],ct:[loaiCT(),iv('#vt')].filter(Boolean).join(' '),kh:[iv('#ten'),iv('#lh')].filter(Boolean).join(', '),nt:th,hm,kc:full(DT.kc),bg:full(DT.bg)};
  $$('[data-b]').forEach(b=>{const v=o[b.dataset.b];b.textContent=v||'Chưa điền';b.classList.toggle('e',!v)});
  const d=new Date(DT.nn);
  code(`${String(d.getUTCFullYear()).slice(2)}${f2(d.getUTCMonth()+1)}${f2(d.getUTCDate())}${iv('#vt')?'-'+camel(iv('#vt')).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,10):''}`);
  $('#dy').textContent=f2(d.getUTCDate())+'.'+f2(d.getUTCMonth()+1);$('#path').textContent=duong();luuNhap();
}

const NK='pnh-nhap-1',O=['ten','lh','ntm','vt','kh','ncn','lk'],R=['tu','nt','loai','kieu','hm','gd','hs','ns'];
function luuNhap(){if(khoa)return;try{localStorage.setItem(NK,JSON.stringify({don,o:O.map(x=>$('#'+x).value),r:R.map(vals),d:DT,doi:DT.nn!=TD}))}catch{}}
function moNhap(){try{const j=JSON.parse(localStorage.getItem(NK));if(!j)return;O.forEach((x,i)=>$('#'+x).value=j.o[i]||'');R.forEach((n,i)=>(j.r[i]||[]).forEach(v=>{const e=$$(`input[name=${n}]`).find(e=>e.value==v);if(e)e.checked=true}));DT.kc=j.d.kc;DT.bg=j.d.bg;if(j.doi)DT.nn=j.d.nn;hopLe();if(DON[j.don])don=j.don}catch{}}
$('#f').addEventListener('input',e=>{if(e.target.name=='hs')drawFiles();$('#res').textContent='';upd()});

let ma=null;const RS=$('#res');
const bao=(t,xau)=>{RS.textContent='';const p=document.createElement('p');p.className='notice'+(xau?' bad':'');p.textContent=t;RS.append(p)};
const b64=f=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(new Error('Không đọc được file '+f.name));r.readAsDataURL(f)});
const khoaForm=b=>{khoa=b;$('#dhd').hidden=!don||b;$$('#f fieldset').forEach(x=>{if(!x.contains($('#go')))x.disabled=b})};
const nguoi=e=>/network|connection|kết nối|timed? ?out|NetworkError|HTTP 0/i.test(e.message)||!navigator.onLine?'mất mạng':e.message;

$('#go').onclick=async()=>{
  if(khoa)return;upd();
  const {th,k,ds,hm}=doc(),m=[['tên khách',nod(iv('#ten'))],['nhà thầu hay PnH',nod(th)],['loại công trình',nod(loaiCT())],['vị trí',nod(iv('#vt'))],['hạng mục',hm]].filter(x=>!x[1]).map(x=>x[0]);
  if(m.length)return bao(`Còn thiếu: ${m.join(', ')}.`,1);
  if(!ma){const n=new Date();ma=`${String(n.getFullYear()).slice(2)}${f2(n.getMonth()+1)}${f2(n.getDate())}-${f2(n.getHours())}${f2(n.getMinutes())}${f2(n.getSeconds())}-${Math.random().toString(36).slice(2,6).padEnd(4,'0')}`}
  const hs=vals('hs'),L=hs.flatMap(h=>(files[h]||[]).map(x=>({h,x}))),p={id:ma,ban:1,don,ten:iv('#ten'),lienHe:iv('#lh'),nhaThau:th,loai:loaiCT(),viTri:iv('#vt'),ngayNhan:iso(DT.nn),hangMuc:{kieu:k,ds},hienTrang:val('gd'),congNang:iv('#ncn'),nganSach:val('ns'),khoiCong:iso(DT.kc),banGiao:iso(DT.bg),hoSo:hs,files:L.map(({h,x})=>({loai:h,ten:x.ten,size:x.f.size})),thuMuc:duong(),guiLuc:new Date().toISOString()};
  khoaForm(true);const go=$('#go');go.disabled=true;go.textContent='Đang gửi';
  try{
    bao('Đang mở phiếu trên Google Drive');await S('moPhieu',ma);
    let i=0;for(const {h,x} of L){i++;if(x.xong)continue;bao(`Đang gửi file ${i}/${L.length}: ${x.ten} (${mb(x.f.size)})`);const n=await S('guiFile',ma,h,x.ten,x.f.type,await b64(x.f));if(n!==x.f.size)throw new Error('file '+x.ten+' lên thiếu');x.xong=true}
    bao('Đang chốt phiếu');await S('chotPhieu',ma,p);
  }catch(e){khoaForm(false);go.disabled=false;go.textContent='Gửi lại';return bao(`Chưa lưu được: ${nguoi(e)}. Phiếu vẫn còn nguyên, bấm Gửi lại, file nào lên rồi thì không gửi nữa.`,1)}
  try{localStorage.removeItem(NK)}catch{}
  ma=null;go.hidden=true;$('#moi').hidden=false;$('#moi').disabled=false;
  if(laKhach()){const c={id:p.id,don:p.don,ten:p.ten,loai:p.loai,viTri:p.viTri,nhaThau:p.nhaThau,ngayNhan:p.ngayNhan,khoiCong:p.khoiCong,banGiao:p.banGiao,xong:{0:p.ngayNhan},bo:{},so:{},dung:'',tien:[],hd:0};CT?CT.unshift(c):khThem.push(c)}
  RS.innerHTML='<ul class="st"><li class="k">Đã lưu phiếu vào Google Drive</li><li>Máy tính bật thì tạo thư mục, chép hồ sơ, mở workspace</li><li>Ripam đọc phiếu, báo còn thiếu gì</li></ul>';
  if(laKhach())RS.querySelector('.k').textContent='Bản xem thử: phiếu này không lưu. Bản thật sẽ lưu vào Google Drive';
  $('#tw').insertAdjacentHTML('beforeend','<div class="mk">ĐÃ LƯU</div>');
  $('#moi').focus({preventScroll:true});$('#tw').scrollIntoView({block:'center'});laKhach()||nap();
};

$('#moi').onclick=()=>{
  khoaForm(false);$('#f').reset();Object.keys(files).forEach(x=>delete files[x]);
  TD=homNay();Object.assign(DT,{nn:TD,kc:null,bg:null});boNgay='';
  $('#crg').hidden=$('#cnn').hidden=true;$('.mk')?.remove();RS.textContent='';
  $('#moi').hidden=true;const go=$('#go');go.hidden=false;go.disabled=false;go.textContent='Lưu công trình';
  drawFiles();upd();datDon('');scrollTo(0,0);
};

const themNT=ds=>{const c=$('[data-n=nt]'),co=$$('input[name=nt]').map(i=>i.value.toLowerCase());ds.forEach(v=>{if(!co.includes(v.toLowerCase())&&co.push(v.toLowerCase()))c.insertBefore(nhan('nt',false,v),c.lastChild)})};
async function nap(){
  const u=$('#ds'),b=$('#lm');b.disabled=true;
  try{
    const r=await S('moApp');datVai(r.vai,r.han);tenRieng(r);u.textContent='';
    if(!r.phieu.length){const l=document.createElement('li');l.append(el('span','','Chưa có phiếu nào.'));u.append(l)}
    r.phieu.forEach(x=>{const l=document.createElement('li'),t=document.createElement('b'),s=document.createElement('span');l.className=x.trang=='xong'?'xong':x.trang=='loi'?'loi':'';t.textContent=x.ten;s.textContent=x.ghi;l.append(t,s);u.append(l)});
  }catch(e){u.textContent='';const l=document.createElement('li');l.className='loi';l.append(el('span','','Chưa tải được danh sách: '+nguoi(e)));u.append(l)}
  b.disabled=false;
}
$('#lm').onclick=nap;
document.addEventListener('visibilitychange',()=>{if(document.hidden||khoa)return;const m=homNay();if(m!=TD){if(DT.nn==TD)DT.nn=m;TD=m;upd()}});
addEventListener('beforeunload',e=>{if($('#go').textContent=='Đang gửi'&&!$('#go').hidden)e.preventDefault()});

/* ==================== LỊCH 17 VIỆC / 5 GIAI ĐOẠN ==================== */
const LICH=(()=>{/* Lịch 17 việc, nghỉ Chủ nhật. Dùng chung cho trang điện thoại và máy tính, sửa ở đây là đủ.
   Khớp sheet Tiến Độ (pnh-baogia/references/excel-noi-bo.md). Việc: [tên, ai làm, số ngày, việc trước]. 0 ngày là mốc. */
const GD = ['Tư vấn, mặt bằng', 'Thiết kế, báo giá', 'Sản xuất', 'Lắp đặt', 'Hoàn thiện'];
const VIEC = [
  [0, 'Gặp khách', 'PnH', 1, []], [0, 'Vẽ 2D mặt bằng', 'PnH', 5], [0, 'Chốt mặt bằng', 'Khách', 6],
  [1, 'Dựng 3D, xuất Scene', 'PnH', 1], [1, 'Render', 'PnH', 1], [1, 'Chỉnh sửa, báo giá', 'PnH', 6], [1, 'Ký hợp đồng, cọc đợt 1', 'PnH', 0],
  [2, 'Đặt ván', 'Cộng sự', 4, [6]], [2, 'Xuất file NC', 'PnH', 1, [6]], [2, 'Đặt phụ kiện', 'Cộng sự', 5, [6]], [2, 'Xưởng gia công, chở lên', 'Xưởng', 2, [7, 8]],
  [3, 'Lắp thùng tủ', 'Cộng sự', 5], [3, 'Cố định thùng, thu đợt 2', 'PnH', 0], [3, 'Đo, gia công đá và kính', 'Thầu phụ', 3], [3, 'Lắp đá, kính', 'Thầu phụ', 2],
  [4, 'Vệ sinh, dặm vá', 'Cộng sự', 2], [4, 'Nghiệm thu, tất toán', 'PnH', 0, [15, 9]], // phụ kiện giao thẳng công trình: xưởng không chờ, nghiệm thu mới chờ
].map(([g, n, w, d, p], i) => ({ i, g, n, w, d, p: p || [i - 1] }));
const D = 864e5, lam = t => new Date(t).getUTCDay() !== 0;
const so = s => s ? Date.parse(s + 'T00:00:00Z') : null;
const cong = (t, n) => { while (n > 0) { t += D; if (lam(t)) n--; } while (!lam(t)) t += D; return t; };
const dem = (a, b) => { let n = 0; for (let x = a + D; x <= b; x += D) if (lam(x)) n++; return n; }; // số ngày làm việc sau a, tới hết b

/* đơn chỉ thiết kế dừng ở việc 5, các việc sau coi như không có; lên thi công thì tự hiện lại */
const cuoi = ct => ct.don === 'thietke' ? 5 : 16;

/* ct: {don, ngayNhan, khoiCong, banGiao, xong:{i:'yyyy-mm-dd'}, bo:{i:1}, so:{i:n}}; nay: ms UTC đầu ngày.
   s: 0 chưa tới, 1 xong, 2 đang làm, 3 trễ, 4 không có việc này. due: hạn; e: ngày xong thật hoặc dự kiến; l: số ngày trễ */
function lich(ct, nay) {
  const r = [], kc = so(ct.khoiCong);
  for (const v of VIEC) {
    const tr = v.p.map(j => r[j]), d = v.d ? ct.so?.[v.i] || v.d : 0, san = tr.every(x => x.s === 1 || (x.s === 4 && x.san));
    const pe = tr.length ? Math.max(...tr.map(x => x.e)) : cong(so(ct.ngayNhan), 0);
    if (ct.bo?.[v.i] || v.i > cuoi(ct)) { r.push({ ...v, d, b: pe, due: pe, e: pe, l: 0, s: 4, san }); continue; }
    let b = !tr.length ? pe : d ? cong(pe, 1) : pe;
    if (v.p[0] === 6 && kc) b = Math.max(b, cong(kc, 0)); // chờ tới ngày khởi công đã hẹn
    const due = d ? cong(b, d - 1) : b, x = so(ct.xong?.[v.i]);
    if (x != null) { r.push({ ...v, d, b: Math.min(b, x), due, e: x, l: 0, s: 1, san }); continue; }
    const l = san && due < nay ? dem(due, nay) : 0;
    r.push({ ...v, d, b, due, e: san && due < nay ? cong(nay, 0) : due, l, s: san ? (l ? 3 : 2) : 0, san });
  }
  const t = r.filter(x => x.s !== 4), xong = t.filter(x => x.s === 1).length, bg = so(ct.banGiao), du = Math.max(...t.map(x => x.e));
  return { t: r, co: t, xong, tong: t.length, het: xong === t.length, du, treHan: bg && du > bg ? dem(bg, du) : 0 };
}
/* các việc đứng trước việc i mà chưa đánh dấu */
function truoc(ct, i) {
  const co = new Set(), di = j => VIEC[j].p.forEach(k => { if (co.has(k)) return; co.add(k); di(k); });
  di(i);
  return [...co].filter(k => !ct.xong?.[k] && !ct.bo?.[k]).sort((a, b) => a - b);
}

return {GD,VIEC,so,cong,dem,cuoi,lich,truoc}})();

const {VIEC,GD,lich,truoc,dem}=LICH;
const GD_SHORT=['Tư vấn','Thiết kế','Sản xuất','Lắp đặt','Hoàn thiện'];
const SL=['Chưa tới','Xong','Đang làm','','Không có'];
const stt=x=>x.s==3?`Trễ ${x.l} ngày`:x.s==2&&x.b>TD?`Từ ${dm(x.b)}`:SL[x.s];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const nut=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b};
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

/* ==================== MINI FLAT STAGE-JOURNEY BAR (Switcher Tiles & Progress Cards — uniform height!) ==================== */
function miniEqualizer(c,L){
  const tk=c.don=='thietke',nG=tk?2:5,limit=tk?5:16;
  const pct=Math.round(L.xong/L.tong*100);
  const hasLate=L.co.some(x=>x.s==3),isDone=L.het;
  let grps='';
  for(let g=0;g<nG;g++){
    const items=L.t.filter(x=>x.g==g&&x.i<=limit);
    const blades=items.map(x=>`<i class="eq-blade s${x.s}"></i>`).join('');
    grps+=`<span class="eq-grp">${blades}</span>`;
  }
  return `<span class="eq-mini${tk?' is-tk':''}${hasLate?' is-late':isDone?' is-done':''}" aria-hidden="true"><span class="eq-bars">${grps}</span><span class="eq-pct">${pct}%</span></span>`;
}

/* ==================== SIGNATURE CENTERPIECE: HÀNH TRÌNH GIAI ĐOẠN CHEVRON KÍNH KHÓI ==================== */
let pipeUid=0;
function GlassTower(host,opts={}){
  const uid='pp'+(++pipeUid);
  const me={data:null,selG:null,selTask:null};
  const wrap=el('div','tower-wrap');

  const head=el('div','tower-head');
  const titleBox=el('div');
  const titleEl=el('h2','tower-title');
  const subEl=el('p','tower-sub');
  titleBox.append(titleEl,subEl);
  const mailBtn=nut('mail-pill','',()=>opts.onMail&&opts.onMail());
  mailBtn.hidden=true;
  head.append(titleBox,mailBtn);

  const metrics=el('div','tower-metrics');
  const pctEl=el('div','tower-pct');
  const metaR=el('div','tower-meta-r');
  metrics.append(pctEl,metaR);

  const statusRow=el('div','tower-status');
  const pipeWrap=el('div','pipe-wrap');
  const pipeRow=el('div','pipe-row');
  const pipeTracks=el('div','pipe-tracks');
  pipeWrap.append(pipeRow,pipeTracks);

  const insp=el('div','tower-insp');

  wrap.append(head,metrics,statusRow,pipeWrap,insp);
  host.textContent='';
  host.append(wrap);

  /* việc đang làm: hạn của chính việc đó càng gần thì nháy càng nhanh. Trễ hạn thì CSS nháy đỏ kiểu đèn cứu hoả */
  const nhipHan=x=>{const n=Math.round((x.due-TD)/864e5);return n>=7?1.8:n>=5?1.4:n>=3?1:n==2?.75:n==1?.55:.4};
  function chevronBg(idx,tk,st,sel){
    const W=tk?160:84,H=56,tip=tk?10:8;
    const path=idx===0
      ?`M7,1 L${W-tip},1 L${W-1},${H/2} L${W-tip},${H-1} L7,${H-1} Q1,${H-1} 1,${H-7} L1,7 Q1,1 7,1 Z`
      :`M1,1 L${W-tip},1 L${W-1},${H/2} L${W-tip},${H-1} L1,${H-1} L${tip+1},${H/2} Z`;
    const gid=`${uid}-g${idx}`;
    const pal={
      done:['rgba(116,194,255,.32)','rgba(38,104,196,.42)',sel?'#A6DCFF':'rgba(134,204,255,.55)'],
      act:['rgba(255,209,102,.36)','rgba(220,130,14,.46)',sel?'#FFE8A6':'rgba(255,212,110,.68)'],
      late:['rgba(255,72,64,.40)','rgba(186,16,24,.52)',sel?'#FFA39C':'rgba(255,98,90,.70)'],
      todo:['rgba(224,236,255,.07)','rgba(224,236,255,.03)',sel?'rgba(255,255,255,.55)':'rgba(224,236,255,.15)']
    }[st];
    return `<svg class="pipe-bg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${pal[0]}"/><stop offset="100%" stop-color="${pal[1]}"/></linearGradient></defs>
      <path d="${path}" fill="url(#${gid})" stroke="${pal[2]}" stroke-width="${sel?1.7:1.1}" vector-effect="non-scaling-stroke"/>
    </svg>`;
  }

  function draw(){
    const d=me.data;if(!d)return;
    const tk=d.don=='thietke',nG=tk?2:5,limit=tk?5:16;
    const pct=Math.round(d.k/d.tong*100);
    /* nhiều việc chạy song song thì chỉ một đốt nháy: việc trễ trước, rồi tới việc hạn gần nhất */
    const gap=s=>d.co.filter(x=>x.s==s).sort((a,b)=>a.due-b.due||a.i-b.i)[0],activeQ=gap(3)||gap(2);
    const hasLate=d.co.some(x=>x.s==3);

    const heroCard=host.closest('.glass-hero');
    if(heroCard){
      heroCard.classList.toggle('is-late',hasLate);
      heroCard.classList.toggle('is-done',d.k==d.tong);
    }

    if(opts.mode=='overview'){
      titleEl.textContent=d.name||'';
      subEl.textContent=tk?'Đơn thiết kế · 2 giai đoạn · 6 việc':'Thi công nội thất · 5 giai đoạn · 17 việc';
      metrics.hidden=false;
      statusRow.hidden=false;
    }else{
      titleEl.textContent='Hành trình giai đoạn';
      subEl.textContent=`Xong ${d.k}/${d.tong} việc · bấm giai đoạn hoặc đốt việc`;
      metrics.hidden=true;
      statusRow.hidden=true;
    }

    if(d.thu>0){
      mailBtn.hidden=false;
      mailBtn.innerHTML=`${THU}<span>${d.thu} lưu ý của khách</span>`;
    }else mailBtn.hidden=true;

    pctEl.textContent=pct;pctEl.append(el('small','','%'));
    metaR.textContent='';
    metaR.append(el('b','',`Xong ${d.k}/${d.tong} việc`),el('span','',`Dự kiến ${tk?'giao':'bàn giao'} ${dm(d.du)}`));

    statusRow.textContent='';
    if(activeQ){
      const cls=activeQ.s==3?'pill-late':'pill-act';
      const txt=(activeQ.s==3?`Trễ ${activeQ.l} ngày: `:activeQ.b>TD?`Từ ${dm(activeQ.b)}: `:'Đang làm: ')+activeQ.n[0].toLowerCase()+activeQ.n.slice(1);
      statusRow.append(el('span','pill '+cls,txt));
    }else if(d.k==d.tong){
      statusRow.append(el('span','pill pill-done','Đã xong toàn bộ công việc'));
    }

    // Row 1: Interlocking Smoked-Glass Chevron Stage Journey (uniform height!)
    pipeRow.className='pipe-row'+(tk?' is-tk':'');
    pipeTracks.className='pipe-tracks'+(tk?' is-tk':'');
    pipeRow.textContent='';
    pipeTracks.textContent='';

    for(let g=0;g<nG;g++){
      const allG=d.t.filter(x=>x.g==g&&x.i<=limit);
      const validG=allG.filter(x=>x.s!=4);
      const doneCnt=validG.filter(x=>x.s==1).length;
      const gLate=validG.some(x=>x.s==3),gAct=validG.some(x=>x.s==2),gDone=validG.length>0&&doneCnt==validG.length;
      const st=gLate?'late':gAct?'act':gDone?'done':'todo';
      const stCls=st!='todo'?' is-'+st:'';
      const isFocus=me.selG===g;
      const dim=me.selG!=null&&!isFocus;

      const b=nut('pipe-step'+stCls+(dim?' dim':''),'',()=>{
        if(opts.mode=='detail'&&opts.onStage){opts.onStage(g);return}
        if(me.selG===g){me.selG=null;me.selTask=null}
        else{
          me.selG=g;
          const pick=allG.find(x=>x.s==3)||allG.find(x=>x.s==2)||allG[0];
          me.selTask=pick?pick.i:null;
        }
        draw();
      });
      b.dataset.g=g;
      b.style.zIndex=isFocus?12:(nG-g);
      b.setAttribute('aria-pressed',isFocus);
      b.setAttribute('aria-label',`${GD[g]}: xong ${doneCnt} trên ${validG.length} việc`);
      b.innerHTML=chevronBg(g,tk,st,isFocus);
      b.append(el('span','pipe-lbl',GD_SHORT[g]),el('span','pipe-frac',gDone?`${doneCnt}/${validG.length} ✓`:`${doneCnt}/${validG.length}`));
      pipeRow.append(b);

      // Row 2: Flat Uniform-Height Task Beads directly under this Stage Chevron
      const grp=el('div','pipe-grp'+(dim?' dim':''));
      allG.forEach(x=>{
        const bead=el('span',`pipe-bead s${x.s}${me.selTask===x.i?' is-sel':''}`);
        if(activeQ&&x.i==activeQ.i){bead.classList.add('nhay');if(x.s==2)bead.style.setProperty('--nhip',nhipHan(x)+'s')}
        bead.dataset.i=x.i;bead.dataset.g=g;
        bead.setAttribute('role','button');bead.setAttribute('tabindex','0');
        bead.setAttribute('aria-label',`${GD_SHORT[g]} · ${x.n} — ${stt(x)}`);
        const hitBead=()=>{
          if(opts.mode=='detail'&&opts.onTask){opts.onTask(x);return}
          if(me.selTask===x.i){me.selTask=null;me.selG=null}
          else{me.selG=g;me.selTask=x.i}
          draw();
        };
        bead.onclick=hitBead;
        bead.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();hitBead()}};
        grp.append(bead);
      });
      pipeTracks.append(grp);
    }

    // Bottom Inspector Tray
    insp.textContent='';
    if(opts.mode=='overview'&&me.selG!=null){
      const gTasks=d.t.filter(x=>x.g==me.selG&&x.i<=limit);
      const ihd=el('div','insp-hd');
      ihd.append(el('b','',GD[me.selG]),nut('','Đóng',()=>{me.selG=null;me.selTask=null;draw()}));
      const ilist=el('div','insp-list');
      gTasks.forEach(x=>{
        const row=nut(`insp-row s${x.s}${me.selTask===x.i?' is-sel':''}`,'',()=>{
          if(opts.onJump)opts.onJump(x);
        });
        const info=el('span');
        const stText=x.s==1?`Xong ${dm(x.e)}`:x.s==4?'Không có việc này':stt(x);
        info.append(
          el('strong','',x.n),
          el('small','',`${x.w} · ${stText}${x.s!=1&&x.s!=4&&x.d?` · hạn ${dm(x.due)}`:''}`)
        );
        row.append(el('span','ir-dot'),info,el('span','ir-go','Mở →'));
        ilist.append(row);
      });
      insp.append(ihd,ilist);
    }else{
      const leg=el('div','tower-leg');
      leg.innerHTML='<span class="leg-dots"><span><i class="t-dot done"></i>Xong</span><span><i class="t-dot act"></i>Đang làm</span><span><i class="t-dot late"></i>Trễ</span><span><i class="t-dot todo"></i>Chưa tới</span></span>';
      if(opts.mode=='overview')leg.append(el('span','','Bấm giai đoạn hoặc đốt việc'));
      insp.append(leg);
    }
  }

  me.set=data=>{
    const changed=me.data?.id!==data?.id;
    me.data=data;
    if(changed){me.selG=null;me.selTask=null}
    draw();
  };
  me.focus=g=>{me.selG=g;draw()};
  return me;
}

/* ==================== HÀNG CHỜ, HOÀN TÁC, TIẾN ĐỘ ==================== */
const HK='pnh-td-cho',MK='pnh-muc-2';let CT=null,cho=[],mo=null,viec=null,dangGui=false,hen=0,lui=null;
try{cho=laKhach()?[]:JSON.parse(localStorage.getItem(HK))||[]}catch{}
let khThem=[],moCu=null;
const giuCho=()=>{if(laKhach())return;try{localStorage.setItem(HK,JSON.stringify(cho))}catch{}};
function apOp(c,o){
  if(!c)return;
  if('xong' in o){if(o.xong)c.xong[o.viec]=o.xong;else delete c.xong[o.viec]}
  else if('bo' in o){if(o.bo){c.bo[o.viec]=1;delete c.xong[o.viec]}else delete c.bo[o.viec]}
  else if('so' in o)c.so[o.viec]=o.so;
  else if('tien' in o){c.tien=(c.tien||[]).filter(x=>x.k!=o.tien.k);c.tien.push(o.tien)}
  else if('tienXoa' in o)c.tien=(c.tien||[]).filter(x=>x.k!=o.tienXoa);
  else if('hd' in o)c.hd=o.hd;
  else if('hh' in o)c.hh=o.hh;
  else if('nt' in o)c.nt=o.nt;
  else if('nta' in o)c.nta=o.nta;
  else if('hs' in o)c.hs=[...(c.hs||[]).filter(x=>x.k!=o.hs.k&&!('cn' in o.hs&&'cn' in x)),o.hs];
  else if('hsBo' in o)c.hs=(c.hs||[]).filter(x=>x.k!=o.hsBo);
  else if('len' in o){ // khớp lenTC_, veTK_ trong Code.gs
    if(o.len&&laTK(c)){c.ptk={ngay:iso(TD),hd:c.hd||0,banGiao:c.banGiao||''};c.tien=(c.tien||[]).map(x=>({...x,tk:1}));c.don='thicong';c.hd=0;c.banGiao=''}
    else if(!o.len&&c.ptk){c.tien=(c.tien||[]).map(({tk,...x})=>x);c.don='thietke';c.hd=c.ptk.hd;c.banGiao=c.ptk.banGiao;delete c.ptk}
  }
  else if('thu' in o){c.doc=c.doc||{};if(o.doc)c.doc[o.thu]=1;else delete c.doc[o.thu]}
  else for(const k of ['zalo','khoiCong','banGiao','dung'])if(k in o)c[k]=o[k];
}
let henTT=0;
const luuTT=(t,xau,tat)=>{const e=$('#tdl');clearTimeout(henTT);e.textContent=t;e.classList.toggle('bad',!!xau);if(tat)henTT=setTimeout(()=>luuTT(''),2800)};
async function gui(){
  if(dangGui||!cho.length)return;if(laKhach()){cho=[];return luuTT(KHONG_LUU,0,1)}dangGui=true;clearTimeout(hen);luuTT('Đang lưu');
  try{
    while(cho.length){const n=cho.length;await S('ghiTienDo',cho.slice(0,n));cho.splice(0,n);giuCho()}
    luuTT('Đã lưu vào Google Drive',0,1);
  }catch(e){luuTT(`Chưa lưu được ${cho.length} thay đổi: ${nguoi(e)}. Máy tự gửi lại.`,1);$('#tdl').hidden=false;hen=setTimeout(gui,20000)}
  dangGui=false;
}
addEventListener('online',gui);

function lamOps(ops,loi,giuBao){
  const c=CT.find(x=>x.id==ops[0].id);
  const nguoc=ops.map(o=>
    'xong' in o?[{id:o.id,viec:o.viec,xong:c.xong[o.viec]||''},...(c.bo[o.viec]?[{id:o.id,viec:o.viec,bo:1}]:[])]:
    'bo' in o?(o.bo?[{id:o.id,viec:o.viec,bo:0},{id:o.id,viec:o.viec,xong:c.xong[o.viec]||''}]:[{id:o.id,viec:o.viec,bo:1}]):
    'so' in o?[{id:o.id,viec:o.viec,so:c.so[o.viec]||VIEC[o.viec].d}]:
    'tien' in o?[(x=>x?{id:o.id,tien:x}:{id:o.id,tienXoa:o.tien.k})((c.tien||[]).find(x=>x.k==o.tien.k))]:
    'tienXoa' in o?(c.tien||[]).filter(x=>x.k==o.tienXoa).map(x=>({id:o.id,tien:x})):
    'hd' in o?[{id:o.id,hd:c.hd||0}]:
    'hh' in o?[{id:o.id,hh:c.hh||0}]:
    'nta' in o?[{id:o.id,nta:c.nta||0}]:
    'len' in o?[{id:o.id,len:o.len?0:1}]:
    'thu' in o?[{id:o.id,thu:o.thu,doc:o.doc?0:1}]:
    [Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k=='id'?v:c[k]||'']))]
  ).reverse().flat();
  ops.forEach(o=>apOp(c,o));cho.push(...ops);giuCho();veHet();gui();
  if(!giuBao)baoLui(loi,nguoc);
}

function baoLui(t,ng){
  clearTimeout(lui);const b=$('#tl');b.hidden=false;b.querySelector('span').textContent=t;
  const n=b.querySelector('button');n.textContent='Hoàn tác';n.onclick=()=>{b.hidden=true;lamOps(ng,'',1)};
  lui=setTimeout(()=>b.hidden=true,9000);
}
function baoLui2(t){
  clearTimeout(lui);const b=$('#tl');b.hidden=false;b.querySelector('span').textContent=t;
  const n=b.querySelector('button');n.textContent='Đóng';n.onclick=()=>b.hidden=true;
  lui=setTimeout(()=>b.hidden=true,5000);
}

let bamLuc=0;
function danh(c,i,ngay){
  if(Date.now()-bamLuc<700)return;bamLuc=Date.now();
  const tr=truoc(c,i),ds=[...tr,i];
  lamOps(ds.map(v=>({id:c.id,viec:v,xong:ngay})),`Xong: ${VIEC[i].n}`+(tr.length?`, kèm ${tr.length} việc trước đó`:''));
}

const oNgay=(nh,v,f,max)=>{const l=el('label','nhn'),i=el('input','in');l.append(el('span','',nh),i);i.type='date';i.value=v||'';if(max)i.max=max;i.onchange=()=>f(i.value,i);return l};
const h2c=el('div','tower-detail-host');let C2=null,loc=null;
/* \u2060\u00a0: dấu gạch luôn đi liền tên khách, không bị rớt dòng tách đôi */
const tenCT=c=>`${c.loai} ${c.viTri} -\u2060\u00a0${c.ten}`,laTK=c=>c.don=='thietke';
const thuMoi=c=>(c.thu?.ds||[]).filter(t=>!c.doc?.[t.k]),gioThu=s=>`${s.slice(8,10)}/${s.slice(5,7)} ${s.slice(11,16)}`;
let xemThuCu=false;
const denThu=()=>$('#hopthu')?.scrollIntoView({block:'center',behavior:RMO?'auto':'smooth'});

function chonBay(g){
  loc=g;const w=$('.pj.mo');if(!w)return;
  w.querySelectorAll('.bays button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g==g));
  w.querySelectorAll('.vl>li').forEach(x=>x.classList.toggle('off',g!=null&&x.dataset.g!=g));
  C2&&C2.focus(g);
}

function the(c){
  const L=lich(c,TD),w=el('div','pj'+(mo==c.id?' mo':'')),dg=L.co.filter(x=>x.s==2||x.s==3),tre=dg.find(x=>x.s==3);
  const h=nut('pj-head','',()=>{mo=mo==c.id?null:c.id;viec=null;loc=null;ve()});
  h.setAttribute('aria-expanded',mo==c.id);
  h.innerHTML=miniEqualizer(c,L)+'<span><span class="nm"></span><span class="sm tt"></span><span class="sm bg"></span></span>'+CHEV;
  h.querySelector('.nm').textContent=tenCT(c);
  const t=h.querySelector('.tt');
  if(tre){t.textContent='';t.append(el('span','pill pill-late',`Trễ ${tre.l} ngày: ${tre.n[0].toLowerCase()+tre.n.slice(1)}`))}
  else t.textContent=`${laTK(c)?'Đơn thiết kế, xong':'Xong'} ${L.xong} trên ${L.tong} việc`;
  const g=h.querySelector('.bg');
  g.textContent=`Dự kiến ${laTK(c)?'giao hồ sơ':'bàn giao'} ${dm(L.du)}`+(c.banGiao?L.treHan?`, trễ ${L.treHan} ngày so với hạn ${dm(LICH.so(c.banGiao))}`:`, kịp hạn ${dm(LICH.so(c.banGiao))}`:'');
  if(L.treHan)g.classList.add('qh');
  const nt=thuMoi(c).length;
  if(nt){const s=el('span','bt',`${nt} lưu ý của khách`);s.insertAdjacentHTML('afterbegin',THU);g.after(s)}
  w.append(h);

  const a=el('div','xn');
  dg.forEach(x=>{
    const b=nut('x1'+(x.s==3?' is-late':''),'',()=>danh(c,x.i,iso(TD)));
    const o=el('span');
    o.append(el('b','',x.n),el('small','',(x.b>TD?`${x.w}, bắt đầu ${dm(x.b)}`:x.d?`${x.w}, hạn ${dm(x.due)}`:x.w)+'. Bấm khi làm xong'));
    b.append(o);
    b.insertAdjacentHTML('beforeend','<span class="x1-chk" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>');
    a.append(b);
  });
  w.append(a);
  if(mo==c.id)w.append(chiTiet(c,L));
  return w;
}

function chiTiet(c,L){
  const d=el('div','det'),grid=el('div','det-grid');
  const mqBox=el('div','det-mq'),mailBox=el('div','det-mail'),tasksBox=el('div','det-tasks'),metaBox=el('div','det-meta');

  const by=el('div','bays'),u=el('ul','vl');
  GD.forEach((n,g)=>{
    const a=L.co.filter(x=>x.g==g);if(!a.length)return;
    const b=nut('','',()=>chonBay(loc===g?null:g));b.dataset.g=g;b.setAttribute('aria-pressed','false');
    b.append(n,el('b','',`${a.filter(x=>x.s==1).length}/${a.length}`));by.append(b);
  });

  L.t.forEach(x=>{
    if(x.i>LICH.cuoi(c))return;
    const l=el('li','v'+x.s+(viec===x.i?' hl':''));l.dataset.g=x.g;l.dataset.viec=x.i;
    const k=nut('tk','',()=>x.s==1?lamOps([{id:c.id,viec:x.i,xong:''}],`Bỏ dấu xong: ${x.n}`):danh(c,x.i,iso(TD)));
    const m=nut('ro','',()=>{viec=viec==x.i?null:x.i;ve()});
    if(x.s==4)k.disabled=true;
    k.setAttribute('aria-label',(x.s==1?'Bỏ dấu xong: ':'Đánh dấu xong: ')+x.n);k.setAttribute('aria-pressed',x.s==1);
    k.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
    m.setAttribute('aria-expanded',viec==x.i);
    const s=el('span');
    s.append(el('b','',x.n),el('small','',x.s==4?x.w:x.s==1?`${x.w}, xong ${dm(x.e)}`:x.d?`${x.w}, ${dm(x.b)} tới ${dm(x.s==3?x.due:x.e)}`:`${x.w}, mốc ${dm(x.due)}`));
    m.append(s,el('i','',stt(x)));l.append(k,m);
    const cong=x.s==4?'':NUT_CONG[x.i]||(coNT(c,x.i)?'Ghi biên bản nghiệm thu':'');
    if(cong){
      l.classList.add('co-hh');
      const h=nut('hh-plus','+',()=>{viec=viec==x.i?null:x.i;ve();if(viec!=null)requestAnimationFrame(()=>$('.pj.mo .vl>li.hl')?.scrollIntoView({block:'nearest',behavior:RMO?'auto':'smooth'}))});
      h.setAttribute('aria-label',cong);h.setAttribute('aria-expanded',viec==x.i);l.append(h);
    }
    if(viec==x.i)l.append(suaViec(c,x));
    u.append(l);
  });

  const f=el('div','ngc');if(laPhu())f.hidden=true;
  laTK(c)||f.append(oNgay('Ngày khởi công',c.khoiCong,v=>lamOps([{id:c.id,khoiCong:v}],'Đã đổi ngày khởi công')));
  f.append(oNgay(laTK(c)?'Hạn giao hồ sơ':'Hạn bàn giao',c.banGiao,v=>lamOps([{id:c.id,banGiao:v}],'Đã đổi hạn bàn giao')));

  mqBox.append(h2c);mailBox.append(hopThu(c));tasksBox.append(by,u);
  if(laTK(c)&&laChu())metaBox.append(oLen(c));
  if(!laPhu())metaBox.append(f,oZalo(c));
  if(laChu())metaBox.append(chiNhom(c));
  if(!laPhu())metaBox.append(nut('btn-link danger','Dừng theo dõi công trình này',()=>{mo=null;lamOps([{id:c.id,dung:iso(TD)}],'Đã dừng theo dõi '+tenCT(c))}));
  grid.append(mqBox,mailBox,tasksBox,metaBox);d.append(grid);return d;
}

function hopThu(c){
  const ds=(c.thu?.ds||[]).slice().reverse(),moi=thuMoi(c),cu=ds.filter(t=>!moi.includes(t));
  const b=el('section','ht'+(moi.length?' has-new':''));b.id='hopthu';
  const hd=el('div','ht-hd'),h4=el('h4');if(moi.length)h4.insertAdjacentHTML('beforeend',THU);
  h4.append(moi.length?`Lưu ý của khách: ${moi.length} mới`:'Chưa có lưu ý của khách');hd.append(h4);b.append(hd);
  const u=el('ul');
  const la=(t,cuR)=>{
    const l=el('li',cuR?'cu':''),h=el('div','hd');
    h.append(el('b','',t.loai),el('small','',gioThu(t.luc)));l.append(h,el('p','',t.tom));
    if(t.trich)l.append(el('q','',t.trich));
    const r=el('div','ch3');
    r.append(el('span','',`Sửa ${t.anh.join(' và ')}`),nut(cuR?'btn-outline':'btn-soft',cuR?'Để lại vào lưu ý':'Đã xử lý',()=>lamOps([{id:c.id,thu:t.k,doc:cuR?0:1}],cuR?'Đã để lại lưu ý':'Đã xử lý lưu ý: '+t.loai.toLowerCase())));
    if(laPhu())r.lastChild.remove();
    l.append(r);return l;
  };
  ds.filter(t=>moi.includes(t)).forEach(t=>u.append(la(t)));
  if(xemThuCu)cu.forEach(t=>u.append(la(t,1)));
  b.append(u);
  if(cu.length)b.append(nut('btn-link muted',xemThuCu?'Ẩn lưu ý đã xử lý':`Xem ${cu.length} lưu ý đã xử lý`,()=>{xemThuCu=!xemThuCu;ve()}));
  return b;
}

function oZalo(c){
  const l=el('label','nhn zl'),i=el('input','in');
  const s=el('small','',!c.zalo?'Để trống là không theo dõi. Ghi đúng tên hiện trong Zalo.':c.thu?.tt?c.thu.tt:c.thu?.xem?`Đang theo dõi, máy đọc lần cuối ${gioThu(c.thu.xem)}. Máy chỉ đọc, không nhắn.`:'Đã ghi, chờ máy tính đọc lần đầu. Máy chỉ đọc, không nhắn.');
  if(c.zalo&&c.thu?.tt)s.className='qh';
  i.value=c.zalo||'';i.maxLength=80;i.autocomplete='off';i.placeholder='Tên trong danh sách chat';
  i.onchange=()=>{const v=i.value.trim();if(v!=(c.zalo||''))lamOps([{id:c.id,zalo:v}],v?'Sẽ theo dõi chat '+v:'Đã thôi theo dõi Zalo')};
  l.append(el('span','','Tên chat Zalo với khách'),i,s);return l;
}

/* ==================== HOA HỒNG, CHI THEO NHÓM (chỉ chủ app) ==================== */
const VIEC_HH=5,coHH=x=>laChu()&&x.i==VIEC_HH&&x.s!=0&&x.s!=4;
function oHH(c){
  const l=el('label','nhn'),i=el('input','in hh-in');
  i.classList.add('tien');i.inputMode='decimal';i.autocomplete='off';i.placeholder='Gõ 1 hay 1,000,000';i.value=c.hh?vnd(c.hh):'';
  i.onchange=()=>{const v=i.value.trim(),n=v&&v!='0'?docTien(v):0,loi=v&&v!='0'&&loiTien(n);if(loi){i.value=c.hh?vnd(c.hh):'';return baoLui2(loi)}if(n!=(c.hh||0))lamOps([{id:c.id,hh:n}],`Hoa hồng: ${vnd(n)} đ`)};
  l.append(el('span','','Hoa hồng'),i);return l;
}
/* biên bản nghiệm thu: chữ lưu vào sổ, ảnh gửi thẳng lên Drive rồi máy tính chép về thư mục Nghiệm Thu. Vai nào cũng ghi được */
const VIEC_NT=16,coNT=(c,i)=>i==VIEC_NT&&!laTK(c),ntNhap={},ntCho={};let ntId='',ntGui=0;
const ntAnh=c=>ntGui&&ntCho[c.id]?.length?`Đang gửi, còn ${ntCho[c.id].length} hình`:ntCho[c.id]?.length?`Còn ${ntCho[c.id].length} hình chưa gửi được`:c.nta?`Đã gửi ${c.nta} hình`:'Hình đo thực tế số công trình';
function oNT(c){
  const h=el('div','nt'),l=el('label','nhn'),i=el('textarea','in'),r=el('div','nt-anh'),con=!ntGui&&ntCho[c.id]?.length;
  i.maxLength=4000;i.placeholder='Kích thước đo lại, chỗ phải sửa, thoả thuận với khách';i.value=ntNhap[c.id]??c.nt??'';i.dataset.nt=c.id;
  i.oninput=()=>ntNhap[c.id]=i.value;
  /* lưu trễ một nhịp: lưu là vẽ lại cả danh sách, vẽ ngay thì mất cú bấm vào nút bên cạnh */
  i.onchange=()=>setTimeout(()=>{const v=(ntNhap[c.id]??'').trim();if(!(c.id in ntNhap))return;delete ntNhap[c.id];if(v!=(c.nt||''))lamOps([{id:c.id,nt:v}],'Đã ghi biên bản nghiệm thu')},250);
  l.append(el('span','','Biên bản nghiệm thu'),i);
  const b=nut('btn-soft',con?'Gửi lại':'Gửi hình',()=>{if(con)return guiNT(c.id);ntId=c.id;$('#ntf').click()});b.disabled=!!ntGui;
  r.append(el('small','',ntAnh(c)),b);h.append(l,r);return h;
}
$('#ntf').onchange=e=>{const ds=[...e.target.files],id=ntId;e.target.value='';if(!ds.length||!id)return;ntCho[id]=[...(ntCho[id]||[]),...anhMoi(ds,'Nghiệm thu',iso(TD))];guiNT(id)};
async function guiNT(id){
  if(ntGui)return;ntGui=1;let n=0,loi='';const L=ntCho[id];
  try{while(L.length){ve();await guiMotAnh(id,'Nghiệm thu',L[0]);L.shift();n++}}catch(e){loi=nguoi(e)}
  ntGui=0;const c=CT.find(x=>x.id==id);
  if(n&&c)lamOps([{id,nta:(c.nta||0)+n}],'',1);else ve();
  baoLui2(loi?`Còn ${L.length} hình chưa gửi được: ${loi}`:laKhach()?KHONG_LUU:`Đã gửi ${n} hình nghiệm thu`);
}

/* ==================== XEM FILE TRONG THƯ MỤC CÔNG TRÌNH ==================== */
/* máy tính soi thư mục công trình mỗi 5 phút, đổi PDF và ảnh ra JPG rồi ghi vào c.xem. {k,ten,ngay,n: số trang,goc: đuôi file tải về,cho: đang đổi} */
const NUT_CONG={0:'Hồ sơ bổ sung',2:'Xem mặt bằng',4:'Xem ảnh render',5:'Xem báo giá'};
const ngayVN=s=>s?s.split('-').reverse().join('/'):'',kho64=new Map();
function layFile(id,ten){
  const k=id+'/'+ten;
  if(!kho64.has(k)){
    if(kho64.size>80){const [a,b]=kho64.entries().next().value;kho64.delete(a);b.then(x=>URL.revokeObjectURL(x.url)).catch(()=>{})}
    const p=S('xemFile',id,ten).then(t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const b=new Blob([u],{type:/\.jpg$/.test(ten)?'image/jpeg':/\.pdf$/.test(ten)?'application/pdf':'application/octet-stream'});return {url:URL.createObjectURL(b)}});
    p.catch(()=>kho64.delete(k));kho64.set(k,p);
  }
  return kho64.get(k);
}
async function taiVe(c,x,b){
  const t=b.textContent;b.disabled=true;b.textContent='Đang tải';
  try{const f=await layFile(c.id,`${x.k}-goc.${x.goc}`),a=el('a');a.href=f.url;a.download=x.ten;document.body.append(a);a.click();a.remove()}catch(e){baoLui2('Chưa tải được: '+nguoi(e))}
  b.disabled=false;b.textContent=t;
}
const nutXem=(c,x)=>x.n?nut('bx','Xem',()=>moXem(c,x.ten,[ngayVN(x.ngay),x.n>1&&x.n+' trang'].filter(Boolean).join(', '),[...Array(x.n)].map((_,i)=>`${x.k}-${i+1}.jpg`),x)):x.goc?nut('bx','Tải về',e=>taiVe(c,x,e.currentTarget)):null;
const phuXem=x=>x.cho?'Máy tính đang chuẩn bị, chờ vài phút':[ngayVN(x.ngay),x.n>1&&x.n+' trang',!x.n&&!x.goc&&'xem trên máy tính'].filter(Boolean).join(', ');
const chuaSoi=c=>c.xem?'':laKhach()?'Bản xem thử không có file':'Máy tính chưa đọc thư mục công trình này';
function dongFile(c,x,...them){const r=el('div'),b=el('b','',x.ten),n=x.cho?null:nutXem(c,x);b.append(el('small','',phuXem(x)));r.append(b,...them);if(n)r.append(n);return r}
function oXem(c,ten,x,trong){
  const h=el('div','nhn xm'),f=el('div','fl');h.append(el('span','',ten),f);
  f.append(x?dongFile(c,x):el('p','xm0',chuaSoi(c)||trong));return h;
}
function oRender(c){
  const h=el('div','nhn xm'),ds=c.xem?.rd||[];h.append(el('span','','Ảnh render'+(ds.length?`, đợt ${ngayVN(ds[0].ngay)}`:'')));
  const co=ds.filter(x=>x.n);
  if(!co.length){const f=el('div','fl');f.append(el('p','xm0',chuaSoi(c)||(ds.some(x=>x.cho)?'Máy tính đang chuẩn bị ảnh, chờ vài phút':'Chưa có ảnh render trong 2. Phối Cảnh')));h.append(f);return h}
  const g=el('div','xm-luoi');
  co.forEach((x,i)=>{
    const b=nut('','',()=>moXem(c,'Ảnh render',`Đợt ${ngayVN(x.ngay)}, ${co.length} ảnh`,co.map(y=>y.k+'-1.jpg'),null,i)),m=el('img');m.alt=x.ten.replace(/\.\w+$/,'').replace(/^Render_/,'');b.append(m);g.append(b);
    layFile(c.id,x.k+'-t.jpg').then(f=>m.src=f.url).catch(()=>b.classList.add('hong'));
  });
  h.append(g);return h;
}
/* màn xem toàn màn hình: cuộn xem từng trang, chạm để phóng to. Nút Back của điện thoại cũng đóng được */
let xemMat=null,xemTruoc=null;
function moXem(c,ten,phu,ds,x,dau=0){
  const w=$('#xemW'),t=$('#xemB');$('#xemT').textContent=ten;$('#xemP').textContent=phu;t.textContent='';t.classList.remove('to');xemTruoc=document.activeElement;
  const tai=$('#xemTai');tai.hidden=!x?.goc;tai.onclick=()=>taiVe(c,x,tai);
  xemMat?.disconnect();xemMat=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){xemMat.unobserve(e.target);e.target._tai()}}),{root:t,rootMargin:'500px 0px'});
  const o=ds.map((f,i)=>{
    const d=el('div','xt','Đang tải'+(ds.length>1?` ${i+1}/${ds.length}`:''));
    d._tai=()=>layFile(c.id,f).then(r=>{const m=el('img');m.alt=`${ten}, ${i+1}`;m.onload=()=>{d.textContent='';d.classList.add('co');d.append(m)};m.src=r.url}).catch(e=>{d.textContent='';d.append(el('span','','Chưa tải được: '+nguoi(e)),nut('btn-soft','Tải lại',()=>{d.textContent='Đang tải';d._tai()}))});
    t.append(d);return d;
  });
  w.hidden=false;document.body.classList.add('dang-xem');history.pushState({xem:1},'');t.scrollTop=dau?o[dau].offsetTop-t.offsetTop:0;t.scrollLeft=0;o.forEach(d=>xemMat.observe(d));$('#xemX').focus({preventScroll:true});
}
function dongXem(){const w=$('#xemW');if(w.hidden)return;w.hidden=true;xemMat?.disconnect();$('#xemB').textContent='';document.body.classList.remove('dang-xem');xemTruoc?.isConnected&&xemTruoc.focus({preventScroll:true})}
addEventListener('popstate',dongXem);$('#xemX').onclick=()=>history.back();
addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('#xemW').hidden)history.back()});
$('#xemB').onclick=e=>{
  if(e.target.tagName!='IMG')return;const t=$('#xemB'),r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,b=t.getBoundingClientRect();
  t.classList.toggle('to');const s=e.target.getBoundingClientRect();t.scrollLeft+=s.left+s.width*x-b.left-b.width/2;t.scrollTop+=s.top+s.height*y-b.top-b.height/2;
};

/* ==================== HỒ SƠ BỔ SUNG (việc Gặp khách) ==================== */
/* file gửi lên Drive trước, xong mới ghi lệnh; máy tính chép vào thư mục công trình, thay thì file cũ vào Thùng rác của máy */
const LOAI_HS=['PDF','CAD','Số đo','Hiện trạng','Chỉ giới xây dựng','Ảnh mẫu'],hsCho={},cnNhap={},hsMo=new Set;let hsGui=0,hsChon=null;
const maLenh=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6).padEnd(4,'0');
/* dòng CAD: bản PDF mới nhất xuất từ CAD, tên chuẩn "2D.CAD - ….pdf", cùng file với Chốt mặt bằng. Chỉ xem, không hiện .dwg */
function dongCAD(c){
  const x=c.xem?.mb,r=el('div','cad'),b=el('b','','CAD'),n=x&&!x.cho&&nutXem(c,x);
  b.append(el('small','',x?x.ten:c.xem||laKhach()?'Chưa có file':'Chưa đọc'));if(x)b.append(el('small','',phuXem(x)));
  r.append(b);if(n)r.append(n);return r;
}
function oHS(c){
  const h=el('div','nhn xm hs'),f=el('div','fl'),lenh=(c.hs||[]).filter(l=>l.loai),dg=hsCho[c.id]||[];
  h.append(el('span','','Hồ sơ liên quan'),f);if(!c.xem&&!laKhach())f.append(el('p','xm0',chuaSoi(c)));
  LOAI_HS.forEach(loai=>{
    if(loai=='CAD')return f.append(dongCAD(c));
    const co=(c.xem?.hs||[]).filter(x=>x.loai==loai),cho=lenh.filter(l=>l.loai==loai),gui=dg.filter(x=>x.loai==loai),so=co.length+cho.filter(l=>!l.cu).length,g=el('div','hs-n'),r=el('div','hs-d'),b=el('b','',tenLoai(loai));
    b.append(el('small','',so?so+' file':c.xem||laKhach()?'Chưa có file':'Chưa đọc'));r.append(b);
    if(!laPhu())r.append(nut('bx',so?'Thêm file':'Chọn file',()=>chonHS(c.id,loai)));
    g.append(r);
    const u=el('ul'),mo=hsMo.has(c.id+loai);
    (mo?co:co.slice(0,3)).forEach(x=>{
      const l=el('li'),thay=cho.find(y=>y.cu==x.ten),t=el('span','',x.ten);t.append(el('small','',thay?'Sẽ thay bằng '+thay.ten:phuXem(x)));l.append(t);
      const n=x.cho?null:nutXem(c,x);if(n){n.className='btn-outline';l.append(n)}
      if(!laPhu()&&!thay)l.append(nut('btn-outline','Thay',()=>chonHS(c.id,loai,x.ten)));
      u.append(l);
    });
    if(co.length>3){const l=el('li','het');l.append(nut('btn-link muted',mo?'Thu gọn':`Xem cả ${co.length} file`,()=>{mo?hsMo.delete(c.id+loai):hsMo.add(c.id+loai);ve()}));u.append(l)}
    cho.forEach(y=>{const l=el('li'),t=el('span','',y.ten);t.append(el('small','cho','Đã gửi, chờ máy tính chép vào thư mục'));l.append(t);if(!laPhu())l.append(nut('btn-outline','Bỏ',()=>lamOps([{id:c.id,hsBo:y.k}],'Đã bỏ '+y.ten,1)));u.append(l)});
    gui.forEach(y=>{const l=el('li'),t=el('span','',y.ten);t.append(el('small',y.loi?'loi':'cho',y.loi||(y.dang?'Đang gửi':'Chờ gửi')));l.append(t);if(y.loi)l.append(nut('btn-outline','Gửi lại',()=>{dg.forEach(z=>delete z.loi);guiHS(c.id)}),nut('btn-outline','Bỏ',()=>{hsCho[c.id]=dg.filter(z=>z!=y);ve()}));u.append(l)});
    if(u.children.length)g.append(u);f.append(g);
  });
  const cho=(c.hs||[]).find(l=>'cn' in l),cu=cho?cho.cn:c.xem?.cn||'',l=el(laPhu()?'div':'label','nhn');l.append(el('span','','Nhu cầu công năng'));
  if(laPhu())l.append(el('p','xm0 chu',cu||'Chưa ghi'));
  else{
    const i=el('textarea','in');i.maxLength=4000;i.placeholder='Khách cần gì ở từng phòng, thói quen sinh hoạt, đồ phải chừa chỗ';i.value=cnNhap[c.id]??cu;i.dataset.nt='cn-'+c.id;
    i.oninput=()=>cnNhap[c.id]=i.value;
    i.onchange=()=>setTimeout(()=>{if(!(c.id in cnNhap))return;const v=cnNhap[c.id].trim();delete cnNhap[c.id];if(v!=cu)lamOps([{id:c.id,hs:{k:maLenh(),cn:v}}],'',1),baoLui2(laKhach()?KHONG_LUU:'Đã ghi nhu cầu công năng')},250);
    l.append(i);if(cho)l.append(el('small','','Đã ghi, chờ máy tính chép vào Phieu.CT'));
  }
  const k=el('div','hs-k');k.append(h,l);return k;
}
function chonHS(id,loai,cu){hsChon={id,loai,cu};const n=$('#hsf');n.accept=nhanLoai(loai);n.multiple=!cu;n.click()}
$('#hsf').onchange=e=>{
  const ds=[...e.target.files],{id,loai,cu}=hsChon||{};e.target.value='';if(!ds.length||!id)return;
  const to=ds.filter(f=>f.size>MAX),ok=ds.filter(f=>f.size&&f.size<=MAX);
  hsCho[id]=[...(hsCho[id]||[]),...ok.map(f=>{const t=tenSach(f.name),i=t.lastIndexOf('.');return {k:maLenh(),loai,cu,f,ten:i>0?t.slice(0,i).slice(0,90).trimEnd()+t.slice(i):t.slice(0,90).trimEnd()}})];
  if(to.length)baoLui2('Quá 35 MB, chép bằng máy tính: '+to.map(f=>f.name).join(', '));
  guiHS(id);
};
async function guiHS(id){
  if(hsGui)return;hsGui=1;let n=0,x;
  try{
    while((x=(hsCho[id]||[])[0])){
      x.dang=1;ve();
      if(await S('guiFile',id,x.loai,x.k+' '+x.ten,x.f.type,await b64(x.f))!==x.f.size)throw new Error('file lên thiếu');
      hsCho[id].shift();n++;lamOps([{id,hs:{k:x.k,loai:x.loai,ten:x.ten,size:x.f.size,...(x.cu?{cu:x.cu}:{})}}],'',1);
    }
  }catch(e){x.dang=0;x.loi='Chưa gửi được: '+nguoi(e)}
  hsGui=0;ve();if(n)baoLui2(laKhach()?KHONG_LUU:`Đã gửi ${n} file, máy tính sẽ chép vào thư mục`);
  const con=Object.keys(hsCho).find(k=>hsCho[k].length&&!hsCho[k].some(y=>y.loi));if(con)guiHS(con);
}

/* ==================== ĐƠN THIẾT KẾ LÊN THI CÔNG (chỉ chủ app) ==================== */
function oLen(c){
  const h=el('div','len');
  h.append(nut('btn-soft','Khách chốt thi công',()=>{mo=c.id;viec=null;lamOps([{id:c.id,len:1}],'Đã chuyển sang thi công: '+tenCT(c))}),el('small','',`Mở đủ 17 việc, ${RIENG.congSu||'cộng sự'} bắt đầu thấy công trình. Phí thiết kế đã thu để riêng, chỉ mình bạn thấy.`));
  return h;
}

/* ==================== GỬI ẢNH (hoá đơn, nghiệm thu) ==================== */
/* thu ảnh về cạnh dài 2400 cho gửi nhanh ngoài công trình, chữ trên hoá đơn vẫn đọc rõ; ảnh gốc vẫn nằm trong điện thoại */
async function thuAnh(f){
  try{
    const b=await createImageBitmap(f),t=Math.min(1,2400/Math.max(b.width,b.height)),k=document.createElement('canvas');
    if(t==1&&f.size<15e5&&/jpe?g|png|webp/.test(f.type)){b.close();return f}
    k.width=Math.round(b.width*t);k.height=Math.round(b.height*t);k.getContext('2d').drawImage(b,0,0,k.width,k.height);b.close();
    return await new Promise(ok=>k.toBlob(x=>ok(x||f),'image/jpeg',.86));
  }catch{return f}
}
let soAnh=0;
const anhMoi=(ds,nhan,ngay)=>{const n=new Date(),g=f2(n.getHours())+f2(n.getMinutes())+f2(n.getSeconds());return ds.map(f=>({f,ten:tenSach(`${ngay.replaceAll('-','.')} - ${nhan} - ${g}-${++soAnh}`),xong:false}))};
async function guiMotAnh(id,loai,x){
  if(x.xong)return;
  x.b??=await thuAnh(x.f);if(x.b.size>MAX)throw new Error('ảnh quá 35 MB');
  const d=x.b.type=='image/jpeg'?'.jpg':(x.b.name?.match(/\.\w{2,5}$/)?.[0]||'.jpg').toLowerCase();
  if(await S('guiAnh',id,loai,x.ten+d,x.b.type,await b64(x.b))!==x.b.size)throw new Error('ảnh lên thiếu');
  x.xong=true;
}

/* tiền thực chi: khoản trên app (trừ tiền đưa ứng) + dòng Chi phí thi công gõ trong Excel. Trên là từng khoản theo ngày, dưới là cộng theo nhóm */
function chiNhom(c){
  const cs=RIENG.congSu||'Cộng sự',tong={},ds=[];let all=0,phu=0,ung=0;
  const cong=(m,so,ai,ngay,ten)=>{const k=TEN_CHI.includes(m)?m:'';tong[k]=(tong[k]||0)+so;all+=so;if(ai)phu+=so;ds.push({ngay,so,ai:ai?cs:'PnH',ten:ten||TEN[k]||'Chưa chọn loại'})};
  (c.tien||[]).filter(x=>x.l=='ra'&&!x.tk).forEach(x=>x.m=='ung'?ung+=x.so:cong(x.m,x.so,x.p,x.ngay,x.m=='K'&&x.muc?[x.muc,x.ghi].filter(Boolean).join(' - '):x.ghi));
  (c.xlchi||[]).forEach(x=>cong(x.m,x.so,x.phu,x.ngay,x.muc));
  const b=el('section','cn');b.append(el('h4','','Chi theo nhóm'));
  const u=el('ul'),dong=(n,v,k)=>{const l=el('li',k);l.append(el('span','',n),el('b','',vnd(v)));u.append(l)};
  [...TEN_CHI,''].forEach(k=>tong[k]&&dong(k?TEN[k]:'Chưa chọn loại',tong[k]));
  if(all)dong('Đã chi',all,'t');
  b.append(u);
  if(!all)b.append(el('p','','Chưa ghi khoản chi nào.'));
  if(ung||phu)b.append(el('p','',`Đã đưa ${cs} ứng ${vnd(ung)}, ${cs} đã chi ${vnd(phu)}.`));
  const khung=el('div','cnw');
  if(ds.length){
    const ct=el('section','cn ct'),v=el('ul');
    ds.sort((a,b)=>(a.ngay||'9')<(b.ngay||'9')?-1:(a.ngay||'9')>(b.ngay||'9')?1:0).forEach(x=>{const l=el('li');l.append(el('time','',x.ngay?dm(LICH.so(x.ngay)):'Chưa ghi'),el('span','ten',x.ten),el('span','ai',x.ai),el('b','',vnd(x.so)));v.append(l)});
    ct.append(el('h4','','Chi tiết chi'),v);khung.append(ct);
  }
  khung.append(b);return khung;
}

function suaViec(c,x){
  const p=el('div','sv');
  if(x.s!=4)p.append(oNgay(x.s==1?'Đã xong ngày':'Xong ngày khác',x.s==1?c.xong[x.i]:'',(v,i)=>{
    if(!v)return;
    if(v>iso(TD)){i.value='';return baoLui2('Ngày xong không thể sau hôm nay')}
    x.s==1?lamOps([{id:c.id,viec:x.i,xong:v}],`${x.n}: xong ngày ${v.split('-').reverse().slice(0,2).join('/')}`):danh(c,x.i,v);
  },iso(TD)));
  if(x.d&&x.s!=1&&x.s!=4&&!laPhu()){
    const r=el('div','bd'),dat=n=>lamOps([{id:c.id,viec:x.i,so:n}],`${x.n}: ${n} ngày`);
    const a=nut('','−',()=>dat(x.d-1)),b=nut('','+',()=>dat(x.d+1));
    a.disabled=x.d<=1;b.disabled=x.d>=90;a.setAttribute('aria-label','Bớt một ngày');b.setAttribute('aria-label','Thêm một ngày');
    r.append(el('span','','Làm trong'),a,el('b','',`${x.d} ngày`),b);p.append(r);
  }
  if(x.i==0)p.append(oHS(c));
  if(x.i==2)p.append(oXem(c,'Mặt bằng',c.xem?.mb,'Chưa có PDF mặt bằng trong thư mục công trình'));
  if(x.i==4)p.append(oRender(c));
  if(x.i==VIEC_HH){const h=oXem(c,'Báo giá gửi khách',c.xem?.bg,'Chưa có PDF báo giá trong thư mục công trình');if(laChu()&&c.ptk&&c.xem?.bg?.rieng)h.append(el('small','',`${RIENG.congSu||'Cộng sự'} chưa thấy file này vì có từ lúc còn là đơn thiết kế. Xuất lại PDF báo giá thi công thì thấy.`));p.append(h)}
  if(coHH(x))p.append(oHH(c));
  if(coNT(c,x.i))p.append(oNT(c));
  if(x.i&&x.i<LICH.cuoi(c)&&!laPhu())p.append(nut('btn-link muted',x.s==4?'Công trình này có việc này':'Công trình này không có việc này',()=>lamOps([{id:c.id,viec:x.i,bo:x.s==4?0:1}],x.s==4?`Đã thêm lại: ${x.n}`:`Bỏ khỏi lịch: ${x.n}`)));
  return p;
}

/* hai nhóm Thi công, Chỉ thiết kế. Chỉ có một loại thì khỏi ghi tên nhóm */
function theoNhom(ds,lay,f){
  const tk=ds.filter(x=>laTK(lay(x))),tc=ds.filter(x=>!laTK(lay(x)));
  if(!tk.length)return f('',tc);
  if(tc.length)f('Thi công',tc);f('Chỉ thiết kế',tk);
}
function ve(){
  const u=$('#pj');if(!CT)return;h2c.remove();
  const go=document.activeElement?.dataset.nt,cho=go&&[document.activeElement.selectionStart,document.activeElement.selectionEnd];
  const ds=CT.map(c=>({c,L:lich(c,TD)})),lam=ds.filter(x=>!x.c.dung&&!x.L.het).sort((a,b)=>{const t=x=>Math.max(0,...x.L.co.map(y=>y.l));return t(b)-t(a)||a.L.du-b.L.du}),cu=ds.filter(x=>x.c.dung||x.L.het);
  const tongThu=lam.reduce((s,x)=>s+thuMoi(x.c).length,0);
  $('#tdSum').textContent=lam.length?`${lam.length} công trình đang chạy${tongThu?` · ${tongThu} lưu ý của khách`:''}`:'Chưa có công trình nào đang chạy.';
  u.textContent='';
  if(!lam.length)u.append(el('p','empty-box','Chưa có công trình nào đang làm. Lưu phiếu ở mục Tạo mới là công trình hiện ở đây.'));
  theoNhom(lam,x=>x.c,(t,a)=>{if(t)u.append(el('h2','nhom',t));a.forEach(x=>u.append(the(x.c)))});
  const o=$('#cu');o.hidden=!cu.length;
  o.querySelector('summary').textContent=`Đã xong, đã dừng (${cu.length})`;
  const l=o.querySelector('ul');l.textContent='';
  theoNhom(cu,x=>x.c,(t,a)=>{if(t)l.append(el('li','nhom',t));a.forEach(({c,L})=>{
    const i=el('li',c.dung?'':'xong');
    const ten=el('b','',tenCT(c)),mota=el('span','',c.dung?`Dừng ngày ${dm(LICH.so(c.dung))}, xong ${L.xong} trên ${L.tong} việc`:`${laTK(c)?'Đơn thiết kế, giao hồ sơ':'Nghiệm thu'} ngày ${dm(L.du)}`);
    if(laChu()||coNT(c,VIEC_NT)){const h=nut('cu-head','',()=>{moCu=moCu==c.id?null:c.id;ve()});h.setAttribute('aria-expanded',moCu==c.id);h.append(ten,mota);i.append(h);if(moCu==c.id){if(coNT(c,VIEC_NT))i.append(oNT(c));if(laChu()){if(laTK(c)&&!c.dung)i.append(oLen(c));i.append(oHH(c),chiNhom(c))}}}else i.append(ten,mota);
    if(!(laPhu()&&c.dung))i.append(nut('btn-link',c.dung?'Theo dõi lại':laTK(c)?'Mở lại bước cuối':'Mở lại bước nghiệm thu',()=>lamOps([c.dung?{id:c.id,dung:''}:{id:c.id,viec:LICH.cuoi(c),xong:''}],'Đã mở lại '+tenCT(c))));
    l.append(i);
  })});
  const cur=lam.find(x=>x.c.id==mo);
  if(cur){
    C2??=GlassTower(h2c,{
      mode:'detail',
      onStage:g=>chonBay(loc===g?null:g),
      onTask:x=>{
        viec=x.i;loc=null;ve();
        requestAnimationFrame(()=>{const row=document.querySelector(`.pj.mo .vl>li[data-viec="${x.i}"]`);row&&row.scrollIntoView({block:'center',behavior:RMO?'auto':'smooth'})});
      },
      onMail:denThu
    });
    C2.set({id:cur.c.id,name:tenCT(cur.c),don:cur.c.don,t:cur.L.t,co:cur.L.co,k:cur.L.xong,tong:cur.L.tong,du:cur.L.du,thu:thuMoi(cur.c).length});
    chonBay(loc);
  }
  if(go){const i=$(`textarea[data-nt="${go}"]`);if(i){i.focus({preventScroll:true});i.setSelectionRange(...cho)}} // đang gõ biên bản mà danh sách vẽ lại
}

const veHet=()=>{
  if(CT){const tabTD=$('.nav-tab[data-muc="2"]');tabTD&&tabTD.classList.toggle('co',CT.some(c=>!c.dung&&thuMoi(c).length))}
  $('#s1').hidden||ve();$('#s2').hidden||veTQ();$('#s3').hidden||veLN();
};

let napTD=false;
async function moTD(){
  if(napTD)return;if(!layKhoa()){moGhep('');return}
  if(laKhach()&&CT){veHet();return} // khách: tải lại là mất các thao tác đang bấm thử
  napTD=true;const nb=b=>$$('.lt').forEach(x=>x.disabled=b);nb(true);
  if(!CT)luuTT('Đang tải công trình');
  try{
    if(cho.length)await gui();
    const r=await S('moTienDo');cho.forEach(o=>apOp(r.find(x=>x.id==o.id),o));CT=laKhach()?[...khThem,...r]:r;veHet();
    if(!cho.length)luuTT('');
  }catch(e){if(layKhoa())luuTT('Chưa tải được tiến độ: '+nguoi(e)+'. Bấm Làm mới để thử lại.',1)}
  nb(false);napTD=false;
}
$$('.lt').forEach(b=>b.onclick=moTD);

function muc(i,dau){
  if(laPhu()&&i==1)i=0;
  $$('.nav-tab').forEach(b=>{if(+b.dataset.muc==i)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  $('#s2').hidden=i!=0;$('#s0').hidden=i!=1;$('#s1').hidden=i!=2;$('#s3').hidden=i!=3;
  $('#tdl').hidden=i==1;$('#tl').hidden=$('#thuGon').hidden=true;
  try{localStorage.setItem(MK,i)}catch{}
  if(!dau)scrollTo(0,0);
  if(i!=1){veHet();moTD()}
}
$$('.nav-tab').forEach(b=>b.onclick=()=>muc(+b.dataset.muc));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('#s0').hidden){TD=homNay();moTD()}});

/* ==================== BIÊN ĐỘ LỢI NHUẬN — LUMINOUS WAVE CHART & TWIN MINI SPARKLINES ==================== */
let chonLN=null,namLN=null;
const bd1=n=>n.toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1}).replace('-','−');
function soLN(c){const L=lich(c,TD),V=cong2(c,'vao'),C=cong2(c,'ra'),R=c.hd||V,H=laChu()&&c.hh||0,ng=c.xong[LICH.cuoi(c)]||iso(L.du);return {c,L,V,C,R,H,lai:R-C,m:R?(R-C)/R*100:0,m2:R+H?(R-C+H)/(R+H)*100:0,ten:`${c.loai} ${c.viTri}`,nam:ng.slice(0,4),thang:+ng.slice(5,7)}}

/* đơn thiết kế đã lên thi công: phí thiết kế thành một dòng riêng ở nhóm Chỉ thiết kế, không lẫn vào lãi thi công */
const dongTK=c=>{const t=(c.tien||[]).filter(x=>x.tk);if(!c.ptk||!t.length)return [];return [{...c,id:c.id+'~tk',goc:c.id,don:'thietke',dung:'',hh:0,hd:0,bo:{},xong:Object.fromEntries([0,1,2,3,4,5].map(i=>[i,c.ptk.ngay])),tien:t.map(({tk,...x})=>x)}]};
/* tỉ lệ chốt: công trình nhận trong năm (theo ngày nhận, cả đơn thiết kế và đơn chưa xong), tới thi công là đã ký hợp đồng trở đi.
   Cộng sự không thấy đơn thiết kế nên không hiện, số sẽ sai */
function veTL(nam,tren){
  const h=$('#lnTL'),ds=laPhu()?[]:CT.filter(c=>(c.ngayNhan||'').slice(0,4)==nam),tc=ds.filter(c=>!laTK(c)&&Object.keys(c.xong||{}).some(i=>+i>=6&&c.xong[i])).length;
  h.hidden=!ds.length;h.textContent='';if(!ds.length)return;
  [['Tổng số công trình '+nam,ds.length],['Số công trình được thi công',tc],['Tỉ lệ',bd1(tc/ds.length*100).replace(/,0$/,'')+'%']].forEach(([t,s])=>{const d=el('div');d.append(el('dt','',t),el('dd','',s));h.append(d)});
  tren?$('#lnd').before(h):$('#s3 .ln-grid').before(h);
}
function veLN(){
  if(!CT)return;
  const ds=[...CT,...CT.flatMap(dongTK)].map(soLN),xg=ds.filter(x=>x.L.het&&!x.c.dung),dt=x=>x.R>0&&(x.C>0||laTK(x.c)),du=xg.filter(dt);
  const thieu=[...xg.filter(x=>!dt(x)),...ds.filter(x=>x.c.dung&&(x.V||x.C))];
  const lam=ds.filter(x=>!x.L.het&&!x.c.dung&&(x.V||x.C||x.c.hd));
  const ns=[...new Set(du.map(x=>x.nam))].sort().reverse();
  if(!ns.includes(namLN))namLN=ns[0];
  const N=$('#lnam');N.hidden=ns.length<2;N.textContent='';
  ns.forEach(n=>{const l=nhan('lnnam',false,n);l.firstChild.checked=n==namLN;l.firstChild.onchange=()=>{namLN=n;chonLN=null;veLN()};l.lastChild.textContent='Năm '+n;N.append(l)});
  const D1=du.filter(x=>x.nam==namLN).sort((a,b)=>a.L.du-b.L.du);
  veTL(namLN||iso(TD).slice(0,4),D1.length);
  $('#ln').hidden=$('#lnHero').hidden=!D1.length;$('#lnr').hidden=!!D1.length;
  if(D1.length){
    const R=D1.reduce((s,x)=>s+x.R,0),C=D1.reduce((s,x)=>s+x.C,0),lai=R-C,p=$('#mp'),t=$('#mt');
    const H=D1.reduce((s,x)=>s+x.H,0);
    p.textContent=bd1(lai/R*100);p.append(el('small','','%'));p.classList.toggle('am',lai<0);
    if(H)p.append(el('small','hh','+ '+vnd(H)));
    $('#lnTrang').hidden=!H;
    $('#lnHero').classList.toggle('is-late',lai<0);
    $('#lnHero').classList.toggle('is-done',lai>=0);
    t.textContent='';
    t.append(lai<0?'Lỗ ':'Lãi ',el('b','',vnd(Math.abs(lai))+' đ'),` trên ${vnd(R)} đ doanh thu, ${D1.length} công trình.`);
    $('#lnNote').textContent='Tiền lãi từng công trình đã xong, nét đứt là mức trung bình.'+(D1.length>GAN?' Kéo ngang để xem hết.':'');
    veCot(D1);
    veMiniLN(D1,R,lai);
    const u=$('#lnd');u.textContent='';
    theoNhom(D1,x=>x.c,(t,a)=>{if(t)u.append(el('li','nhom',t));a.forEach(x=>{
      const isMo=chonLN==x.c.id,l=el('li',isMo?'on':''),b=nut('','',()=>bamLN(x.c.id)),s=el('span');b.dataset.so=D1.indexOf(x)+1;const nr=el('span','ln-nums');
      b.setAttribute('aria-expanded',isMo);
      s.append(el('b','',tenCT(x.c)),el('small','',`Thu ${vnd(x.R)}, chi ${vnd(x.C)}`));
      nr.append(el('strong',x.lai<0?'am':'',(x.lai>0?'+':'')+vnd(x.lai)));
      if(x.H){const e=el('em','','+'+vnd(x.H));e.title='Hoa hồng';nr.append(e)}
      nr.append(el('i',(x.H?x.m2:x.m)<0?'am':'',bd1(x.H?x.m2:x.m)+'%'));
      b.append(s,nr);
      l.append(b);if(isMo)l.append(ctLN(x));u.append(l);
    })});
  }
  dsLN($('#lnt'),thieu,x=>x.c.dung?`Đã dừng. Vào ${vnd(x.V)}, ra ${vnd(x.C)} đ`:(laTK(x.c)?'Đã giao hồ sơ, còn thiếu ':'Đã nghiệm thu, còn thiếu ')+[!x.R&&(laTK(x.c)?'phí thiết kế':'giá trị hợp đồng'),!x.C&&!laTK(x.c)&&'tiền ra'].filter(Boolean).join(' và '),x=>!x.c.dung);
  dsLN($('#lnl'),lam,x=>x.R?`Đã chi ${vnd(x.C)} trên ${vnd(x.R)} đ ${x.c.hd?'hợp đồng':'khách đã đưa'}`:`Đã chi ${vnd(x.C)} đ, chưa ghi giá trị hợp đồng`,()=>true,1);
}

function dsLN(s,a,chu,ghi,thanh){
  s.hidden=!a.length;const u=s.querySelector('ul');u.textContent='';
  theoNhom(a,x=>x.c,(t,a)=>{if(t)u.append(el('li','nhom',t));a.forEach(x=>{
    const l=el('li'),d=el('div');
    d.append(el('b','',tenCT(x.c)),el('small',thanh&&x.R&&x.C>x.R?'am':'',chu(x)+(thanh&&x.R&&x.C>x.R?`, vượt ${vnd(x.C-x.R)} đ`:'')));
    l.append(d);
    if(ghi(x))l.append(nut('btn-soft','Ghi tiền',()=>{chonCT=x.c.id;moTien()}));
    if(thanh&&x.R){const i=el('i'),j=el('i');j.style.width=Math.min(100,x.C/x.R*100)+'%';if(x.C>x.R)j.className='am';i.append(j);l.append(i)}
    u.append(l);
  })});
}
const bamLN=id=>{chonLN=chonLN==id?null:id;veLN()};

function ctLN(x){
  const d=el('div','lnc'),no=x.c.hd?x.c.hd-x.V:0;
  if(x.c.goc){d.append(el('p','',`Phí thiết kế đã thu trước khi lên thi công ngày ${ngayVN(x.c.ptk.ngay)}. Sửa ở danh sách khoản tiền trong Tổng quan.`));return d}
  if(laPhu()){d.append(el('p','',`Thu ${vnd(x.R)} đ, chi ${vnd(x.C)} đ.`));return d}
  if(no)d.append(el('p',no>0?'no':'',no>0?`Khách còn thiếu ${vnd(no)} đ. Lãi ở trên tính như đã thu đủ.`:`Đã thu hơn giá trị hợp đồng ${vnd(-no)} đ. Có phát sinh thì sửa số dưới.`));
  if(!x.c.hd)d.append(el('p','','Chưa ghi giá trị hợp đồng, đang lấy tiền khách đã đưa làm doanh thu.'));
  const l=el('label','nhn'),i=el('input','in'),e=el('p','gb'),r=el('div','hg');
  l.append(el('span','','Giá trị quyết toán (VNĐ hoặc triệu)'),i);
  i.classList.add('tien');i.inputMode='decimal';i.autocomplete='off';i.value=x.c.hd?vnd(x.c.hd):'';
  e.setAttribute('role','alert');
  r.append(l,nut('btn-primary accent','Lưu',()=>{
    const n=docTien(i.value),loi=loiTien(n);
    if(loi)return e.textContent=loi+'.';
    if(n==x.c.hd)return bamLN(x.c.id);
    lamOps([{id:x.c.id,hd:n}],`Giá trị quyết toán: ${vnd(n)} đ`);
  }));
  d.append(r,e);return d;
}

/* Compact Luminous Gradient Area-Curve with Fine Vertical Drop-Lines (Image #1 top chart!)
   Trục là tiền lãi, vẽ hết công trình của năm, một màn GAN cái; số thứ tự dưới chân khớp danh sách bên dưới */
const GAN=10,gon=n=>(Math.abs(n)<1e7?(Math.round(n/1e5)/10).toLocaleString('vi-VN'):Math.round(n/1e6)+'').replace('-','−')+'tr';
/* hạng nhất: ba chấm sáng lấp lánh quanh vương miện. LO: hình công trình lỗ, gốc toạ độ ở giữa */
const SAO=[[-9.5,-10,2.6,0],[9.5,-12.5,3,.5],[3.4,-3.4,2,.9]].map(([x,y,r,t])=>`<path class="sao" style="animation-delay:${t}s" d="M${x} ${y-r}L${x+r*.28} ${y-r*.28}L${x+r} ${y}L${x+r*.28} ${y+r*.28}L${x} ${y+r}L${x-r*.28} ${y+r*.28}L${x-r} ${y}L${x-r*.28} ${y-r*.28}Z"/>`).join('');
const LO='<g class="bay"><path class="canh" d="M-5 0Q-11-1.5-10.5-6Q-6.5-5.5-4-2.5Z"/><path class="canh" d="M5 0Q11-1.5 10.5-6Q6.5-5.5 4-2.5Z"/><rect x="-6" y="-3" width="12" height="7.6" rx="1.6"/><circle cy=".8" r="1.9"/></g>';
function veCot(D1){
  const A=D1,dau=0,tb=A.reduce((s,x)=>s+x.lai,0)/A.length;
  /* cột số tiền bên trái đứng yên, phần đường bên phải kéo ngang khi quá GAN công trình */
  const s=$('#amp'),h=$('#ampS'),rong=h.clientWidth;if(!rong)return;
  const coHoa=A.some(x=>x.H),padL=14,padR=22,padT=34,padB=34,dai=A.length>GAN;
  const W=dai?Math.round(padL+padR+(rong-padL-padR)/(GAN-1)*(A.length-1)):Math.max(240,rong);
  s.style.width=W+'px';h.classList.toggle('keo',dai);

  const vals=A.flatMap(x=>coHoa?[x.lai,x.lai+x.H]:[x.lai]);
  const maxV=Math.max(1e6,...vals),minV=Math.min(0,...vals);
  /* bậc chẵn: 1, 2, 5, 10, 20, 50 triệu */
  const tho=(maxV-minV)/3,mu=10**Math.floor(Math.log10(tho)),bac=[1,2,5,10].find(k=>k*mu>=tho)*mu;
  const plotW=W-padL-padR,hi=Math.ceil(maxV/bac)*bac,LAI=144,duoi=42; // LAI: chiều cao dành cho phần lãi; duoi: chỗ cho hình công trình lỗ và số tiền nằm dưới điểm
  let lo=Math.floor(minV/bac)*bac;if(minV<0&&(minV-lo)/(hi-lo)*LAI<duoi)lo=(minV-duoi/LAI*hi)/(1-duoi/LAI);
  /* doanh thu và lãi chung một thang, chung gốc 0: độ dốc đường lãi giữ theo LAI, doanh thu lớn thì biểu đồ cao lên theo.
     Quá CAO thì ép cả thang lại cho khỏi dài vô tận */
  const CAO=600,dinh=Math.max(hi,...A.map(x=>x.R));let tyle=LAI/(hi-lo);
  if((dinh-lo)*tyle>CAO){tyle=minV<0?(CAO-duoi)/(dinh-minV):CAO/(dinh-lo);if(minV<0)lo=minV-duoi/tyle}
  let vach=bac;while(vach*tyle<30){const m=10**Math.floor(Math.log10(vach)+1e-9);vach={1:2,2:5,5:10}[Math.round(vach/m)]*m} // mốc 1, 2, 5, 10… cách nhau tối thiểu 30px
  const H=Math.round(padT+(dinh-lo)*tyle+padB),Y=v=>padT+(dinh-v)*tyle;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);$('#ampY').setAttribute('viewBox',`0 0 38 ${H}`);s.style.height=$('#ampY').style.height=H+'px';
  const X=i=>A.length==1?padL+plotW/2:padL+plotW*(i/(A.length-1));
  const y0=Y(0),yBase=H-padB;
  /* nhiều công trình thì chấm sát nhau: chỉ ghi % ở điểm cao nhất, thấp nhất, cuối và điểm đang chọn; số thứ tự ghi cách quãng */
  const buoc=A.length>1?plotW/(A.length-1):plotW,day=buoc<40,moi=Math.max(1,Math.ceil(28/buoc)),iSel=A.findIndex(x=>x.c.id==chonLN);
  const ms=A.map(x=>x.lai),hang=ms.map((_,i)=>i).filter(i=>ms[i]>0).sort((a,b)=>ms[b]-ms[a]).slice(0,3),ghiPct=new Set(iSel<0?[...hang,ms.indexOf(Math.min(...ms)),A.length-1]:[iSel]);
  const ghiSo=i=>!day||i==iSel||((A.length-1-i)%moi==0&&(iSel<0||Math.abs(i-iSel)>=moi));
  const rHit=Math.min(48,Math.max(8,buoc));

  const pts=A.map((x,i)=>[X(i),Y(x.lai)]);
  const lineD=pts.length>1?mono(pts):`M${padL} ${pts[0][1]}L${W-padR} ${pts[0][1]}`;
  const pts2=A.map((x,i)=>[X(i),Y(x.lai+x.H)]),line2=!coHoa?'':pts2.length>1?mono(pts2):`M${padL} ${pts2[0][1]}L${W-padR} ${pts2[0][1]}`;
  const areaD=pts.length>1?`${lineD}L${pts[pts.length-1][0]} ${yBase}L${pts[0][0]} ${yBase}Z`:`M${padL} ${pts[0][1]}L${W-padR} ${pts[0][1]}V${yBase}H${padL}Z`;

  /* doanh thu (giá trị quyết toán): cột mờ đứng sau đường lãi, mỗi công trình một cột. Chỉ ghi số ở công trình doanh thu cao nhất
     hoặc công trình đang chọn; sát số tiền lãi thì đẩy lên trên cho khỏi chồng chữ */
  const dtMax=Math.max(...A.map(x=>x.R)),iDT=iSel>=0?iSel:A.findIndex(x=>x.R==dtMax),rc=Math.min(22,Math.max(8,Math.round(buoc*.52))),dx=X(iDT),dyS=Math.min(Y(A[iDT].R)-8,A[iDT].lai<0?1e9:pts[iDT][1]-(hang.includes(iDT)?41:26));
  const nenDT=A.map((x,i)=>{const c=y0-Y(x.R),g=Math.min(5,c),a=X(i)-rc/2;return c<=0?'':`<path class="dt${i==iSel?' chon':iSel>=0?' mo':''}" d="M${a.toFixed(1)} ${y0.toFixed(1)}v${(g-c).toFixed(1)}q0 ${-g} ${g} ${-g}h${rc-2*g}q${g} 0 ${g} ${g}v${(c-g).toFixed(1)}z"/>`}).join('')
    +`<text class="dt-s" x="${Math.max(20,Math.min(W-24,dx)).toFixed(1)}" y="${dyS.toFixed(1)}" text-anchor="middle">${gon(A[iDT].R)}</text>`;

  // Fine vertical drop-lines clipped cleanly inside the glowing area wave!
  let vStripes='';
  const step=Math.max(9,Math.round((rong-padL-padR)/34));
  for(let vx=padL;vx<=W-padR+1;vx+=step){
    vStripes+=`<line x1="${vx.toFixed(1)}" y1="${padT}" x2="${vx.toFixed(1)}" y2="${yBase}" stroke="rgba(148,206,255,.16)" stroke-width="1"/>`;
  }

  // Clean Y-axis ticks
  const yTicks=[];for(let v=Math.ceil(lo/vach)*vach;v<=dinh+vach*.02;v+=vach)yTicks.push(Math.round(v));
  let truc='';
  const yGrid=[...new Set(yTicks)].map(v=>{
    const y=Y(v);
    truc+=`<text x="37" y="${(y+3.5).toFixed(1)}" text-anchor="end">${v?gon(v):0}</text>`;
    return `<line x1="0" y1="${y.toFixed(1)}" x2="${W-padR+11}" y2="${y.toFixed(1)}" stroke="rgba(226,238,255,${v===0?.18:.06})"/>`;
  }).join('');

  const av=Y(tb);
  const nodes=A.map((x,i)=>{
    const [px,py]=pts[i],sel=chonLN==x.c.id,neg=x.lai<0,vua=hang.indexOf(i);
    const op=chonLN==null||sel?1:.45;
    const col=sel?'#FFD166':neg?'#FF6D2A':'#7CC8FF';
    const lblY=neg?Math.min(yBase-3,py+(sel?38:34)):py-(vua>=0?27:12);
    return `<g class="nd" data-i="${i}" tabindex="0" role="button" aria-label="${dau+i+1}. ${esc(tenCT(x.c))}: lãi ${vnd(x.lai)} đ, doanh thu ${vnd(x.R)} đ${vua>=0?', lãi hạng '+(vua+1):''}" opacity="${op}">
      <rect class="hit" x="${(px-rHit/2).toFixed(1)}" y="10" width="${rHit.toFixed(1)}" height="${H-12}" fill="#000" fill-opacity="0"/>
      ${sel?`<line x1="${px.toFixed(1)}" y1="${(neg?yBase:py).toFixed(1)}" x2="${px.toFixed(1)}" y2="${yBase}" stroke="#FFD166" stroke-width="1.4" stroke-dasharray="3 3"/>`:''}
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${sel?10:day?4:7}" fill="${col}" fill-opacity="${sel?.24:.14}"/>
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${sel?5.2:day?2.6:4.2}" fill="#0E131D" stroke="${col}" stroke-width="${day&&!sel?1.8:2.6}"/>
      ${!day||ghiPct.has(i)?`<text class="v${neg?' neg':''}" x="${Math.max(17,Math.min(W-22,px)).toFixed(1)}" y="${lblY.toFixed(1)}" text-anchor="middle">${gon(x.lai)}</text>`:''}
      ${vua>=0?`<g class="vm h${vua+1}" transform="translate(${px.toFixed(1)} ${(py-(sel?12:9)).toFixed(1)})"><path d="M-7.5 0V-9L-3.6 -5.2L0 -11.5L3.6 -5.2L7.5 -9V0Z"/>${vua?'':SAO}</g>`:''}
      ${neg?`<g class="lo" transform="translate(${px.toFixed(1)} ${(py+(sel?17:14)).toFixed(1)})">${LO}</g>`:''}
      ${ghiSo(i)?`<rect x="${(px-11).toFixed(1)}" y="${H-24}" width="22" height="20" rx="6" fill="${sel?'#FFD166':'rgba(220,234,255,.10)'}"/>
      <text x="${px.toFixed(1)}" y="${H-10}" text-anchor="middle" style="font-size:12px;font-weight:700;fill:${sel?'#140E05':'#C9D4E6'}">${dau+i+1}</text>`:''}
    </g>`;
  }).join('');

  s.innerHTML=`<defs>
    <linearGradient id="ln-str" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#78C6FF"/><stop offset="55%" stop-color="#9BD6FF"/><stop offset="100%" stop-color="#FFD166"/></linearGradient>
    <linearGradient id="ln-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#78C6FF" stop-opacity=".28"/><stop offset="65%" stop-color="#2B67B5" stop-opacity=".08"/><stop offset="100%" stop-color="#2B67B5" stop-opacity="0"/></linearGradient>
    <linearGradient id="ln-dtc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFC857" stop-opacity=".62"/><stop offset="100%" stop-color="#FFC857" stop-opacity=".16"/></linearGradient>
    <linearGradient id="ln-dt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFC857" stop-opacity=".36"/><stop offset="100%" stop-color="#FFC857" stop-opacity=".07"/></linearGradient>
    <clipPath id="ln-clip"><path d="${areaD}"/></clipPath>
  </defs>
  ${nenDT}
  ${yGrid}
  <path d="${areaD}" fill="url(#ln-area)"/>
  <g clip-path="url(#ln-clip)">${vStripes}</g>
  ${A.length>1?`<line x1="${padL}" y1="${av.toFixed(1)}" x2="${W-padR}" y2="${av.toFixed(1)}" stroke="#FFC857" stroke-opacity=".68" stroke-width="1.3" stroke-dasharray="4 4"/>`:''}
  ${line2?`<path class="ln-trang" d="${line2}" fill="none" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round"/>`:''}
  <path d="${lineD}" fill="none" stroke="url(#ln-str)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  ${nodes}`;
  $('#ampY').innerHTML=truc;
  s.setAttribute('role','img');
  s.setAttribute('aria-label',A.map((x,i)=>`${dau+i+1}. ${tenCT(x.c)}: lãi ${vnd(x.lai)} đ`).join('; '));
  s.querySelectorAll('g.nd').forEach(e=>{
    const hit=()=>{if(!lnMv)bamLN(A[+e.dataset.i].c.id)};
    e.onclick=hit;
    e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();hit()}};
  });

  /* thanh thu nhỏ: mỗi cột một công trình, khung vàng là phần đang xem */
  const m=$('#ampM'),mx=Math.max(1,...ms.map(Math.abs));m.hidden=$('#ampN').hidden=!dai;
  m.innerHTML=dai?A.map(x=>`<span><i style="height:${Math.max(16,Math.abs(x.lai)/mx*100)}%;background:${x.lai<0?'#FF6D2A':'#78C6FF'}"></i></span>`).join('')+'<em></em>':'';
  const ma=A[0].nam+'/'+A.length+'/'+W;
  if(lnMa!=ma){lnMa=ma;h.scrollLeft=W}
  if(iSel>=0&&dai){const x=X(iSel);if(x<h.scrollLeft+20||x>h.scrollLeft+rong-20)h.scrollLeft=x-rong/2}
  khungLN();
}
/* kéo trượt biểu đồ lợi nhuận: vuốt, kéo chuột, hai nút mũi tên, hoặc kéo trên thanh thu nhỏ */
let lnMa='',lnDg=null,lnMv=false,lnMd=false;
function khungLN(){
  const h=$('#ampS'),e=$('#ampM em'),W=h.scrollWidth;if(e){e.style.width=Math.min(100,h.clientWidth/W*100)+'%';e.style.left=h.scrollLeft/W*100+'%'}
  $('#lnP').disabled=h.scrollLeft<4;$('#lnN').disabled=h.scrollLeft>W-h.clientWidth-4;
}
{
  const h=$('#ampS'),m=$('#ampM'),lat=d=>h.scrollBy({left:d*h.clientWidth*.72,behavior:RMO?'auto':'smooth'});
  h.addEventListener('scroll',khungLN,{passive:true});$('#lnP').onclick=()=>lat(-1);$('#lnN').onclick=()=>lat(1);
  h.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&!e.button){lnDg=[e.clientX,h.scrollLeft];lnMv=false}});
  addEventListener('pointermove',e=>{if(!lnDg)return;const d=e.clientX-lnDg[0];if(Math.abs(d)>5)lnMv=true;if(lnMv)h.scrollLeft=lnDg[1]-d});
  const het=()=>{lnMd=false;if(lnDg){lnDg=null;setTimeout(()=>lnMv=false,40)}};addEventListener('pointerup',het);addEventListener('pointercancel',het);
  const toi=e=>{const r=m.getBoundingClientRect();h.scrollLeft=(e.clientX-r.left)/r.width*h.scrollWidth-h.clientWidth/2};
  m.addEventListener('pointerdown',e=>{lnMd=true;m.setPointerCapture(e.pointerId);toi(e)});m.addEventListener('pointermove',e=>lnMd&&toi(e));
}

/* Twin Mini Sparkline Area-Wave Cards with Monthly Scale: 1. Lợi nhuận từng tháng · 2. Doanh thu cả năm */
function miniWaveSvg(vals,months,uid,c1,c2,strokeCol,peakIdx,isGold,vals2){
  const W=180,H=56,padX=12,padT=8,padB=3;
  const mn=Math.min(0,...vals,...(vals2||[])),mx=Math.max(1,...vals,...(vals2||[]));
  const Y=v=>padT+(mx-v)/(mx-mn)*(H-padT-padB);
  const X=i=>padX+i/(Math.max(1,vals.length-1))*(W-padX*2);
  const pts=vals.map((v,i)=>[X(i),Y(v)]);
  const lineD=pts.length>1?mono(pts):`M${padX} ${pts[0][1]}L${W-padX} ${pts[0][1]}`;
  const areaD=`${lineD}L${pts[pts.length-1][0]} ${H}L${pts[0][0]} ${H}Z`;
  const p2=vals2&&vals2.map((v,i)=>[X(i),Y(v)]),line2=!p2?'':p2.length>1?mono(p2):`M${padX} ${p2[0][1]}L${W-padX} ${p2[0][1]}`;
  const guides=pts.map(([px,py],i)=>`<line x1="${px.toFixed(1)}" y1="${i===peakIdx?py.toFixed(1):4}" x2="${px.toFixed(1)}" y2="${H}" stroke="${i===peakIdx?strokeCol:'rgba(226,238,255,.07)'}" stroke-opacity="${i===peakIdx?.52:1}" stroke-width="${i===peakIdx?1.2:1}" vector-effect="non-scaling-stroke" stroke-dasharray="${i===peakIdx?'2 2':'none'}"/>`).join('');
  const axis=months.map((m,i)=>`<span${i===peakIdx?` class="pk${isGold?' gold':''}"`:''}>${months.length>6?m.slice(1):m}</span>`).join('');
  return `<div class="ln-mini-chart">
    <svg class="ln-mini-wave" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}" stop-opacity=".86"/><stop offset="100%" stop-color="${c2}" stop-opacity=".22"/></linearGradient>
      </defs>
      ${guides}
      <path d="${areaD}" fill="url(#${uid})"/>
      ${line2?`<path class="ln-trang" d="${line2}" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="1.3" vector-effect="non-scaling-stroke" stroke-linecap="round"/>`:''}
      <path d="${lineD}" fill="none" stroke="${strokeCol}" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linecap="round"/>
    </svg>
    <div class="ln-mini-axis" aria-hidden="true">${axis}</div>
  </div>`;
}

function veMiniLN(A,tongR,tongLai){
  const host=$('#lnMini');if(!host)return;
  const mProfit=Array(12).fill(0),mRev=Array(12).fill(0),mHH=Array(12).fill(0),coHoa=A.some(x=>x.H);
  A.forEach(x=>{const m=Math.max(0,Math.min(11,(x.thang||1)-1));mProfit[m]+=x.lai;mRev[m]+=x.R;mHH[m]+=x.H});
  // Slice cleanly across active range (at least 6 months so curves & month scale read cleanly)
  const activeIdxs=mRev.map((v,i)=>v>0||mProfit[i]!==0?i:-1).filter(i=>i>=0);
  const lastM=Math.max(11,...activeIdxs);
  const firstM=Math.max(0,Math.min(lastM-5,activeIdxs[0]??6));
  const pSlice=mProfit.slice(firstM,lastM+1);
  const mLabels=[];
  let cum=0,cumH=0;const rCum=[],rCum2=[];
  for(let i=0;i<=lastM;i++){cum+=mRev[i];cumH+=mHH[i];if(i>=firstM){rCum.push(cum);rCum2.push(cum+cumH);mLabels.push('T'+(i+1))}}

  // Peak monthly profit info
  let bestM=firstM;
  for(let i=firstM;i<=lastM;i++)if(mProfit[i]>mProfit[bestM])bestM=i;

  const upIco='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  const dnIco='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7 17 17M17 9v8H9"/></svg>';

  host.innerHTML=`
    <div class="ln-mini-card">
      <div class="ln-mini-top">
        <div class="ln-mini-hd">
          <span>Lợi nhuận từng tháng</span>
          <span class="ln-mini-arr${tongLai<0?' bad':''}">${tongLai<0?dnIco:upIco}</span>
        </div>
        <div class="ln-mini-val">${(tongLai>0?'+':'')+vnd(tongLai)} đ</div>
        <div class="ln-mini-sub">Cao nhất T${bestM+1}: ${vnd(mProfit[bestM])}</div>
      </div>
      ${miniWaveSvg(pSlice,mLabels,'mw-p','#7CC8FF','#2864B4','#9AD6FF',bestM-firstM,false,coHoa&&pSlice.map((v,i)=>v+mHH[firstM+i]))}
    </div>
    <div class="ln-mini-card">
      <div class="ln-mini-top">
        <div class="ln-mini-hd">
          <span>Doanh thu cả năm</span>
          <span class="ln-mini-arr gold">${upIco}</span>
        </div>
        <div class="ln-mini-val">${vnd(tongR)} đ</div>
        <div class="ln-mini-sub">${A.length} công trình năm ${namLN}</div>
      </div>
      ${miniWaveSvg(rCum,mLabels,'mw-r','#FFD166','#DF740C','#FFE292',rCum.length-1,true,coHoa&&rCum2)}
    </div>`;
}
addEventListener('resize',()=>{if(!$('#s3').hidden)veLN()});

/* ==================== TỔNG QUAN ==================== */
let C1=null,chonCT=null,sel=11,pos=8,lastW=0,xemHet=false,tabsMv=false;
const vnd=n=>Math.round(n).toLocaleString('en-US').replace('-','−');
const tr=vnd,dong=vnd;
/* có dấu ngăn nghìn ('12,500,000', '12,500') là đồng; gõ gọn '12,5' hay '185' là triệu */
function docTien(s){s=s.trim().replace(/\s/g,'');if(!/^\d[\d.,]*$/.test(s))return 0;if(/^\d{1,3}([.,]\d{3})+$/.test(s))return +s.replace(/[.,]/g,'');const n=+s.replace(',','.');if(!isFinite(n))return 0;return Math.round(n>=1e5?n:n*1e6)}
/* gõ gọn '1200' (triệu) tự phẩy thành '1,200' là 1,200 đồng: chặn lại chứ đừng lưu nhầm */
const loiTien=n=>!n||n>1e11?'Số tiền chưa đúng':n<1e4?`${vnd(n)} đồng thì nhỏ quá, gõ đủ số 0`:'';
/* tự phẩy lúc gõ. '12,5' giữ nguyên (12,5 triệu); còn '1,234' xoá lùi thành '1,23' là đang sửa số đã phẩy, phải ra '123' */
const phay=s=>s.replace(/^0+(?=\d)/,'').replace(/\B(?=(\d{3})+$)/g,','),DA_PHAY=/^\d{1,3}(,\d{3})+$/,so_=s=>s.replace(/\D/g,'');
document.addEventListener('beforeinput',e=>{const i=e.target;if(i.classList?.contains('tien'))i._cu=i.value},true);
document.addEventListener('input',e=>{
  const i=e.target;if(!i.classList?.contains('tien'))return;
  const cu=i._cu||'',v=i.value.replace(/[^\d.,]/g,''),xoa=/^delete/.test(e.inputType||'')||(e.inputType=='insertCompositionText'&&v.length<cu.length);
  if(/^\d{1,3}[.,]\d{0,2}$/.test(v)&&!(xoa&&DA_PHAY.test(cu))){if(v!=i.value)i.value=v;return}
  let phai=so_(i.value.slice(i.selectionEnd)).length;const m=phay(so_(v));
  if(xoa&&m==cu&&phai<so_(m).length)phai=-phai-1; // vừa xoá trúng dấu phẩy: nhảy qua nó, lần sau xoá được số
  i.value=m;
  let k=m.length,d=Math.abs(phai)-(phai<0?1:0);while(d>0&&k>0)if(/\d/.test(m[--k]))d--;
  if(phai<0&&m[k-1]==',')k--;
  i.setSelectionRange(k,k);
},true);
const TEN_CHI=['V','TB','NM','VT','CN','VC','CL','K'];
const cong2=(c,l)=>(c.tien||[]).filter(x=>x.l==l&&!x.p&&!x.tk).reduce((a,x)=>a+x.so,0),congTK=(c,l)=>(c.tien||[]).filter(x=>x.l==l&&x.tk).reduce((a,x)=>a+x.so,0); // tk: phí thiết kế thu trước khi lên thi công, vẫn là tiền thật nên vào dòng tiền chung
const moKhoan=()=>CT.flatMap(c=>(c.tien||[]).map(x=>({c,x}))).sort((a,b)=>a.x.ngay<b.x.ngay?1:a.x.ngay>b.x.ngay?-1:a.x.k<b.x.k?1:-1);

/* Smooth Swipe + Desktop Mouse Drag + Wheel + Arrows for Project Switcher */
const tabsEl=$('#tabs'),tabsPrev=$('#tabsPrev'),tabsNext=$('#tabsNext');
function capTabsNav(){
  if(!tabsEl||$('#tabsWrap').hidden)return;
  const max=Math.max(0,tabsEl.scrollWidth-tabsEl.clientWidth);
  const canScroll=max>6,atL=tabsEl.scrollLeft<=4,atR=tabsEl.scrollLeft>=max-4;
  tabsPrev.hidden=tabsNext.hidden=!canScroll;
  tabsPrev.disabled=atL;
  tabsNext.disabled=atR;
  tabsEl.classList.toggle('fade-r',canScroll&&atL&&!atR);
  tabsEl.classList.toggle('fade-l',canScroll&&!atL&&atR);
  tabsEl.classList.toggle('fade-lr',canScroll&&!atL&&!atR);
}
tabsEl.addEventListener('scroll',capTabsNav,{passive:true});
tabsEl.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&tabsEl.scrollWidth>tabsEl.clientWidth+4){
    e.preventDefault();tabsEl.scrollLeft+=e.deltaY;
  }
},{passive:false});
let tabsDg=null;
tabsEl.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&!e.button){tabsDg=[e.clientX,tabsEl.scrollLeft];tabsMv=false}});
addEventListener('pointermove',e=>{if(!tabsDg)return;const d=e.clientX-tabsDg[0];if(Math.abs(d)>6){tabsMv=true;tabsEl.classList.add('drag')}if(tabsMv)tabsEl.scrollLeft=tabsDg[1]-d});
const endTabsDg=()=>{if(!tabsDg)return;tabsDg=null;tabsEl.classList.remove('drag');if(tabsMv)setTimeout(()=>tabsMv=false,40)};
addEventListener('pointerup',endTabsDg);addEventListener('pointercancel',endTabsDg);
tabsPrev.onclick=()=>tabsEl.scrollBy({left:-260,behavior:RMO?'auto':'smooth'});
tabsNext.onclick=()=>tabsEl.scrollBy({left:260,behavior:RMO?'auto':'smooth'});
addEventListener('resize',capTabsNav);

function veTQ(){
  if(!CT)return;
  const ds=CT.map(c=>({c,L:lich(c,TD)})).filter(x=>!x.c.dung&&!x.L.het).sort((a,b)=>a.L.du-b.L.du);
  $('#tqr').hidden=!!ds.length;
  $('#stg').hidden=$('#tabsWrap').hidden=!ds.length;
  if(ds.length){
    const h=ds.find(x=>x.c.id==chonCT)||ds[0];chonCT=h.c.id;
    const t=$('#tabs');t.textContent='';
    ds.forEach(x=>{
      const b=nut('proj-tile','',()=>{if(tabsMv)return;chonCT=x.c.id;veTQ()}),v=cong2(x.c,'vao');
      b.setAttribute('aria-pressed',x==h);
      b.insertAdjacentHTML('beforeend',miniEqualizer(x.c,x.L));
      const txt=el('span');txt.style.minWidth='0';
      const dong=el('small','',x.c.hd?`Thu ${vnd(v)} / ${vnd(x.c.hd)}`:v?`Đã thu ${vnd(v)} đ`:x.c.ten);
      if(laChu()&&x.c.hh){dong.className='co-hh';dong.append(el('span','',`+${vnd(x.c.hh)}`))}
      txt.append(el('strong','',`${x.c.loai} ${x.c.viTri}`),dong);
      b.append(txt);t.append(b);
    });
    requestAnimationFrame(()=>{
      capTabsNav();
      const actBtn=t.querySelector('[aria-pressed="true"]');
      actBtn&&actBtn.scrollIntoView({inline:'nearest',block:'nearest'});
    });

    C1??=GlassTower($('#c1'),{
      mode:'overview',
      onJump:x=>{
        mo=h.c.id;viec=x.i;loc=null;muc(2);
        requestAnimationFrame(()=>{const row=document.querySelector(`.pj.mo .vl>li[data-viec="${x.i}"]`);row&&row.scrollIntoView({block:'center',behavior:RMO?'auto':'smooth'})});
      },
      onMail:()=>{mo=h.c.id;viec=null;loc=null;muc(2);requestAnimationFrame(denThu)}
    });
    C1.set({id:h.c.id,name:tenCT(h.c),don:h.c.don,t:h.L.t,co:h.L.co,k:h.L.xong,tong:h.L.tong,du:h.L.du,thu:thuMoi(h.c).length});
  }
  veHan(ds);veTien(ds);veXL();
}

function veHan(ds){
  const a=ds.flatMap(({c,L})=>[
    ...L.co.filter(x=>x.s==2||x.s==3).map(x=>({c,n:x.n,e:x.due,l:x.l})),
    ...L.co.filter(x=>x.s==0&&!x.d).slice(0,1).map(x=>({c,n:x.n,e:x.e,l:0})),
    ...(c.banGiao?[{c,n:'Hạn bàn giao cho khách',e:LICH.so(c.banGiao),l:dem(LICH.so(c.banGiao),TD)}]:[])
  ]).sort((x,y)=>y.l-x.l||x.e-y.e).slice(0,6);
  const u=$('#due');u.textContent='';$('#hanr').hidden=!!a.length;
  a.forEach(x=>{
    const l=el('li',x.l?'x':''),n=Math.round((x.e-TD)/D);
    const m=nut('due-btn','',()=>{mo=x.c.id;viec=null;loc=null;muc(2);requestAnimationFrame(()=>{const e=$('.pj.mo');e&&e.scrollIntoView({block:'start'})})});
    const bg=el('span','due-badge');bg.append(el('b','',x.l||(n>0?n:'Nay')));
    if(x.l||n>0)bg.append(el('small','',x.l?'trễ':'ngày'));
    const s=el('span');s.append(el('span','due-nm',x.n),el('span','due-sm',`${tenCT(x.c)}, ${dm(x.e)}`));
    m.append(bg,s);m.insertAdjacentHTML('beforeend',CHEV_R);l.append(m);u.append(l);
  });
}

function veTien(ds){
  const kh=moKhoan(),co=kh.length>0;
  $('#tr').hidden=co;$('#tc').hidden=!co;
  const u=$('#kt');u.textContent='';if(!co)return;
  const a=ds.reduce((s,x)=>s+cong2(x.c,'vao')+congTK(x.c,'vao'),0),b=ds.reduce((s,x)=>s+cong2(x.c,'ra')+congTK(x.c,'ra'),0),c=a-b,am=c<0;
  $('#cash').innerHTML='';
  const kpi=el('div','cash-kpi-grid');
  for(const [n,v,k] of [['Tiền vào',a,'vao'],['Tiền ra',b,'ra']]){
    const r=el('div','cash-row '+k);
    r.append(el('span','',n),el('b','',vnd(v)));
    kpi.append(r);
  }
  const g=el('div','cash-net'+(am?' am':'')),nv=el('span','cash-net-val');
  nv.append(el('b','',(am?'−':'')+vnd(Math.abs(c))),el('small','','đ'));
  g.append(el('span','','Vốn lưu động'),nv);
  $('#cash').append(kpi,g);

  kh.slice(0,xemHet?kh.length:4).forEach(({c,x})=>{
    const l=el('li',x.l+(x.p?' phu':'')),s=nut('tx-btn','',()=>moTien({c,x})),n=loaiCua(x),khoa=laPhu()&&!x.p;
    s.append(el('b','',x.ghi||n||(x.l=='vao'?'Khách đưa':'Chi công trình')),el('small','',[x.ghi&&n,tenCT(c),dm(LICH.so(x.ngay))].filter(Boolean).join(', ')));
    if(!n)s.append(el('small','thieu',x.l=='vao'?'Chưa chọn đợt, bấm để chọn':'Chưa chọn loại chi, bấm để chọn'));
    if(x.tk)s.append(el('small','','Phí thiết kế, không tính vào thi công'));
    if(x.p)s.append(el('small','',`${RIENG.congSu||'Cộng sự'} chi từ tiền ứng, không cộng vào dòng ra`));
    s.disabled=khoa;
    l.append(s,el('strong','tx-amt',(x.l=='vao'?'+':'−')+vnd(x.so)));
    const z=nut('tx-del','',()=>lamOps([{id:c.id,tienXoa:x.k}],`Đã xoá khoản ${vnd(x.so)} đ`));
    z.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    z.setAttribute('aria-label',`Xoá khoản ${vnd(x.so)} đ`);if(khoa)z.style.visibility='hidden';l.append(z);u.append(l);
  });
  if(kh.length>4){const l=el('li','xt');l.append(nut('btn-link',xemHet?'Thu gọn':`Xem cả ${kh.length} khoản`,()=>{xemHet=!xemHet;veTQ();if(!xemHet)vePhanTien()}));u.append(l)}
  duLieu();chart(true);hienThuGon();
}
/* nút nổi thu gọn: chỉ hiện khi danh sách đã xổ còn chiếm phần giữa màn hình */
const vePhanTien=()=>$('#kt').scrollIntoView({block:'center'});
function hienThuGon(){const r=$('#kt').getBoundingClientRect(),h=innerHeight;$('#thuGon').hidden=!(xemHet&&!$('#s2').hidden&&r.height>h*.8&&r.top<h*.5&&r.bottom>h*.6)}
addEventListener('scroll',hienThuGon,{passive:true});addEventListener('resize',hienThuGon);
$('#thuGon').onclick=()=>{xemHet=false;veTQ();vePhanTien();$('#kt .xt button')?.focus({preventScroll:true})};

let cfMode='day',DAYS=[],cfSelDay=null,cfSelSide='vao',IN=[],OU=[],MO=[],dayStep=20,cfScrollInit='';
const scr=$('#scr');
$('#cfModeDay').onclick=()=>{if(cfMode=='day')return;cfMode='day';cfScrollInit='';capCfMode();duLieu();chart(true)};
$('#cfModeMon').onclick=()=>{if(cfMode=='month')return;cfMode='month';cfScrollInit='';capCfMode();duLieu();chart(true)};
function capCfMode(){
  $('#cfModeDay').setAttribute('aria-pressed',cfMode=='day');
  $('#cfModeMon').setAttribute('aria-pressed',cfMode=='month');
}

function duLieu(){
  const kh=moKhoan().filter(({x})=>!x.p);
  // 12-month dataset
  const n=new Date(TD);
  MO=[...Array(12)].map((_,i)=>{const d=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()-11+i,1));return [d.getUTCMonth()+1,d.getUTCFullYear()]});
  const t=l=>MO.map(([m,y])=>kh.filter(({x})=>x.l==l&&x.ngay.startsWith(`${y}-${f2(m)}`)).reduce((s,{x})=>s+x.so,0)/1e6);
  IN=t('vao');OU=t('ra');

  // Continuous daily timeline dataset (from earliest transaction through today)
  const byIso={};
  let minT=TD-20*D;
  kh.forEach(({c,x})=>{
    const dt=LICH.so(x.ngay);if(dt<minT)minT=dt;
    const b=byIso[x.ngay]||(byIso[x.ngay]={vao:0,ra:0,vItems:[],rItems:[]});
    if(x.l=='vao'){b.vao+=x.so;b.vItems.push({c,x})}else{b.ra+=x.so;b.rItems.push({c,x})}
  });
  DAYS=[];
  for(let ts=minT;ts<=TD;ts+=D){
    const s=iso(ts),b=byIso[s];
    DAYS.push({t:ts,iso:s,lbl:dm(ts),vao:b?.vao||0,ra:b?.ra||0,vItems:b?.vItems||[],rItems:b?.rItems||[]});
  }
  // Ensure selected daily node points to an existing transaction (default: most recent!)
  const curD=DAYS.find(d=>d.iso==cfSelDay&&((cfSelSide=='vao'&&d.vao>0)||(cfSelSide=='ra'&&d.ra>0)));
  if(!curD){
    for(let i=DAYS.length-1;i>=0;i--){
      if(DAYS[i].vao>0){cfSelDay=DAYS[i].iso;cfSelSide='vao';break}
      if(DAYS[i].ra>0){cfSelDay=DAYS[i].iso;cfSelSide='ra';break}
    }
  }

  // Mini timeline scrubber bars
  if(cfMode=='day'){
    const buckets=Math.min(36,DAYS.length),sz=DAYS.length/buckets;
    let mxD=1;
    const B=[...Array(buckets)].map((_,bi)=>{
      const s=Math.floor(bi*sz),e=Math.max(s+1,Math.floor((bi+1)*sz));
      let v=0,r=0;
      for(let j=s;j<e&&j<DAYS.length;j++){v=Math.max(v,DAYS[j].vao);r=Math.max(r,DAYS[j].ra)}
      mxD=Math.max(mxD,v,r);
      return [v,r];
    });
    $('#mini').innerHTML=B.map(([v,r])=>`<span><i style="height:${v?Math.max(16,v/mxD*100):0}%;background:#78C6FF"></i><i style="height:${r?Math.max(16,r/mxD*100):0}%;background:#FFD166"></i></span>`).join('')+'<em></em>';
  }else{
    const mx=Math.max(1,...IN,...OU);
    $('#mini').innerHTML=IN.map((v,i)=>`<span><i style="height:${v/mx*100}%;background:#78C6FF"></i><i style="height:${OU[i]/mx*100}%;background:#FFD166"></i></span>`).join('')+'<em></em>';
  }
}

function mono(P){
  const n=P.length,m=[],s=[];
  for(let i=0;i<n-1;i++)s.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
  m[0]=s[0];m[n-1]=s[n-2];
  for(let i=1;i<n-1;i++)m[i]=s[i-1]*s[i]<=0?0:2*s[i-1]*s[i]/(s[i-1]+s[i]);
  let d=`M${P[0]}`;
  for(let i=0;i<n-1;i++){const h=(P[i+1][0]-P[i][0])/3;d+=`C${P[i][0]+h} ${P[i][1]+m[i]*h} ${P[i+1][0]-h} ${P[i+1][1]-m[i+1]*h} ${P[i+1]}`}
  return d;
}

function vePickBox(){
  const box=$('#cfPick');if(!box)return;
  if(cfMode=='day'){
    const d=DAYS.find(x=>x.iso==cfSelDay);
    if(!d){box.innerHTML='<span class="cf-pick-sub">Bấm nút tròn xanh (vào) hoặc vàng (ra) để xem số tiền</span>';return}
    const items=cfSelSide=='vao'?d.vItems:d.rItems;
    const sum=cfSelSide=='vao'?d.vao:d.ra;
    const other=cfSelSide=='vao'?d.ra:d.vao;
    const desc=items.map(({c,x})=>`${x.ghi||loaiCua(x)||(x.l=='vao'?'Khách đưa':'Chi')}: ${tenCT(c)}`).join(' · ');
    box.innerHTML=`<div class="cf-pick-main">
      <span class="cf-pick-dt">${d.lbl}</span>
      <span class="cf-pick-amt ${cfSelSide}">${cfSelSide=='vao'?'+':'−'}${vnd(sum)} đ</span>
    </div>
    <span class="cf-pick-sub">${esc(desc)}${other?` · ${cfSelSide=='vao'?'Ra':'Vào'} cùng ngày: ${vnd(other)}`:''}</span>`;
  }else{
    const m=MO[sel],v=IN[sel]*1e6,r=OU[sel]*1e6,du=v-r;
    box.innerHTML=`<div class="cf-pick-main">
      <span class="cf-pick-dt">Tháng ${m[0]}/${m[1]}</span>
      <span class="cf-pick-amt vao">+${vnd(v)}</span>
      <span class="cf-pick-amt ra">−${vnd(r)}</span>
    </div>
    <span class="cf-pick-sub">${du<0?'Hụt':'Dư'} ${vnd(Math.abs(du))} đ</span>`;
  }
}

function chart(reScroll){
  const viewW=scr.clientWidth;if(!viewW||!MO.length)return;
  const trk=$('#trk'),svg=$('#cv'),H=186,padT=28,padB=28,yBase=H-padB;
  capCfMode();

  if(cfMode=='day'){
    dayStep=Math.max(20,Math.round(viewW/18));
    const padX=26,W=Math.max(viewW,padX*2+(Math.max(1,DAYS.length-1))*dayStep);
    const widthChanged=Math.abs(viewW-lastW)>10;
    trk.style.width=W+'px';
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);

    const mx=Math.max(1,...DAYS.map(d=>Math.max(d.vao,d.ra)));
    const Y=v=>padT+(1-v/mx)*(H-padT-padB);
    const X=i=>padX+i*dayStep;

    const vPts=[],rPts=[];
    DAYS.forEach((d,i)=>{if(d.vao>0)vPts.push([X(i),Y(d.vao)]);if(d.ra>0)rPts.push([X(i),Y(d.ra)])});
    const vLine=vPts.length>1?mono(vPts):'';
    const rLine=rPts.length>1?mono(rPts):'';
    const vArea=vPts.length>1?`${vLine}L${vPts[vPts.length-1][0]} ${yBase}L${vPts[0][0]} ${yBase}Z`:'';

    let grid=`<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6EBDFF" stop-opacity=".22"/><stop offset="100%" stop-color="#2866B8" stop-opacity="0"/></linearGradient></defs>`;
    grid+=[0,.5,1].map(f=>`<line x1="0" y1="${Y(f*mx).toFixed(1)}" x2="${W}" y2="${Y(f*mx).toFixed(1)}" stroke="rgba(226,238,255,${f===0?.16:.06})"/>`).join('');

    // Date ticks along the bottom ruler
    const selIdx=DAYS.findIndex(d=>d.iso==cfSelDay);
    let ticks='';
    DAYS.forEach((d,i)=>{
      const px=X(i),isSel=i===selIdx;
      const showLbl=isSel||((DAYS.length-1-i)%4===0&&(selIdx<0||Math.abs(i-selIdx)>=2));
      ticks+=`<line x1="${px.toFixed(1)}" y1="${yBase}" x2="${px.toFixed(1)}" y2="${yBase+(showLbl?5:3)}" stroke="rgba(226,238,255,${isSel?.6:.22})"/>`;
      if(showLbl)ticks+=`<text class="cf-lbl${isSel?' act':''}" x="${px.toFixed(1)}" y="${H-8}" text-anchor="middle">${d.lbl}</text>`;
    });

    // Interactive circular nodes for every Inflow (Sapphire) & Outflow (Gold)
    let nodes='';
    DAYS.forEach((d,i)=>{
      const px=X(i);
      for(const side of ['vao','ra']){
        const amt=side=='vao'?d.vao:d.ra;if(!amt)continue;
        const py=Y(amt),isSel=d.iso==cfSelDay&&cfSelSide==side;
        const col=side=='vao'?'#78C6FF':'#FFD166';
        const tx=Math.max(46,Math.min(W-46,px));
        nodes+=`<g class="cf-node" data-iso="${d.iso}" data-side="${side}" tabindex="0" role="button" aria-label="${d.lbl}: ${side=='vao'?'Vào':'Ra'} ${vnd(amt)} đ">
          <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${yBase}" stroke="${col}" stroke-opacity="${isSel?.72:.24}" stroke-width="${isSel?1.5:1}"${isSel?' stroke-dasharray="3 3"':''}/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="18" fill="#000" fill-opacity="0"/>
          ${isSel?`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="13.5" fill="${col}" fill-opacity=".22"/>`:''}
          <circle class="cf-ring" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${isSel?7.2:5.6}" fill="#0C1018" stroke="${col}" stroke-width="${isSel?3:2.4}"/>
          ${isSel?`<text class="cf-tag ${side}" x="${tx.toFixed(1)}" y="${Math.max(15,py-13).toFixed(1)}" text-anchor="middle">${side=='vao'?'+':'−'}${vnd(amt)}</text>`:''}
        </g>`;
      }
    });

    svg.innerHTML=`${grid}
      ${vArea?`<path d="${vArea}" fill="url(#ga)"/>`:''}
      ${rLine?`<path d="${rLine}" fill="none" stroke="#FFD166" stroke-opacity=".42" stroke-width="1.8" stroke-dasharray="5 4" stroke-linecap="round"/>`:''}
      ${vLine?`<path d="${vLine}" fill="none" stroke="#78C6FF" stroke-opacity=".52" stroke-width="2.1" stroke-linecap="round"/>`:''}
      ${ticks}${nodes}`;

    svg.querySelectorAll('.cf-node').forEach(elN=>{
      const hit=()=>{cfSelDay=elN.dataset.iso;cfSelSide=elN.dataset.side;chart(false)};
      elN.onclick=hit;
      elN.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();hit()}};
    });

    if((reScroll&&cfScrollInit!='day')||widthChanged){
      cfScrollInit='day';lastW=viewW;
      void trk.offsetWidth;
      scr.scrollLeft=Math.max(0,W-viewW);
    }
  }else{
    // 12-month mode (4 months per viewport, clickable circular Vào & Ra nodes!)
    const W=Math.round(viewW*3),widthChanged=Math.abs(viewW-lastW)>10;
    trk.style.width=W+'px';
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);

    const mx=Math.max(1,...IN,...OU),c=W/12,X=i=>c*(i+.5),Y=v=>padT+(1-v/mx)*(H-padT-padB);
    const a=mono(IN.map((v,i)=>[X(i),Y(v)])),b=mono(OU.map((v,i)=>[X(i),Y(v)]));
    let cols='';
    IN.forEach((v,i)=>{
      const px=X(i),pyIn=Y(v),pyOu=Y(OU[i]),isSel=i==sel;
      const du=(v-OU[i])*1e6;
      cols+=`<g class="cf-node" data-m="${i}" tabindex="0" role="button" aria-label="Tháng ${MO[i][0]}: vào ${vnd(v*1e6)}, ra ${vnd(OU[i]*1e6)} đ">
        <rect x="${(i*c).toFixed(1)}" y="0" width="${c.toFixed(1)}" height="${H}" fill="${isSel?'rgba(245,172,48,.09)':'transparent'}"/>
        ${isSel?`<line x1="${px.toFixed(1)}" y1="${Math.min(pyIn,pyOu).toFixed(1)}" x2="${px.toFixed(1)}" y2="${yBase}" stroke="#FFD166" stroke-width="1.4" stroke-dasharray="3 3"/>`:''}
        <circle cx="${px.toFixed(1)}" cy="${pyOu.toFixed(1)}" r="${isSel?6.2:4.6}" fill="#0C1018" stroke="#FFD166" stroke-width="2.4"/>
        <circle cx="${px.toFixed(1)}" cy="${pyIn.toFixed(1)}" r="${isSel?7:5.2}" fill="#0C1018" stroke="#78C6FF" stroke-width="2.6"/>
        <text class="cf-lbl${isSel?' act':''}" x="${px.toFixed(1)}" y="${H-8}" text-anchor="middle">T${MO[i][0]}/${String(MO[i][1]).slice(-2)}</text>
        ${isSel?`<text class="cf-tag ${du<0?'neg':'vao'}" x="${Math.max(44,Math.min(W-44,px)).toFixed(1)}" y="${Math.max(15,Math.min(pyIn,pyOu)-12).toFixed(1)}" text-anchor="middle">${du>=0?'+':'−'}${vnd(Math.abs(du))}</text>`:''}
      </g>`;
    });

    svg.innerHTML=`<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6EBDFF" stop-opacity=".26"/><stop offset="100%" stop-color="#2866B8" stop-opacity="0"/></linearGradient></defs>
      ${[0,.5,1].map(f=>`<line x1="0" y1="${Y(f*mx).toFixed(1)}" x2="${W}" y2="${Y(f*mx).toFixed(1)}" stroke="rgba(226,238,255,${f===0?.16:.06})"/>`).join('')}
      <path d="${a}V${yBase}H${X(0)}Z" fill="url(#ga)"/>
      <path d="${b}" fill="none" stroke="#FFD166" stroke-width="2.1" stroke-dasharray="6 5" stroke-linecap="round"/>
      <path d="${a}" fill="none" stroke="#78C6FF" stroke-width="2.8" stroke-linecap="round"/>
      ${cols}`;

    svg.querySelectorAll('.cf-node').forEach(elN=>{
      const hit=()=>{if(!mv){sel=+elN.dataset.m;chart(false)}};
      elN.onclick=hit;
      elN.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();hit()}};
    });

    if((reScroll&&cfScrollInit!='month')||widthChanged){
      cfScrollInit='month';lastW=viewW;
      void trk.offsetWidth;
      scr.scrollLeft=pos*c;
    }
  }
  vePickBox();
  range();
}

function range(){
  const W=$('#trk').clientWidth,viewW=scr.clientWidth;if(!W||!viewW||!MO.length)return pos;
  const maxS=Math.max(1,W-viewW);
  const e=$('#mini em');
  if(e){
    const pctW=Math.min(100,viewW/W*100);
    e.style.width=pctW+'%';
    e.style.left=(scr.scrollLeft/W*100)+'%';
  }
  $('#pv').disabled=scr.scrollLeft<4;
  $('#nx').disabled=scr.scrollLeft>maxS-4;

  if(cfMode=='day'){
    if(!DAYS.length)return 0;
    const i0=Math.max(0,Math.min(DAYS.length-1,Math.floor((scr.scrollLeft-26)/dayStep)));
    const i1=Math.max(i0,Math.min(DAYS.length-1,Math.ceil((scr.scrollLeft+viewW-26)/dayStep)));
    let v=0,r=0;
    for(let j=i0;j<=i1;j++){v+=DAYS[j].vao;r+=DAYS[j].ra}
    $('#rg').textContent=`Từ ${DAYS[i0].lbl} đến ${DAYS[i1].lbl}: vào ${vnd(v)}, ra ${vnd(r)}\u00a0đ`;
    return i0;
  }else{
    const c=W/12,i=Math.max(0,Math.min(8,Math.round(scr.scrollLeft/c)));
    const s=a=>a.slice(i,i+4).reduce((x,y)=>x+y,0)*1e6,v=s(IN),r=s(OU);
    $('#rg').textContent=`Tháng ${MO[i][0]} đến tháng ${MO[i+3][0]}/${MO[i+3][1]}: vào ${vnd(v)}, ra ${vnd(r)}, ${v<r?'hụt':'dư'} ${vnd(Math.abs(v-r))} đ`;
    return i;
  }
}
scr.addEventListener('scroll',()=>{if(cfMode=='month')pos=range();else range()},{passive:true});
const panScr=targetX=>{
  const maxS=Math.max(0,$('#trk').clientWidth-scr.clientWidth);
  const a=scr.scrollLeft,b=Math.max(0,Math.min(maxS,targetX)),t0=performance.now();
  const f=()=>{const u=RMO?1:Math.min(1,(performance.now()-t0)/300);scr.scrollLeft=a+(b-a)*(1-Math.pow(1-u,3));range();if(u<1&&!dg)requestAnimationFrame(f)};
  f();
};
$('#pv').onclick=()=>{const step=cfMode=='day'?Math.max(160,scr.clientWidth*.72):$('#trk').clientWidth/6;panScr(scr.scrollLeft-step)};
$('#nx').onclick=()=>{const step=cfMode=='day'?Math.max(160,scr.clientWidth*.72):$('#trk').clientWidth/6;panScr(scr.scrollLeft+step)};

let dg=null,mv=false;
scr.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&!e.button){dg=[e.clientX,scr.scrollLeft];mv=false}});
addEventListener('pointermove',e=>{if(!dg)return;const d=e.clientX-dg[0];if(Math.abs(d)>5){mv=true;scr.classList.add('drag')}if(mv)scr.scrollLeft=dg[1]-d});
const endScr=()=>{if(!dg)return;dg=null;if(mv){scr.classList.remove('drag');if(cfMode=='month'){const c=$('#trk').clientWidth/12;panScr(range()*c)}setTimeout(()=>mv=false,40)}};
addEventListener('pointerup',endScr);addEventListener('pointercancel',endScr);

let md=false;
const mm=e=>{
  const r=$('#mini').getBoundingClientRect(),W=$('#trk').clientWidth,viewW=scr.clientWidth;
  scr.classList.add('drag');
  scr.scrollLeft=((e.clientX-r.left)/r.width)*W-viewW/2;
};
$('#mini').addEventListener('pointerdown',e=>{md=true;$('#mini').setPointerCapture(e.pointerId);mm(e)});
$('#mini').addEventListener('pointermove',e=>md&&mm(e));
const endMini=()=>{if(!md)return;md=false;scr.classList.remove('drag');if(cfMode=='month'){const c=$('#trk').clientWidth/12;panScr(range()*c)}};
$('#mini').addEventListener('pointerup',endMini);$('#mini').addEventListener('pointercancel',endMini);
addEventListener('resize',()=>{if(!$('#s2').hidden)chart(false)});

/* ==================== PHIẾU GHI TIỀN ==================== */
const TEN={d1:'Đợt 1',d2:'Đợt 2',tt:'Tất toán',V:'Ván, chỉ',TB:'Thiết bị',NM:'Đá, kính',VT:'Vật tư phụ',CN:'Gia công CNC',VC:'Vận chuyển',CL:'Công lắp',K:'Khác'};
const GOI={d1:'Chuyển khoản',d2:'Chuyển khoản',tt:'Chuyển khoản',ung:'Mua ván',V:'Ván MDF, chỉ',TB:'Bếp từ, hút mùi',NM:'Đá mặt bếp',VT:'Ốc vít, keo',CN:'Cắt CNC',VC:'Xe chở ván',CL:'Thợ phụ'};
function loaiCua(x){return x.m=='ung'?`${RIENG.congSu||'Cộng sự'} ứng`:x.m=='K'&&x.muc||TEN[x.m]||''}
let sua=null,lastFocus=null,anhHD=[],guiHD=false;
const rad=(n,v)=>$$(`input[name=${n}]`).forEach(i=>i.checked=i.value==v),dangChon=n=>$(`input[name=${n}]:checked`)?.value||'';
const loaiTien=()=>dangChon('gtl'),ctGT=()=>CT.find(x=>x.id==$('#gtc').value),maTien=()=>loaiTien()=='vao'?dangChon('gtv'):dangChon('gtr')=='ung'?'ung':dangChon('gtk');

function dongTien(){
  const w=$('#gtWrap');if(w.hidden)return;if(guiHD)return $('#gtb').textContent='Đang gửi ảnh, chờ chút.';sua=null;boAnhHD();
  if(RMO){w.hidden=true;lastFocus&&lastFocus.focus?.();return}
  w.classList.add('closing');
  setTimeout(()=>{w.hidden=true;w.classList.remove('closing');lastFocus&&lastFocus.focus?.()},195);
}

function moTien(s0){
  if(!CT){moTD().then(()=>{if(CT&&CT.length)moTien(s0)});return}
  const l=CT||[],w=$('#gtWrap');sua=s0&&s0.x?s0:null;
  if(!l.length)return baoLui2('Tạo công trình trước rồi mới ghi tiền được');
  const s=$('#gtc');s.textContent='';
  (sua?[sua.c]:l.filter(c=>!c.dung).sort((a,b)=>a.id<b.id?1:-1)).forEach(c=>{const o=el('option','',tenCT(c));o.value=c.id;s.append(o)});
  if(!s.options.length)return baoLui2('Không còn công trình nào đang theo dõi');
  s.disabled=!!sua;const x=sua?.x;
  s.value=!sua&&[...s.options].some(o=>o.value==chonCT)?chonCT:s.options[0].value;
  if(x)rad('gtl',x.l);else rad('gtl',laPhu()?'ra':'vao');
  rad('gtv',x?.l=='vao'?x.m:'');rad('gtr',x?.l=='ra'&&x.m?x.m=='ung'?'ung':'tu':'');rad('gtk',x?.l=='ra'?x.m:'');
  if(laPhu())rad('gtr','tu');
  /* cộng sự ghi thì là Giám sát chi, chủ ghi là PnH chi; chủ mở khoản của cộng sự vẫn thấy đúng tên */
  $('#gtrT').textContent=laPhu()||x?.p?'Giám sát chi':'PnH chi';$('#gtrU').hidden=laPhu();$('#gtkt').value=x?.muc||'';
  boAnhHD();$('#gtcu').hidden=!x?.a;$('#gtcu').textContent=x?.a?`Đã có ${x.a} ảnh hoá đơn`:'';
  $('#gts').value=x?vnd(x.so):'';$('#gtg').value=x?.ghi||'';
  $('#gtn').value=x?.ngay||iso(TD);$('#gtn').max=iso(TD);$('#gtb').textContent='';
  $('#gtTitle').textContent=sua?'Sửa khoản tiền':'Ghi tiền';$('#gto').textContent=sua?'Lưu thay đổi':'Lưu khoản này';
  lastFocus=document.activeElement;hdCu();dotDau();xemTien();
  w.classList.remove('closing');if(!RMO)w.classList.add('entering');w.hidden=false;
  requestAnimationFrame(()=>{w.classList.remove('entering');$('#gts').focus({preventScroll:true})});
}

const hdCu=()=>{const c=ctGT();$('#gth').value=c&&c.hd?vnd(c.hd):''};
const dotDau=()=>{if(!sua&&loaiTien()=='vao')rad('gtv',cong2(ctGT(),'vao')?'':'d1')};
function xemTien(){
  const n=docTien($('#gts').value),v=loaiTien()=='vao',tu=!v&&dangChon('gtr')=='tu';
  $('#gtx').textContent=n?`= ${vnd(n)} đồng`:'Gõ 12,5 hoặc 12,500,000';
  $('#gtg').placeholder=GOI[maTien()]||'';
  $('#gthd').hidden=v;$('#gta').hidden=v||!anhHD.length;$('#gtvo').hidden=$('#gthl').hidden=!v;$('#gtro').hidden=v;$('#gt .big2').hidden=laPhu();$('#gtko').hidden=!tu;$('#gtkt').hidden=dangChon('gtk')!='K';$('#gtm').hidden=v||dangChon('gtr')!='ung';
}
/* ảnh hoá đơn đang chọn trong phiếu */
function veAnhHD(){
  const h=$('#gta');h.textContent='';h.hidden=!anhHD.length;$('#gthd span').textContent=anhHD.length?`${anhHD.length} ảnh`:'Hoá đơn';
  anhHD.forEach(x=>{const d=el('span',x.xong?'xong':''),i=el('img');i.src=x.url;i.alt='';const b=nut('','',()=>{URL.revokeObjectURL(x.url);anhHD=anhHD.filter(y=>y!=x);veAnhHD()});
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';b.setAttribute('aria-label','Bỏ ảnh này');b.hidden=x.xong||guiHD;d.append(i,b);h.append(d)});
}
function boAnhHD(){anhHD.forEach(x=>URL.revokeObjectURL(x.url));anhHD=[];veAnhHD()}
$('#gtf').onchange=e=>{anhHD.push(...[...e.target.files].map(f=>({f,url:URL.createObjectURL(f)})));e.target.value='';veAnhHD()};
$('#gt').oninput=e=>{const t=e.target;if(t.id=='gtc'){hdCu();dotDau()}if(t.name=='gtl')dotDau();$('#gtb').textContent='';xemTien();if(t.name=='gtk'&&t.value=='K')$('#gtkt').focus()};
$$('.mgt').forEach(b=>b.onclick=()=>moTien());
$('#gtd').onclick=dongTien;$('#gtdX').onclick=dongTien;
$('#gtWrap').addEventListener('click',e=>{if(e.target===$('#gtWrap'))dongTien()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#gtWrap').hidden)dongTien()});

$('#gto').onclick=async()=>{
  if(guiHD)return;
  const n=docTien($('#gts').value),g=$('#gtn').value,id=$('#gtc').value,l=loaiTien(),m=maTien(),c=CT.find(x=>x.id==id),hs=$('#gth').value.trim(),h=docTien(hs),b=$('#gtb');
  if(!m)return b.textContent=l=='vao'?'Chọn khách đưa đợt nào.':dangChon('gtr')?'Chọn chi cho nhóm nào.':'Chọn hình thức chi.';
  const muc=m=='K'?$('#gtkt').value.trim().replace(/\s+/g,' '):'';
  if(m=='K'&&!muc){$('#gtkt').focus();return b.textContent='Gõ tên mục khác.'}
  if(loiTien(n))return b.textContent=loiTien(n)+'.';
  if(!g||g>iso(TD))return b.textContent='Ngày chưa đúng.';
  if(l=='vao'&&hs&&loiTien(h))return b.textContent='Giá trị hợp đồng: '+loiTien(h)+'.';
  const ops=[{id,tien:{k:sua?sua.x.k:Date.now().toString(36)+Math.random().toString(36).slice(2,5).padEnd(3,'0'),l,m,so:n,ngay:g,ghi:$('#gtg').value.trim().slice(0,100)}}],cu=sua;
  if(muc)ops[0].tien.muc=muc;
  if(l=='ra'&&m!='ung'&&(laPhu()||sua?.x.p))ops[0].tien.p=1;
  if(sua?.x.tk)ops[0].tien.tk=1;
  if(l=='vao'&&h!=(c.hd||0))ops.push({id,hd:h});
  /* gửi ảnh xong mới ghi khoản: hỏng giữa chừng thì phiếu còn nguyên, bấm Lưu là gửi tiếp tấm còn thiếu */
  const coAnh=l=='ra'?anhHD:[],so=(sua?.x.a||0)+coAnh.length;
  if(coAnh.length){
    const nh=`${vnd(n)} - ${m=='ung'?'Tiền ứng':muc||TEN[m]}`,moi=coAnh.filter(x=>!x.ten),nut_=$('#gto'),cu_=nut_.textContent;
    anhMoi(moi.map(x=>x.f),nh,g).forEach((y,i)=>moi[i].ten=y.ten);
    guiHD=true;nut_.disabled=true;$$('#gt input,#gt select').forEach(x=>{x._tat=x.disabled;x.disabled=true});veAnhHD();let loi='';
    try{for(let i=0;i<coAnh.length;i++){nut_.textContent=`Đang gửi ảnh ${i+1}/${coAnh.length}`;await guiMotAnh(id,'Hoá đơn',coAnh[i]);veAnhHD()}}catch(e){loi=nguoi(e)}
    guiHD=false;nut_.disabled=false;nut_.textContent=cu_;$$('#gt input,#gt select').forEach(x=>x.disabled=x._tat);veAnhHD();
    if(loi)return b.textContent=`Chưa gửi được ảnh: ${loi}. Bấm lưu để gửi lại, hoặc bỏ ảnh để ghi số tiền trước.`;
  }
  if(l=='ra'&&so)ops[0].tien.a=so;
  dongTien();chonCT=id;
  lamOps(ops,cu?`Đã sửa khoản ${vnd(n)} đ`:`Đã ghi ${l=='vao'?'vào':'ra'} ${vnd(n)} đ`);
};

function veXL(){
  const a=CT.filter(c=>!c.dung&&c.xl),can=a.filter(c=>c.xl.tt!='xong'||c.xl.canh.length),u=$('#xlu');
  $('#xl').hidden=!a.length;u.textContent='';
  can.forEach(c=>{const l=el('li',c.xl.tt=='loi'||c.xl.canh.length?'loi':'');l.append(el('b','',tenCT(c)));if(c.xl.tt!='xong')l.append(el('p','',c.xl.noi));c.xl.canh.forEach(t=>l.append(el('p','',t)));u.append(l)});
  const n=a.length-can.length;$('#xlx').textContent=n?`${n} công trình đã vào Excel đủ.`:'';$('#xlx').hidden=!n;
}

/* ==================== KHỞI TẠO ==================== */
moNhap();drawFiles();upd();datDon(don);
try{const t=sessionStorage.getItem('pnh-bao');sessionStorage.removeItem('pnh-bao');if(t&&!layKhoa())moGhep(t)}catch{}
nap().then(()=>{
  if(!khoa&&!val('nt'))try{
    const j=JSON.parse(localStorage.getItem(NK)),v=j?.r?.[1]?.[0],e=$$('input[name=nt]').find(e=>e.value==v);
    if(e){e.checked=true;upd()}
  }catch{}
});
{let m=0;try{m=+localStorage.getItem(MK)||0}catch{}muc([0,1,2,3].includes(m)?m:0,1)}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
