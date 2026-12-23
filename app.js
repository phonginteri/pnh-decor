const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],D=864e5,f2=n=>String(n).padStart(2,'0');
const homNay=()=>{const n=new Date();return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())};let TD=homNay();
const wd=t=>new Date(t).getUTCDay()!=0,dm=t=>{const d=new Date(t);return f2(d.getUTCDate())+'/'+f2(d.getUTCMonth()+1)};
const full=t=>t?dm(t)+'/'+new Date(t).getUTCFullYear():'',iso=t=>t?new Date(t).toISOString().slice(0,10):'';
const IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.500h16M8 3v5M16 3v5"/></svg>';let act='kc';
/* gọi sang Google */
const MAY='https://script.google.com/macros/s/AKfycbzbx70WauHIAoROY0h1RehSmZVyEQwQbs9z8YPnbK3T2cSsHS-tEA2kMSEWdA0Dml2eyQ/exec',KK='pnh-khoa',layKhoa=()=>{try{return localStorage.getItem(KK)||''}catch{return ''}};
async function goi(than,cho){let r;try{r=await fetch(MAY,{method:'POST',body:JSON.stringify(than),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(cho)});r=await r.text()}catch{throw new Error('mất kết nối')}
try{r=JSON.parse(r)}catch{throw new Error('Google đang bận, thử lại sau ít phút')}if(r.ok)return r.v;if(r.ma=='khoa')moGhep('Điện thoại này chưa được nối, hoặc đã bị ngắt.');throw new Error(r.loi||'Google báo lỗi')}
const S=(ham,...a)=>{const khoa=layKhoa();if(!khoa){moGhep('');return Promise.reject(new Error('điện thoại chưa nối với Google Drive'))}return goi({ham,khoa,a},ham=='guiFile'?6e5:9e4)};
/* nối điện thoại: gõ mã một lần, Google trả khoá riêng cho máy này */
function moGhep(t){const g=$('#ghep');if(g.hidden){g.hidden=false;$('main').hidden=$('.nav').hidden=true;$('#ghb').textContent=t;scrollTo(0,0)}}
$$('form').forEach(f=>f.addEventListener('submit',e=>e.preventDefault()));
$('#ghep').addEventListener('submit',async()=>{const m=$('#ghm').value.toUpperCase().replace(/[^A-Z0-9]/g,''),b=$('#ghb'),n=$('#ghn');if(n.disabled)return;if(m.length!=8)return b.textContent='Mã có 8 chữ và số.';n.disabled=true;b.textContent='Đang nối';
try{localStorage.setItem(KK,await goi({ham:'ghep',ma:m},9e4));$('#ghm').value='';b.textContent='';$('#ghep').hidden=true;$('main').hidden=$('.nav').hidden=false;nap();$('#s0').hidden&&moTD()}catch(e){b.textContent='Chưa nối được: '+e.message+'.'}n.disabled=false});
/* tên riêng không nằm trong trang công khai, Google gửi về sau khi đã nối */
const RIENG={};function tenRieng(r){themNT(r.nhaThau||[]);RIENG.congSu=r.congSu;RIENG.chia=r.chia;if(r.congSu){LICH.VIEC.forEach(v=>{if(v.w=='Cộng sự')v.w=r.congSu});$$('#gtm,#gtcs').forEach(e=>e.textContent=e.textContent.replaceAll('cộng sự',r.congSu));CT&&veHet()}}
const nhan=(n,m,v)=>{const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type=m?'checkbox':'radio';i.name=n;i.value=v;s.textContent=v;l.append(i,s);return l};
$$('.ch[data-n]').forEach(c=>{const v=c.textContent.trim().split('|');c.textContent='';v.forEach(x=>c.append(nhan(c.dataset.n,'m' in c.dataset,x)))});
const vals=n=>$$(`input[name=${n}]:checked`).map(i=>i.value),val=n=>vals(n)[0]||'',iv=s=>$(s).value.trim();
const nod=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[\\/:*?"<>|]/g,'').trim();
const camel=s=>nod(s).split(/\s+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join('');
const DT={nn:TD,kc:null,bg:null};let boNgay='';
/* loại đơn: chọn trước rồi mới hiện phiếu */
const DON={thietke:'Thiết kế',thicong:'Thi công nội thất'};let don='';
function datDon(v){don=v;if(v=='thietke'&&DT.kc){DT.kc=null;act='bg'}$('#cd').hidden=!!v;$('#f').hidden=!v;$('#crg').hidden=true;if(v)upd()}
$$('[data-don]').forEach(b=>b.onclick=()=>{datDon(b.dataset.don);scrollTo(0,0)});$('#dhd').onclick=()=>{datDon('');scrollTo(0,0)};
/* khởi công không trước ngày nhận, bàn giao phải sau khởi công */
function hopLe(){const x=[];if(DT.kc&&DT.kc<DT.nn){DT.kc=null;x.push('ngày khởi công')}if(DT.bg&&DT.bg<=(DT.kc||DT.nn-D)){DT.bg=null;x.push('hạn bàn giao')}boNgay=x.length?`Đã bỏ ${x.join(' và ')} vì nằm trước ngày nhận, mày chọn lại.`:''}
const C39={0:'nnnwwnwnn',1:'wnnwnnnnw',2:'nnwwnnnnw',3:'wnwwnnnnn',4:'nnnwwnnnw',5:'wnnwwnnnn',6:'nnwwwnnnn',7:'nnnwnnwnw',8:'wnnwnnwnn',9:'nnwwnnwnn',A:'wnnnnwnnw',B:'nnwnnwnnw',C:'wnwnnwnnn',D:'nnnnwwnnw',E:'wnnnwwnnn',F:'nnwnwwnnn',G:'nnnnnwwnw',H:'wnnnnwwnn',I:'nnwnnwwnn',J:'nnnnwwwnn',K:'wnnnnnnww',L:'nnwnnnnww',M:'wnwnnnnwn',N:'nnnnwnnww',O:'wnnnwnnwn',P:'nnwnwnnwn',Q:'nnnnnnwww',R:'wnnnnnwwn',S:'nnwnnnwwn',T:'nnnnwnwwn',U:'wwnnnnnnw',V:'nwwnnnnnw',W:'wwwnnnnnn',X:'nwnnwnnnw',Y:'wwnnwnnnn',Z:'nwwnwnnnn','-':'nwnnnnwnw','*':'nwnnwnwnn'};
function code(t){
  let x=0,h='';
  for(const c of `*${t}*`){
    const pat=C39[c]||C39['-'];
    [...pat].forEach((k,i)=>{const w=k=='w'?3:1;if(i%2==0)h+=`<path d="M${x} 0h${w}v10h-${w}z"/>`;x+=w});
    x++;
  }
  $('#bc').setAttribute('viewBox',`0 0 ${x-1} 10`);
  $('#bc').innerHTML=h;
  $('#bt').textContent=t;
}
function cal(host,curFn,pick,vw){
  const v=vw||(d=>[d.getUTCFullYear(),d.getUTCMonth()])(new Date(curFn()||DT.kc||TD));
  const s=Date.UTC(v[0],v[1],1),n=new Date(Date.UTC(v[0],v[1]+1,0)).getUTCDate(),o=(new Date(s).getUTCDay()+6)%7,rg=host.id=='crg',som=!rg?0:act=='bg'?(DT.kc?DT.kc+D:DT.nn):DT.nn; // không cho chọn ngày vô lý
  host.innerHTML=`<div class="cal">${rg?`<p class="vi">${act=='kc'?'Chọn ngày khởi công':'Chọn hạn bàn giao'}</p>`:''}<header><span>Tháng ${v[1]+1}, ${v[0]}</span><span class="ar"><button type="button" aria-label="Tháng trước"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" aria-label="Tháng sau"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></span></header><div class="cg">${['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<span>${x}</span>`).join('')}${'<i></i>'.repeat(o)}${Array.from({length:n},(_,i)=>{const t=s+i*D,on=rg?t==DT.kc||t==DT.bg:t==DT.nn,mid=rg&&DT.kc&&DT.bg&&t>DT.kc&&t<DT.bg;return `<button type="button" data-t="${t}" ${t<som?'disabled':''} aria-label="${full(t)}" ${on?'aria-pressed="true"':''} class="${on?'on':mid?'in2':''} ${wd(t)?'':'su'} ${t==TD?'td':''}">${i+1}</button>`}).join('')}</div></div>`;
  const [a,b]=host.querySelectorAll('header button');
  const mvv=k=>{const d=new Date(Date.UTC(v[0],v[1]+k,1));cal(host,curFn,pick,[d.getUTCFullYear(),d.getUTCMonth()]);host.querySelectorAll('header button')[k<0?0:1].focus()};
  a.onclick=()=>mvv(-1);b.onclick=()=>mvv(1);
  host.querySelectorAll('.cg button').forEach(x=>x.onclick=()=>pick(+x.dataset.t,v));
}

const rcal=v=>cal($('#crg'),()=>DT[act]||DT.kc,(t,v)=>{
  boNgay='';
  if(act=='kc'){
    DT.kc=t;if(DT.bg&&DT.bg<=t)DT.bg=null;act='bg';upd();rcal(v);
  }else{
    DT.bg=t;$('#crg').hidden=true;upd();$('#bg').focus();
  }
},v);

$('#nn').onclick=()=>{
  const c=$('#cnn');c.hidden=!c.hidden;$('#nn').setAttribute('aria-expanded',!c.hidden);
  if(!c.hidden)cal(c,()=>DT.nn,t=>{DT.nn=t;hopLe();c.hidden=true;$('#nn').setAttribute('aria-expanded',false);upd();$('#nn').focus()});
};
['kc','bg'].forEach(k=>$('#'+k).onclick=()=>{
  const c=$('#crg'),same=act==k&&!c.hidden;act=k;c.hidden=same;upd();if(!same)rcal();
});

/* hồ sơ: giữ file thật để gửi */
const MAX=35*1048576,files={},mb=n=>n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1).replace('.',',')+' MB';
const tenSach=s=>s.normalize('NFC').replace(/[\\/:*?"<>|\u0000-\u001f]/g,'').replace(/\s+/g,' ').trim().replace(/^\.+|[. ]+$/g,'')||'file';
function them(h,ds){const L=files[h]=files[h]||[],qua=[];for(const f of ds){if(f.size>MAX){qua.push(f.name);continue}let t=tenSach(f.name),n=2;const i=t.lastIndexOf('.'),a=i>0?t.slice(0,i).slice(0,90).trimEnd():t.slice(0,90).trimEnd(),b=i>0?t.slice(i):'';t=a+b;while(L.some(x=>x.ten.toLowerCase()==t.toLowerCase()))t=`${a} (${n++})${b}`;L.push({ten:t,f,xong:false})}files[h].qua=qua}
function drawFiles(){$('#fl').textContent='';vals('hs').forEach(h=>{const L=files[h]||[],r=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small'),l=document.createElement('label'),n=document.createElement('input');
b.textContent=h;s.textContent=L.length?`${L.length} file, ${mb(L.reduce((x,y)=>x+y.f.size,0))}: ${L.map(x=>x.ten).join(', ')}`:'Chưa có file';b.append(s);
if(L.qua?.length){const q=document.createElement('small');q.className='qua';q.textContent=`Quá 35 MB, chép bằng máy tính: ${L.qua.join(', ')}`;b.append(q)}
l.textContent=L.length?'Thêm file':'Chọn file';n.type='file';n.multiple=true;if(/Ảnh|tay/.test(h))n.accept='image/*,.pdf';n.setAttribute('aria-label','Chọn file cho '+h);n.onchange=()=>{them(h,[...n.files]);drawFiles()};l.append(n);r.append(b,l);
if(L.length){const x=document.createElement('button');x.type='button';x.className='bo';x.textContent='Bỏ hết';x.onclick=()=>{delete files[h];drawFiles()};r.append(x)}$('#fl').append(r)})}
const NEED=19;let khoa=false;
function doc(){const t=val('tu'),nt=val('nt'),k=val('kieu'),th=t=='PnH'?'PnH':t?(nt=='Thêm mới'?iv('#ntm'):nt):'',ds=k=='Hàng lẻ'?[...vals('hm').filter(x=>x!='Khác'),...(vals('hm').includes('Khác')?iv('#kh').split('\n').map(x=>x.trim()).filter(Boolean):[])]:[];return {th,k,ds,hm:k=='Hàng lẻ'?ds.join(', '):k}}
function upd(){const tk=don=='thietke';$('#dht').textContent='Đơn '+(DON[don]||'').toLowerCase();$('#lhm').textContent=tk?'Hạng mục thiết kế':'Hạng mục thi công';$('#okc').hidden=$('#tkc').hidden=tk;$('#lbg').textContent=tk?'Hạn giao hồ sơ':'Hạn bàn giao dự kiến';$('#tbg').textContent=tk?'Giao hồ sơ':'Bàn giao';$('#dhd').hidden=khoa;const t=val('tu'),nt=val('nt'),k=val('kieu');$('#snt').hidden=t!='Nhà thầu';$('#ntm').hidden=nt!='Thêm mới';$('#shm').hidden=k!='Hàng lẻ';$('#skh').hidden=$('#shm').hidden||!vals('hm').includes('Khác');
[['nn',''],['kc','Chọn ngày'],['bg','Chọn ngày']].forEach(([i,e])=>{const b=$('#'+i);b.innerHTML=`<span class="${DT[i]?'':'no'}">${full(DT[i])||e}</span>${IC}`;b.classList.toggle('act',i!='nn'&&!$('#crg').hidden&&act==i)});
const w=$('#wdx');w.textContent='';w.className='info';if(DT.kc&&DT.bg){let n=0;for(let x=DT.kc;x<=DT.bg;x+=D)if(wd(x))n++;if(n>=NEED)w.textContent=`${n} ngày làm việc, đã trừ Chủ nhật.`;else{let e=DT.kc,c=wd(e)?1:0;while(c<NEED){e+=D;if(wd(e))c++}const b=document.createElement('button');b.type='button';b.textContent=`Đổi hạn thành ${full(e)}`;b.onclick=()=>{DT.bg=e;$('#crg').hidden=true;upd()};w.className='info nhac';w.append(`Hơi gấp: có ${n} ngày làm việc, lịch mẫu từ đặt ván tới bàn giao là ${NEED} ngày. Hạn này vẫn lưu được.`,b)}}else if(boNgay){w.className='info nhac';w.textContent=boNgay}
const {th,hm}=doc(),o={don:DON[don],ct:[val('loai'),iv('#vt')].filter(Boolean).join(' '),kh:[iv('#ten'),iv('#lh')].filter(Boolean).join(', '),nt:th,hm,kc:full(DT.kc),bg:full(DT.bg)};$$('[data-b]').forEach(b=>{const v=o[b.dataset.b];b.textContent=v||'Chưa điền';b.classList.toggle('e',!v)});
const d=new Date(DT.nn);code(`${String(d.getUTCFullYear()).slice(2)}${f2(d.getUTCMonth()+1)}${f2(d.getUTCDate())}${iv('#vt')?'-'+camel(iv('#vt')).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,10):''}`);$('#dy').textContent=f2(d.getUTCDate())+'.'+f2(d.getUTCMonth()+1);
$('#path').textContent=duong();luuNhap()}
const duong=()=>{const d=new Date(DT.nn);return `${d.getUTCFullYear()} T${f2(d.getUTCMonth()+1)}.${f2(d.getUTCDate())} - [${nod(doc().th)||'?'}] ${camel(val('loai'))||'?'}_${camel(iv('#vt'))||'?'} - ${nod(iv('#ten'))||'?'}`};
/* bản nháp: lỡ tắt máy giữa chừng không mất chữ đã điền (file thì phải chọn lại) */
const NK='pnh-nhap-1',O=['ten','lh','ntm','vt','kh'],R=['tu','nt','loai','kieu','hm','gd','hs','ns'];
function luuNhap(){if(khoa)return;try{localStorage.setItem(NK,JSON.stringify({don,o:O.map(x=>$('#'+x).value),r:R.map(vals),d:DT,doi:DT.nn!=TD}))}catch{}}
function moNhap(){try{const j=JSON.parse(localStorage.getItem(NK));if(!j)return;O.forEach((x,i)=>$('#'+x).value=j.o[i]||'');R.forEach((n,i)=>(j.r[i]||[]).forEach(v=>{const e=$$(`input[name=${n}]`).find(e=>e.value==v);if(e)e.checked=true}));DT.kc=j.d.kc;DT.bg=j.d.bg;if(j.doi)DT.nn=j.d.nn;hopLe();if(DON[j.don])don=j.don}catch{}}
$('#f').addEventListener('input',e=>{if(e.target.name=='hs')drawFiles();$('#res').textContent='';upd()});
/* gửi */
let ma=null;const RS=$('#res'),bao=(t,xau)=>{RS.textContent='';const p=document.createElement('p');p.className='info'+(xau?' bad':'');p.textContent=t;RS.append(p)};
const b64=f=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(new Error('Không đọc được file '+f.name));r.readAsDataURL(f)});
const khoaForm=b=>{khoa=b;$('#dhd').hidden=b;$$('#f fieldset').forEach(x=>{if(!x.contains($('#go')))x.disabled=b})};
const nguoi=e=>/network|connection|kết nối|timed? ?out|NetworkError|HTTP 0/i.test(e.message)||!navigator.onLine?'mất mạng':e.message;
$('#go').onclick=async()=>{if(khoa)return;upd();const {th,k,ds,hm}=doc(),m=[['tên khách',nod(iv('#ten'))],['nhà thầu hay PnH',nod(th)],['loại công trình',val('loai')],['vị trí',nod(iv('#vt'))],['hạng mục',hm]].filter(x=>!x[1]).map(x=>x[0]);if(m.length)return bao(`Còn thiếu: ${m.join(', ')}.`,1);
if(!ma){const n=new Date();ma=`${String(n.getFullYear()).slice(2)}${f2(n.getMonth()+1)}${f2(n.getDate())}-${f2(n.getHours())}${f2(n.getMinutes())}${f2(n.getSeconds())}-${Math.random().toString(36).slice(2,6).padEnd(4,'0')}`}
const hs=vals('hs'),L=hs.flatMap(h=>(files[h]||[]).map(x=>({h,x}))),p={id:ma,ban:1,don,ten:iv('#ten'),lienHe:iv('#lh'),nhaThau:th,loai:val('loai'),viTri:iv('#vt'),ngayNhan:iso(DT.nn),hangMuc:{kieu:k,ds},hienTrang:val('gd'),nganSach:val('ns'),khoiCong:iso(DT.kc),banGiao:iso(DT.bg),hoSo:hs,files:L.map(({h,x})=>({loai:h,ten:x.ten,size:x.f.size})),thuMuc:duong(),guiLuc:new Date().toISOString()};
khoaForm(true);const go=$('#go');go.disabled=true;go.textContent='Đang gửi';
try{bao('Đang mở phiếu trên Google Drive');await S('moPhieu',ma);let i=0;for(const {h,x} of L){i++;if(x.xong)continue;bao(`Đang gửi file ${i}/${L.length}: ${x.ten} (${mb(x.f.size)})`);const n=await S('guiFile',ma,h,x.ten,x.f.type,await b64(x.f));if(n!==x.f.size)throw new Error('file '+x.ten+' lên thiếu');x.xong=true}
bao('Đang chốt phiếu');await S('chotPhieu',ma,p)}
catch(e){khoaForm(false);go.disabled=false;go.textContent='Gửi lại';return bao(`Chưa lưu được: ${nguoi(e)}. Phiếu vẫn còn nguyên, bấm Gửi lại, file nào lên rồi thì không gửi nữa.`,1)}
try{localStorage.removeItem(NK)}catch{}ma=null;go.hidden=true;$('#moi').hidden=false;$('#moi').disabled=false;
RS.innerHTML='<ul class="st"><li class="k">Đã lưu phiếu vào Google Drive</li><li>Máy tính bật thì tạo thư mục, chép hồ sơ, mở workspace</li><li>Ripam đọc phiếu, báo còn thiếu gì</li></ul>';$('#tw').insertAdjacentHTML('beforeend','<div class="mk">ĐÃ LƯU</div>');$('#tw').scrollIntoView({block:'center'});nap()};
$('#moi').onclick=()=>{khoaForm(false);$('#f').reset();Object.keys(files).forEach(x=>delete files[x]);TD=homNay();Object.assign(DT,{nn:TD,kc:null,bg:null});boNgay='';$('#crg').hidden=$('#cnn').hidden=true;$('.mk')?.remove();RS.textContent='';$('#moi').hidden=true;const go=$('#go');go.hidden=false;go.disabled=false;go.textContent='Lưu công trình';drawFiles();upd();datDon('');scrollTo(0,0)};
/* phiếu đã gửi */
const themNT=ds=>{const c=$('[data-n=nt]'),co=$$('input[name=nt]').map(i=>i.value.toLowerCase());ds.forEach(v=>{if(!co.includes(v.toLowerCase())&&co.push(v.toLowerCase()))c.insertBefore(nhan('nt',false,v),c.lastChild)})};
async function nap(){const u=$('#ds'),b=$('#lm');b.disabled=true;try{const r=await S('moApp');tenRieng(r);u.textContent='';if(!r.phieu.length){const l=document.createElement('li');l.textContent='Chưa có phiếu nào.';u.append(l)}r.phieu.forEach(x=>{const l=document.createElement('li'),t=document.createElement('b'),s=document.createElement('span');l.className=x.trang=='xong'?'xong':x.trang=='loi'?'loi':'';t.textContent=x.ten;s.textContent=x.ghi;l.append(t,s);u.append(l)})}catch(e){u.textContent='';const l=document.createElement('li');l.textContent='Chưa tải được danh sách: '+nguoi(e);u.append(l)}b.disabled=false}
$('#lm').onclick=nap;document.addEventListener('visibilitychange',()=>{if(document.hidden||khoa)return;const m=homNay();if(m!=TD){if(DT.nn==TD)DT.nn=m;TD=m;upd()}});
addEventListener('beforeunload',e=>{if($('#go').textContent=='Đang gửi'&&!$('#go').hidden)e.preventDefault()});
moNhap();drawFiles();upd();datDon(don);nap().then(()=>{if(!khoa&&!val('nt'))try{const j=JSON.parse(localStorage.getItem(NK)),v=j?.r?.[1]?.[0],e=$$('input[name=nt]').find(e=>e.value==v);if(e){e.checked=true;upd()}}catch{}});

const LICH=(()=>{/* Lịch 17 việc, nghỉ Chủ nhật. Dùng chung cho trang điện thoại và máy tính, sửa ở đây là đủ.
   Khớp sheet Tiến Độ (pnh-baogia/references/excel-noi-bo.md). Việc: [tên, ai làm, số ngày, việc trước]. 0 ngày là mốc. */
const GD = ['Tư vấn, mặt bằng', 'Thiết kế, báo giá', 'Sản xuất', 'Lắp đặt', 'Hoàn thiện'];
const VIEC = [
  [0, 'Gặp khách', 'PnH', 1, []], [0, 'Vẽ 2D mặt bằng', 'PnH', 5], [0, 'Chốt mặt bằng', 'Khách', 6],
  [1, 'Dựng 3D, xuất Scene', 'PnH', 1], [1, 'Render', 'PnH', 1], [1, 'Chỉnh sửa, báo giá', 'PnH', 6], [1, 'Ký hợp đồng, cọc đợt 1', 'PnH', 0],
  [2, 'Đặt ván', 'Cộng sự', 4, [6]], [2, 'Xuất file NC', 'PnH', 1, [6]], [2, 'Đặt phụ kiện', 'Cộng sự', 5, [6]], [2, 'Xưởng gia công, chở lên', 'Xưởng', 2, [7, 8, 9]],
  [3, 'Lắp thùng tủ', 'Cộng sự', 5], [3, 'Cố định thùng, thu đợt 2', 'PnH', 0], [3, 'Đo, gia công đá và kính', 'Thầu phụ', 3], [3, 'Lắp đá, kính', 'Thầu phụ', 2],
  [4, 'Vệ sinh, dặm vá', 'Cộng sự', 2], [4, 'Nghiệm thu, tất toán', 'PnH', 0],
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
/* ==================== TIẾN ĐỘ ==================== */
const {VIEC,GD,lich,truoc,dem}=LICH;
let _E;const ENG={then:f=>(_E??=import('./three.module.min.js').catch(()=>null)).then(f)};
const SL=['Chưa tới','Xong','Đang làm','','Không có'];
const stt=x=>x.s==3?`Trễ ${x.l} ngày`:x.s==2&&x.b>TD?`Từ ${dm(x.b)}`:SL[x.s];
/* Tủ 3D và hình tủ nhỏ. Gốc lấy từ ban-neon.html, từ 2026-12-23 sửa thẳng ở đây (thêm ngăn thư). */
function cab(p){
  const fill=['none','var(--sec)','var(--ac)','var(--bad)'];
  let s='';
  for(let g=0;g<5;g++){
    const a=p.t.filter(x=>x.g==g),h=(54-(a.length-1)*3)/a.length;
    a.forEach((x,i)=>{
      s+=`<rect x="${2+g*22}" y="${(3+i*(h+3)).toFixed(1)}" width="19" height="${h.toFixed(1)}" fill="${fill[x.s]}" stroke="${x.s?fill[x.s]:'var(--ln2)'}" stroke-width="1"/>`;
    });
  }
  return `<svg class="cab" viewBox="0 0 112 64" role="img" aria-label="Xong ${p.k} trên 17 việc"><rect x=".5" y=".5" width="111" height="59" fill="none" stroke="var(--ln2)" stroke-width="1"/>${s}<line x1="0" y1="62" x2="112" y2="62" stroke="var(--tx)" stroke-width="2.5"/></svg>`;
}

const RMO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CAB_THEMES={
  0:{ // Dawn Atrium: warm limestone carcass, slate done, terracotta active
    hemi:[0xfff3e4,0x8c7b6b,1.65],
    key:[0xffeed9,2.4,[-4,5.5,6]],
    rim:[0x94b8d1,0.9,[6,2,-3]],
    carcass:0x36302a, back:0x221d19, plinth:0xdcd2c2, shadow:0x2b2016,
    done:0x4a6b7f, active:0xd96b27, late:0xc02626,
    handleDone:0xe8dfd1, handleAct:0xfff7ed,
    edgeDone:0x7da0b5, edgeAct:0xffd8ba, edgeTodo:0x786c60
  },
  2:{ // Golden Hour Workshop: smoked cedar carcass, muted steel done, amber active
    hemi:[0xffe0bd,0x241812,1.5],
    key:[0xffb878,2.7,[6,3.2,5]],
    rim:[0x7e9eb8,0.85,[-5,3,-3]],
    carcass:0x47382e, back:0x1f1712, plinth:0x1b1410, shadow:0x080504,
    done:0x7892a6, active:0xf09a54, late:0xd93b2e,
    handleDone:0x1b1410, handleAct:0x1a130f,
    edgeDone:0xb5cad9, edgeAct:0xffe2c7, edgeTodo:0x7a6555
  }
};

function Cab(host,pick,initTheme=0){
  const cap=host.querySelector('.cap');
  const me={p:null,g:null,th:initTheme};
  let T3,rd,sc,cm,gp,hl,kl,rl,shellMats={},dr=[],az=-.54,t0=0,run=false,dead=false;
  const base=()=>{cap.textContent='Kéo xoay tủ 3D'};
  base();

  me.set=p=>{me.p=p;me.g=null;if(dead)return fb();if(gp){load();kick(true)}};
  me.focus=g=>{me.g=g;if(gp){paint();draw()}};
  me.theme=t=>{me.th=t;if(gp&&me.p){applyTheme();load();draw()}};

  const fb=()=>{
    host.querySelector('.fb')?.remove();
    host.insertAdjacentHTML('afterbegin',cab(me.p).replace('class="cab"','class="fb"'));
    cap.textContent='';
  };

  function applyTheme(){
    const c=CAB_THEMES[me.th]||CAB_THEMES[0];
    hl.color.setHex(c.hemi[0]);hl.groundColor.setHex(c.hemi[1]);hl.intensity=c.hemi[2];
    kl.color.setHex(c.key[0]);kl.intensity=c.key[1];kl.position.set(...c.key[2]);
    rl.color.setHex(c.rim[0]);rl.intensity=c.rim[1];rl.position.set(...c.rim[2]);
    if(shellMats.carcass)shellMats.carcass.color.setHex(c.carcass);
    if(shellMats.back)shellMats.back.color.setHex(c.back);
    if(shellMats.plinth)shellMats.plinth.color.setHex(c.plinth);
    if(shellMats.shadow)shellMats.shadow.color.setHex(c.shadow);
  }

  ENG.then(m=>{
    try{
      if(!m)throw 0;
      T3=m;
      rd=new T3.WebGLRenderer({antialias:true,alpha:true});
      rd.setPixelRatio(Math.min(devicePixelRatio||1,2));
      host.prepend(rd.domElement);
      sc=new T3.Scene();
      cm=new T3.OrthographicCamera(-2,2,1.5,-1.5,.1,30);
      cm.position.set(0,3.1,8.2);
      cm.lookAt(0,-.14,0);
      hl=new T3.HemisphereLight(0xffffff,0x444444,1.5);sc.add(hl);
      kl=new T3.DirectionalLight(0xffffff,2.4);sc.add(kl);
      rl=new T3.DirectionalLight(0xffffff,0.9);sc.add(rl);
      gp=new T3.Group();sc.add(gp);
      shell();
      applyTheme();
      if(me.p){load();kick(true)}
      new ResizeObserver(size).observe(host);
      size();
    }catch{
      dead=true;
      if(me.p)fb();
    }
  });

  const BW=.64,HH=2.08,DP=.68,X0=-BW*2.5,NH=.36;let ngan=false;
  function box(w,h,d,m,x,y,z){
    const o=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);
    o.position.set(x,y,z);gp.add(o);return o;
  }

  function shell(){
    const c=CAB_THEMES[me.th]||CAB_THEMES[0];
    const m=new T3.MeshStandardMaterial({color:c.carcass,roughness:.72,metalness:.06});
    const bk=new T3.MeshStandardMaterial({color:c.back,roughness:.92});
    const pl=new T3.MeshStandardMaterial({color:c.plinth,roughness:.88});
    const sh=new T3.MeshBasicMaterial({color:c.shadow,transparent:true,opacity:.22});
    shellMats={carcass:m,back:bk,plinth:pl,shadow:sh};

    // Architectural cabinet carcass (5 bays)
    for(let i=0;i<6;i++)box(.034,HH,DP,m,X0+i*BW,0,0);
    box(BW*5+.034,.04,DP+.02,m,0,HH/2+.02,0);
    box(BW*5+.034,.036,DP+.02,m,0,-HH/2,0);
    box(BW*5-.06,.11,DP-.08,bk,0,-HH/2-.07,-.02);
    box(BW*5,HH,.016,bk,0,0,-DP/2);

    // Architectural exhibition plinth & soft floor shadow
    box(BW*5+.68,.06,DP+.76,pl,0,-HH/2-.155,.04);
    const shPlane=new T3.Mesh(new T3.PlaneGeometry(BW*5+1.1,DP+1.2),sh);
    shPlane.rotation.x=-Math.PI/2;
    shPlane.position.set(.12,-HH/2-.19,.08);
    gp.add(shPlane);
  }

  /* ngăn thư: hộc mở nằm trên nóc tủ, mỗi thư khách chưa xử lý là một phong bì */
  function nganThu(){
    ngan=true;gp.position.y=-.18;
    const m=shellMats.carcass,y=HH/2+.04,W=BW*5+.034;
    box(.034,NH,DP,m,-W/2+.017,y+NH/2,0);box(.034,NH,DP,m,W/2-.017,y+NH/2,0);
    box(W,.034,DP+.02,m,0,y+NH+.017,0);box(W-.03,NH,.016,shellMats.back,0,y+NH/2,-DP/2);
  }
  function thu(so,n){
    const y=HH/2+.04+NH/2,sl=Math.min(so,5),w=.44,h=.27;
    for(let i=0;i<sl;i++){
      const N=new T3.Group();N.position.set((i-(sl-1)/2)*BW*.92,y-.01,0);N.rotation.x=-.12;
      const giay=new T3.MeshStandardMaterial({color:0xfff6e2,roughness:.8,emissive:0xfff0d0,emissiveIntensity:.35,transparent:true});
      const b=new T3.Mesh(new T3.BoxGeometry(w,h,.022),giay),o={n:N,x:{g:'thu',s:2,n:'Thư của khách'},i:n+i,m:[giay],z:.34};b.userData=o;N.add(b);
      const e=new T3.LineBasicMaterial({color:0x6b4a2e,transparent:true}),z=.0125,p=(a,b2)=>new T3.Vector3(a,b2,z);
      N.add(new T3.LineSegments(new T3.BufferGeometry().setFromPoints([p(-w/2,h/2),p(0,-.02),p(0,-.02),p(w/2,h/2),p(-w/2,-h/2),p(-w/2,h/2),p(w/2,-h/2),p(w/2,h/2),p(-w/2,-h/2),p(w/2,-h/2),p(-w/2,h/2),p(w/2,h/2)]),e));o.e=e;
      const sap=new T3.MeshStandardMaterial({color:0xd93b2e,roughness:.5,emissive:0xd93b2e,emissiveIntensity:.3,transparent:true}),s=new T3.Mesh(new T3.CylinderGeometry(.036,.036,.014,20),sap);
      s.rotation.x=Math.PI/2;s.position.set(0,-.02,.016);N.add(s);o.m.push(sap);
      gp.add(N);dr.push(o);
    }
  }

  function load(){
    const c=CAB_THEMES[me.th]||CAB_THEMES[0];
    if(me.p.thu!=null&&!ngan)nganThu();
    dr.forEach(o=>{
      gp.remove(o.n);
      o.n.traverse(ch=>{ch.geometry?.dispose();ch.material?.dispose()});
    });
    dr=[];
    let n=0;
    for(let g=0;g<5;g++){
      const a=me.p.t.filter(x=>x.g==g),G=.024,h=(HH-G*(a.length+1))/a.length;
      a.forEach((x,i)=>{
        const N=new T3.Group(),w=BW-.034-G*2,geo=new T3.BoxGeometry(w,h,DP-.04);
        N.position.set(X0+BW*(g+.5),HH/2-G-h/2-i*(h+G),0);
        const o={n:N,x,i:n++,m:[]};
        if(x.s){
          const col=[0,c.done,c.active,c.late][x.s];
          const mt=new T3.MeshStandardMaterial({
            color:col,roughness:.48,metalness:.08,transparent:true,
            emissive:x.s>1?col:0,emissiveIntensity:x.s>1?.18:0
          });
          const b=new T3.Mesh(geo,mt);b.userData=o;N.add(b);
          const hm=new T3.MeshStandardMaterial({
            color:x.s==1?c.handleDone:c.handleAct,roughness:.35,metalness:.4,transparent:true
          });
          const k=new T3.Mesh(new T3.BoxGeometry(.22,.022,.026),hm);
          k.position.set(0,0,DP/2-.01);N.add(k);
          o.m=[mt,hm];
        }else{
          const b=new T3.Mesh(geo,new T3.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));
          b.userData=o;N.add(b);
        }
        const e=new T3.LineBasicMaterial({
          color:x.s==1?c.edgeDone:x.s?c.edgeAct:c.edgeTodo,transparent:true
        });
        N.add(new T3.LineSegments(new T3.EdgesGeometry(geo),e));
        o.e=e;
        o.z=x.s>1?.44:0;
        gp.add(N);dr.push(o);
      });
    }
    if(me.p.thu)thu(me.p.thu,n);
    paint();
  }

  function paint(){
    dr.forEach(o=>{
      const on=me.g==null||o.x.g==me.g||o.x.g=='thu';
      o.m.forEach(m=>{const u=m.userData;u.c??=m.color.clone();u.e??=m.emissiveIntensity;m.color.copy(u.c).multiplyScalar(on?1:.42);m.emissiveIntensity=on?u.e:0});
      o.e.opacity=on?(o.x.s?.72:.65):.3;
    });
  }

  function step(t){
    let go=false;
    dr.forEach(o=>{
      const u=RMO?1:Math.max(0,Math.min(1,(t-t0-o.i*28)/580));
      const e=1-Math.pow(1-u,3);
      if(u<1)go=true;
      o.n.visible=u>0;
      o.n.position.z=.02+(o.x.s?1.55*(1-e):0)+o.z*e;
    });
    return go;
  }

  function draw(){if(!gp||!rd)return;gp.rotation.y=az;rd.render(sc,cm)}
  function kick(r){
    if(r)t0=performance.now();
    if(run)return;
    run=true;
    const f=t=>{const g=step(t);draw();if(g)requestAnimationFrame(f);else run=false};
    requestAnimationFrame(f);
  }
  function size(){
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h||!rd)return;
    rd.setSize(w,h,false);
    const a=w/h,H=Math.max(1.74,2.16/a);
    cm.top=H;cm.bottom=-H;cm.left=-H*a;cm.right=H*a;
    cm.updateProjectionMatrix();
    if(!run)draw();
  }

  let d0=null,moved=false;
  host.addEventListener('pointerdown',e=>{d0=[e.clientX,az];moved=false;host.setPointerCapture(e.pointerId)});
  host.addEventListener('pointerup',e=>{if(d0&&!moved&&pick&&gp){const o=hit(e);if(o)pick(o.x.g)}d0=null});
  host.addEventListener('pointercancel',()=>d0=null);
  function hit(e){
    const b=host.getBoundingClientRect(),r=new T3.Raycaster();
    r.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cm);
    return r.intersectObjects(dr.map(o=>o.n.children[0]))[0]?.object.userData;
  }
  host.addEventListener('pointermove',e=>{
    if(!gp)return;
    if(d0){
      const d=e.clientX-d0[0];
      if(Math.abs(d)>4)moved=true;
      az=Math.max(-1.15,Math.min(1.15,d0[1]+d*.008));
      if(!run)draw();
    }else if(e.pointerType=='mouse'){
      const o=hit(e);
      o?cap.textContent=o.x.g=='thu'?'Thư của khách, bấm để xem':`${o.x.n}: ${stt(o.x).toLowerCase()}`:base();
    }
  });
  host.addEventListener('pointerleave',base);
  return me;
}



/* hàng chờ: bấm xong hiện liền, gửi Google sau; mất mạng thì giữ trong máy, có mạng gửi tiếp */
const HK='pnh-td-cho',MK='pnh-muc-2';let CT=null,cho=[],mo=null,viec=null,dangGui=false,hen=0,lui=null;
try{cho=JSON.parse(localStorage.getItem(HK))||[]}catch{}
const giuCho=()=>{try{localStorage.setItem(HK,JSON.stringify(cho))}catch{}};
function apOp(c,o){if(!c)return;if('xong' in o){if(o.xong)c.xong[o.viec]=o.xong;else delete c.xong[o.viec]}else if('bo' in o){if(o.bo){c.bo[o.viec]=1;delete c.xong[o.viec]}else delete c.bo[o.viec]}else if('so' in o)c.so[o.viec]=o.so;else if('tien' in o){c.tien=(c.tien||[]).filter(x=>x.k!=o.tien.k);c.tien.push(o.tien)}else if('tienXoa' in o)c.tien=(c.tien||[]).filter(x=>x.k!=o.tienXoa);else if('hd' in o)c.hd=o.hd;else if('thu' in o){c.doc=c.doc||{};if(o.doc)c.doc[o.thu]=1;else delete c.doc[o.thu]}else for(const k of ['zalo','khoiCong','banGiao','dung'])if(k in o)c[k]=o[k]}
const luuTT=(t,xau)=>{const e=$('#tdl');e.textContent=t;e.classList.toggle('bad',!!xau)};
async function gui(){if(dangGui||!cho.length)return;dangGui=true;clearTimeout(hen);luuTT('Đang lưu');
try{while(cho.length){const n=cho.length;await S('ghiTienDo',cho.slice(0,n));cho.splice(0,n);giuCho()}luuTT('Đã lưu vào Google Drive')}
catch(e){luuTT(`Chưa lưu được ${cho.length} thay đổi: ${nguoi(e)}. Máy tự gửi lại.`,1);hen=setTimeout(gui,20000)}dangGui=false}
addEventListener('online',gui);
/* ops: việc cần làm; nguoc: cách hoàn tác */
function lamOps(ops,loi,giuBao){const c=CT.find(x=>x.id==ops[0].id),nguoc=ops.map(o=>'xong' in o?[{id:o.id,viec:o.viec,xong:c.xong[o.viec]||''},...(c.bo[o.viec]?[{id:o.id,viec:o.viec,bo:1}]:[])]:'bo' in o?(o.bo?[{id:o.id,viec:o.viec,bo:0},{id:o.id,viec:o.viec,xong:c.xong[o.viec]||''}]:[{id:o.id,viec:o.viec,bo:1}]):'so' in o?[{id:o.id,viec:o.viec,so:c.so[o.viec]||VIEC[o.viec].d}]:'tien' in o?[(x=>x?{id:o.id,tien:x}:{id:o.id,tienXoa:o.tien.k})((c.tien||[]).find(x=>x.k==o.tien.k))]:'tienXoa' in o?(c.tien||[]).filter(x=>x.k==o.tienXoa).map(x=>({id:o.id,tien:x})):'hd' in o?[{id:o.id,hd:c.hd||0}]:'thu' in o?[{id:o.id,thu:o.thu,doc:o.doc?0:1}]:[Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k=='id'?v:c[k]||'']))]).reverse().flat();
ops.forEach(o=>apOp(c,o));cho.push(...ops);giuCho();veHet();gui();if(!giuBao)baoLui(loi,nguoc)}
function baoLui(t,ng){clearTimeout(lui);const b=$('#tl');b.hidden=false;b.querySelector('span').textContent=t;const n=b.querySelector('button');n.textContent='Hoàn tác';n.onclick=()=>{b.hidden=true;lamOps(ng,'',1)};lui=setTimeout(()=>b.hidden=true,9000)}
/* đánh dấu xong, kéo theo các việc trước còn quên */
let bamLuc=0;function danh(c,i,ngay){if(Date.now()-bamLuc<700)return;bamLuc=Date.now();/* bấm đúp không nhảy sang việc kế */const tr=truoc(c,i),ds=[...tr,i];lamOps(ds.map(v=>({id:c.id,viec:v,xong:ngay})),`Xong: ${VIEC[i].n}`+(tr.length?`, kèm ${tr.length} việc trước đó`:''))}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const nut=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b};
const oNgay=(nh,v,f,max)=>{const l=el('label','nhn'),i=el('input','in');l.append(el('span','',nh),i);i.type='date';i.value=v||'';if(max)i.max=max;i.onchange=()=>f(i.value,i);return l};
const h2c=el('div','cv');h2c.append(el('span','cap'));let C2=null,loc=null;
const tenCT=c=>`${c.loai} ${c.viTri}, ${c.ten}`,laTK=c=>c.don=='thietke';
/* thư: tin quan trọng của khách, máy tính lọc từ Zalo rồi bỏ vào */
const thuMoi=c=>(c.thu?.ds||[]).filter(t=>!c.doc?.[t.k]),gioThu=s=>`${s.slice(8,10)}/${s.slice(5,7)} ${s.slice(11,16)}`;let xemThuCu=false;
const denThu=()=>$('#hopthu')?.scrollIntoView({block:'center',behavior:RMO?'auto':'smooth'});
function chonBay(g){loc=g;const w=$('.pj.mo');if(!w)return;w.querySelectorAll('.bays button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g==g));w.querySelectorAll('.vl>li').forEach(x=>x.classList.toggle('off',g!=null&&x.dataset.g!=g));C2&&C2.focus(g)}
function the(c){const L=lich(c,TD),w=el('div','pj'+(mo==c.id?' mo':'')),dg=L.co.filter(x=>x.s==2||x.s==3),tre=dg.find(x=>x.s==3),h=nut('','',()=>{mo=mo==c.id?null:c.id;viec=null;loc=null;ve()});
h.setAttribute('aria-expanded',mo==c.id);h.innerHTML=cab({t:L.co,k:L.xong}).replace('trên 17',`trên ${L.tong}`)+'<span><span class="nm"></span><span class="sm tt"></span><span class="sm bg"></span></span><svg class="vv" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>';
h.querySelector('.nm').textContent=tenCT(c);const t=h.querySelector('.tt');t.textContent=tre?`Trễ ${tre.l} ngày: ${tre.n[0].toLowerCase()+tre.n.slice(1)}`:`${laTK(c)?'Đơn thiết kế, xong':'Xong'} ${L.xong} trên ${L.tong} việc`;if(tre)t.classList.add('late');
const g=h.querySelector('.bg');g.textContent=`Dự kiến ${laTK(c)?'giao hồ sơ':'bàn giao'} ${dm(L.du)}`+(c.banGiao?L.treHan?`, trễ ${L.treHan} ngày so với hạn ${dm(LICH.so(c.banGiao))}`:`, kịp hạn ${dm(LICH.so(c.banGiao))}`:'');if(L.treHan)g.classList.add('qh');
const nt=thuMoi(c).length;if(nt){const s=el('span','sm bt',`${nt} thư mới của khách`);s.insertAdjacentHTML('afterbegin',THU);g.after(s)}
w.append(h);const a=el('div','xn');dg.forEach(x=>{const b=nut('x1','',()=>danh(c,x.i,iso(TD)));const o=el('span');o.append(el('b','',x.n),el('small','',(x.b>TD?`${x.w}, bắt đầu ${dm(x.b)}`:x.d?`${x.w}, hạn ${dm(x.due)}`:x.w)+'. Bấm khi làm xong'));b.append(o);b.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>');a.append(b)});w.append(a);
if(mo==c.id)w.append(chiTiet(c,L));return w}
function chiTiet(c,L){const d=el('div','det'),by=el('div','bays'),u=el('ul','vl');
GD.forEach((n,g)=>{const a=L.co.filter(x=>x.g==g);if(!a.length)return;const b=nut('','',()=>chonBay(loc===g?null:g));b.dataset.g=g;b.setAttribute('aria-pressed','false');b.append(n,el('b','',`${a.filter(x=>x.s==1).length}/${a.length}`));by.append(b)});
L.t.forEach(x=>{if(x.i>LICH.cuoi(c))return;const l=el('li','v'+x.s),k=nut('tk','',()=>x.s==1?lamOps([{id:c.id,viec:x.i,xong:''}],`Bỏ dấu xong: ${x.n}`):danh(c,x.i,iso(TD))),m=nut('ro','',()=>{viec=viec==x.i?null:x.i;ve()});l.dataset.g=x.g;
if(x.s==4)k.disabled=true;k.setAttribute('aria-label',(x.s==1?'Bỏ dấu xong: ':'Đánh dấu xong: ')+x.n);k.setAttribute('aria-pressed',x.s==1);k.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>';
m.setAttribute('aria-expanded',viec==x.i);const s=el('span');s.append(el('b','',x.n),el('small','',x.s==4?x.w:x.s==1?`${x.w}, xong ${dm(x.e)}`:x.d?`${x.w}, ${dm(x.b)} tới ${dm(x.s==3?x.due:x.e)}`:`${x.w}, mốc ${dm(x.due)}`));m.append(s,el('i',x.s==3?'late':'',stt(x)));l.append(k,m);if(viec==x.i)l.append(suaViec(c,x));u.append(l)});
const f=el('div','ngc');laTK(c)||f.append(oNgay('Ngày khởi công',c.khoiCong,v=>lamOps([{id:c.id,khoiCong:v}],'Đã đổi ngày khởi công')));f.append(oNgay(laTK(c)?'Hạn giao hồ sơ':'Hạn bàn giao',c.banGiao,v=>lamOps([{id:c.id,banGiao:v}],'Đã đổi hạn bàn giao')));
d.append(h2c,hopThu(c),by,u,f,oZalo(c),nut('bo','Dừng theo dõi công trình này',()=>{mo=null;lamOps([{id:c.id,dung:iso(TD)}],'Đã dừng theo dõi '+tenCT(c))}));return d}
const THU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 6l9 7 9-7"/></svg>';
function hopThu(c){const b=el('section','ht'),ds=(c.thu?.ds||[]).slice().reverse(),moi=thuMoi(c),cu=ds.filter(t=>!moi.includes(t));b.id='hopthu';
b.append(el('h4','',moi.length?`Ngăn thư: ${moi.length} thư mới`:'Ngăn thư trống'));
const u=el('ul');const la=(t,cuR)=>{const l=el('li',cuR?'cu':''),h=el('div','hd');h.append(el('b','',t.loai),el('small','',gioThu(t.luc)));l.append(h,el('p','',t.tom));if(t.trich)l.append(el('q','',t.trich));const r=el('div','ch3');r.append(el('span','',`Sửa ${t.anh.join(' và ')}`),nut('',cuR?'Để lại vào ngăn':'Đã xử lý',()=>lamOps([{id:c.id,thu:t.k,doc:cuR?0:1}],cuR?'Đã để thư lại vào ngăn':'Đã xử lý thư: '+t.loai.toLowerCase())));l.append(r);return l};
ds.filter(t=>moi.includes(t)).forEach(t=>u.append(la(t)));if(xemThuCu)cu.forEach(t=>u.append(la(t,1)));b.append(u);
if(cu.length)b.append(nut('bo',xemThuCu?'Ẩn thư đã xử lý':`Xem ${cu.length} thư đã xử lý`,()=>{xemThuCu=!xemThuCu;ve()}));return b}
/* chỉ chat được ghi tên ở đây mới bị đọc */
function oZalo(c){const l=el('label','nhn zl'),i=el('input','in'),s=el('small','',!c.zalo?'Để trống là không theo dõi. Ghi đúng tên hiện trong Zalo.':c.thu?.tt?c.thu.tt:c.thu?.xem?`Đang theo dõi, máy đọc lần cuối ${gioThu(c.thu.xem)}. Máy chỉ đọc, không nhắn.`:'Đã ghi, chờ máy tính đọc lần đầu. Máy chỉ đọc, không nhắn.');
if(c.zalo&&c.thu?.tt)s.className='qh';i.value=c.zalo||'';i.maxLength=80;i.autocomplete='off';i.placeholder='Tên trong danh sách chat';i.onchange=()=>{const v=i.value.trim();if(v!=(c.zalo||''))lamOps([{id:c.id,zalo:v}],v?'Sẽ theo dõi chat '+v:'Đã thôi theo dõi Zalo')};l.append(el('span','','Tên chat Zalo với khách'),i,s);return l}
function suaViec(c,x){const p=el('div','sv');if(x.s!=4)p.append(oNgay(x.s==1?'Đã xong ngày':'Xong ngày khác',x.s==1?c.xong[x.i]:'',(v,i)=>{if(!v)return;if(v>iso(TD)){i.value='';return baoLui2('Ngày xong không thể sau hôm nay')}x.s==1?lamOps([{id:c.id,viec:x.i,xong:v}],`${x.n}: xong ngày ${v.split('-').reverse().slice(0,2).join('/')}`):danh(c,x.i,v)},iso(TD)));
if(x.d&&x.s!=1&&x.s!=4){const r=el('div','bd'),dat=n=>lamOps([{id:c.id,viec:x.i,so:n}],`${x.n}: ${n} ngày`),a=nut('','−',()=>dat(x.d-1)),b=nut('','+',()=>dat(x.d+1));a.disabled=x.d<=1;b.disabled=x.d>=90;a.setAttribute('aria-label','Bớt một ngày');b.setAttribute('aria-label','Thêm một ngày');r.append(el('span','','Làm trong'),a,el('b','',`${x.d} ngày`),b);p.append(r)}
if(x.i&&x.i<LICH.cuoi(c))p.append(nut('bo',x.s==4?'Công trình này có việc này':'Công trình này không có việc này',()=>lamOps([{id:c.id,viec:x.i,bo:x.s==4?0:1}],x.s==4?`Đã thêm lại: ${x.n}`:`Bỏ khỏi lịch: ${x.n}`)));return p}
function baoLui2(t){clearTimeout(lui);const b=$('#tl');b.hidden=false;b.querySelector('span').textContent=t;const n=b.querySelector('button');n.textContent='Đóng';n.onclick=()=>b.hidden=true;lui=setTimeout(()=>b.hidden=true,5000)}
function ve(){const u=$('#pj');if(!CT)return;h2c.remove();const ds=CT.map(c=>({c,L:lich(c,TD)})),lam=ds.filter(x=>!x.c.dung&&!x.L.het).sort((a,b)=>{const t=x=>Math.max(0,...x.L.co.map(y=>y.l));return t(b)-t(a)||a.L.du-b.L.du}),cu=ds.filter(x=>x.c.dung||x.L.het);
u.textContent='';if(!lam.length)u.append(el('p','info','Chưa có công trình nào đang làm. Lưu phiếu ở mục Tạo mới là công trình hiện ở đây.'));lam.forEach(x=>u.append(the(x.c)));
const o=$('#cu');o.hidden=!cu.length;o.querySelector('summary').textContent=`Đã xong, đã dừng (${cu.length})`;const l=o.querySelector('ul');l.textContent='';cu.forEach(({c,L})=>{const i=el('li',c.dung?'':'xong');i.append(el('b','',tenCT(c)),el('span','',c.dung?`Dừng ngày ${dm(LICH.so(c.dung))}, xong ${L.xong} trên ${L.tong} việc`:`${laTK(c)?'Đơn thiết kế, giao hồ sơ':'Nghiệm thu'} ngày ${dm(L.du)}`),nut('bo',c.dung?'Theo dõi lại':laTK(c)?'Mở lại bước cuối':'Mở lại bước nghiệm thu',()=>lamOps([c.dung?{id:c.id,dung:''}:{id:c.id,viec:LICH.cuoi(c),xong:''}],'Đã mở lại '+tenCT(c))));l.append(i)});
const c=lam.find(x=>x.c.id==mo);if(c){C2??=Cab(h2c,g=>g=='thu'?denThu():chonBay(loc===g?null:g),2);C2.set({t:c.L.co,k:c.L.xong,thu:thuMoi(c.c).length});chonBay(loc)}}
const veHet=()=>{if(CT)$$('.nav button')[2].classList.toggle('co',CT.some(c=>!c.dung&&thuMoi(c).length));$('#s1').hidden||ve();$('#s2').hidden||veTQ();$('#s3').hidden||veLN()};
let napTD=false;async function moTD(){if(napTD)return;napTD=true;const nb=b=>$$('.lt').forEach(x=>x.disabled=b);nb(true);if(!CT)luuTT('Đang tải công trình');
try{if(cho.length)await gui();const r=await S('moTienDo');cho.forEach(o=>apOp(r.find(x=>x.id==o.id),o));CT=r;veHet();if(!cho.length)luuTT('')}catch(e){luuTT('Chưa tải được tiến độ: '+nguoi(e)+'. Bấm Làm mới để thử lại.',1)}nb(false);napTD=false}
$$('.lt').forEach(b=>b.onclick=moTD);
function muc(i,dau){$$('.nav button').forEach((b,j)=>j==i?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));$('#s2').hidden=i!=0;$('#s0').hidden=i!=1;$('#s1').hidden=i!=2;$('#s3').hidden=i!=3;$('#tdl').hidden=i==1;$('.app').dataset.room=document.documentElement.dataset.room=i;$('meta[name=theme-color]').content=['#f2ece2','#e9eeec','#211a16','#11161e'][i];$('#tl').hidden=true;try{localStorage.setItem(MK,i)}catch{}if(!dau)scrollTo(0,0);if(i!=1){veHet();moTD()}}
$$('.nav button').forEach((b,i)=>b.onclick=()=>muc(i));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('#s0').hidden){TD=homNay();moTD()}});

/* ==================== BIÊN ĐỘ LỢI NHUẬN ====================
   Lãi = giá trị hợp đồng (chưa ghi thì lấy tiền đã thu) trừ tiền ra. Chỉ tính công trình đã nghiệm thu và có đủ hai đầu. */
let chonLN=null,namLN=null;
const bd1=n=>n.toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1}).replace('-','−');
function soLN(c){const L=lich(c,TD),V=cong2(c,'vao'),C=cong2(c,'ra'),R=c.hd||V;return {c,L,V,C,R,lai:R-C,m:R?(R-C)/R*100:0,ten:`${c.loai} ${c.viTri}`,nam:(c.xong[16]||iso(L.du)).slice(0,4)}}
function veLN(){if(!CT)return;const ds=CT.map(soLN),xg=ds.filter(x=>x.L.het&&!x.c.dung),dt=x=>x.R>0&&(x.C>0||laTK(x.c)),du=xg.filter(dt),thieu=[...xg.filter(x=>!dt(x)),...ds.filter(x=>x.c.dung&&(x.V||x.C))],lam=ds.filter(x=>!x.L.het&&!x.c.dung&&(x.V||x.C||x.c.hd));
const ns=[...new Set(du.map(x=>x.nam))].sort().reverse();if(!ns.includes(namLN))namLN=ns[0];const N=$('#lnam');N.hidden=ns.length<2;N.textContent='';ns.forEach(n=>{const l=nhan('lnnam',false,n);l.firstChild.checked=n==namLN;l.firstChild.onchange=()=>{namLN=n;chonLN=null;veLN()};l.lastChild.textContent='Năm '+n;N.append(l)});
const D1=du.filter(x=>x.nam==namLN).sort((a,b)=>a.L.du-b.L.du);$('#ln').hidden=!D1.length;$('#lnr').hidden=!!D1.length;
if(D1.length){const R=D1.reduce((s,x)=>s+x.R,0),C=D1.reduce((s,x)=>s+x.C,0),lai=R-C,p=$('#mp'),t=$('#mt');p.textContent=bd1(lai/R*100);p.append(el('small','','%'));p.classList.toggle('am',lai<0);
t.textContent='';t.append(lai<0?'Lỗ ':'Lãi ',el('b','',tr(Math.abs(lai))+' triệu'),` trên ${tr(R)} triệu doanh thu, ${D1.length} công trình.`);/* phí thiết kế không chia, chỉ chia lãi thi công */
const laiC=D1.reduce((s,x)=>s+(laTK(x.c)?0:x.lai),0);if(laiC>0&&RIENG.chia&&RIENG.congSu)t.append(` Chia ${RIENG.chia/10}:${10-RIENG.chia/10} với ${RIENG.congSu}${laiC==lai?'':' phần thi công'}, PnH giữ `,el('b','',tr(lai-laiC*(100-RIENG.chia)/100)+' triệu'),'.');
veCot(D1,lai/R*100);const u=$('#lnd');u.textContent='';D1.forEach(x=>{const mo=chonLN==x.c.id,l=el('li',mo?'on':''),b=nut('','',()=>bamLN(x.c.id)),s=el('span');b.setAttribute('aria-expanded',mo);s.append(el('b','',x.ten),el('small','',`${x.c.ten}, thu ${tr(x.R)}, chi ${tr(x.C)}`));b.append(s,el('strong',x.lai<0?'am':'',(x.lai>0?'+':'')+tr(x.lai)),el('i','',bd1(x.m)+'%'));l.append(b);if(mo)l.append(ctLN(x));u.append(l)})}
dsLN($('#lnt'),thieu,x=>x.c.dung?`Đã dừng. Vào ${tr(x.V)}, ra ${tr(x.C)} triệu`:(laTK(x.c)?'Đã giao hồ sơ, còn thiếu ':'Đã nghiệm thu, còn thiếu ')+[!x.R&&(laTK(x.c)?'phí thiết kế':'giá trị hợp đồng'),!x.C&&!laTK(x.c)&&'tiền ra'].filter(Boolean).join(' và '),x=>!x.c.dung);
dsLN($('#lnl'),lam,x=>x.R?`Đã chi ${tr(x.C)} trên ${tr(x.R)} triệu ${x.c.hd?'hợp đồng':'khách đã đưa'}`:`Đã chi ${tr(x.C)} triệu, chưa ghi giá trị hợp đồng`,()=>true,1)}
function dsLN(s,a,chu,ghi,thanh){s.hidden=!a.length;const u=s.querySelector('ul');u.textContent='';a.forEach(x=>{const l=el('li'),d=el('div');d.append(el('b','',tenCT(x.c)),el('small',thanh&&x.R&&x.C>x.R?'am':'',chu(x)+(thanh&&x.R&&x.C>x.R?`, vượt ${tr(x.C-x.R)}`:'')));l.append(d);if(ghi(x))l.append(nut('','Ghi tiền',()=>{muc(0);chonCT=x.c.id;moTien()}));if(thanh&&x.R){const i=el('i'),j=el('i');j.style.width=Math.min(100,x.C/x.R*100)+'%';if(x.C>x.R)j.className='am';i.append(j);l.append(i)}u.append(l)})}
const bamLN=id=>{chonLN=chonLN==id?null:id;veLN()};
/* chi tiết: sửa giá trị quyết toán khi có phát sinh hay bớt cho khách */
function ctLN(x){const d=el('div','lnc'),no=x.c.hd?x.c.hd-x.V:0;if(no)d.append(el('p',no>0?'no':'',no>0?`Khách còn thiếu ${tr(no)} triệu. Lãi ở trên tính như đã thu đủ.`:`Đã thu hơn giá trị hợp đồng ${tr(-no)} triệu. Có phát sinh thì sửa số dưới.`));
if(!x.c.hd)d.append(el('p','','Chưa ghi giá trị hợp đồng, đang lấy tiền khách đã đưa làm doanh thu.'));
const l=el('label','nhn'),i=el('input','in'),e=el('p','gb'),r=el('div','hg');l.append(el('span','','Giá trị quyết toán, triệu đồng'),i);i.inputMode='decimal';i.autocomplete='off';i.value=x.c.hd?tr(x.c.hd).replace(/\./g,''):'';e.setAttribute('role','alert');
r.append(l,nut('','Lưu',()=>{const n=docTien(i.value);if(!n||n>1e11)return e.textContent='Số tiền chưa đúng.';if(n==x.c.hd)return bamLN(x.c.id);lamOps([{id:x.c.id,hd:n}],`Giá trị quyết toán: ${tr(n)} triệu`)}));d.append(r,e);return d}
/* cột: rộng theo doanh thu, cao theo biên độ; nhiều công trình thì kéo ngang */
function veCot(A,tb){const s=$('#amp'),h=s.closest('.cuon'),rong=h.clientWidth;if(!rong)return;const n=A.length,gp=8,dx=8,dy=7,W=Math.max(rong,n*62),H=260;s.style.width=W+'px';s.setAttribute('viewBox',`0 0 ${W} ${H}`);
const hi=Math.max(10,...A.map(x=>x.m)),lo=Math.min(0,...A.map(x=>x.m)),tren=40,duoi=lo<0?16:26,k=(H-tren-duoi-(lo<0?20:0))/(hi-lo),y0=tren+hi*k,T=A.reduce((a,x)=>a+x.R,0),min=46,tu=W-gp*(n-1)-dx;
/* cột nhỏ giữ tối thiểu 46px để bấm được, phần còn lại chia theo doanh thu */
let w=A.map(()=>0),con=tu,tong=T,nho=new Set();for(let doi=true;doi;){doi=false;A.forEach((x,i)=>{if(!nho.has(i)&&x.R/tong*con<min){nho.add(i);w[i]=min;con-=min;tong-=x.R;doi=true}})}A.forEach((x,i)=>{if(!nho.has(i))w[i]=x.R/tong*con});
let X=0;const g=A.map((x,i)=>{const c=w[i],q=Math.max(2,Math.abs(x.m)*k),up=x.m>=0,a=X;X+=c+gp;return `<g data-i="${i}" opacity="${chonLN==null||chonLN==x.c.id?1:.32}"><rect x="${a}" y="0" width="${c+dx}" height="${H}" fill="#000" fill-opacity="0"/>${up?`<polygon points="${a+c},${y0-q} ${a+c+dx},${y0-q-dy} ${a+c+dx},${y0-dy} ${a+c},${y0}" fill="#9a7644"/><polygon points="${a},${y0-q} ${a+dx},${y0-q-dy} ${a+c+dx},${y0-q-dy} ${a+c},${y0-q}" fill="#f5d9a8"/><rect x="${a}" y="${y0-q}" width="${c}" height="${q}" fill="url(#mg-up)"/>`:`<polygon points="${a+c},${y0} ${a+c+dx},${y0-dy} ${a+c+dx},${y0+q-dy} ${a+c},${y0+q}" fill="#8c251f"/><rect x="${a}" y="${y0}" width="${c}" height="${q}" fill="url(#mg-dn)"/>`}<text class="v" x="${a}" y="${up?y0-q-13:y0-12}">${bd1(x.m)}%</text><text x="${a+c/2}" y="${up?y0+18:y0+q+16}" text-anchor="middle">${i+1}</text></g>`}).join('');
const av=y0-tb*k;s.innerHTML=`<defs><linearGradient id="mg-up" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c387"/><stop offset="1" stop-color="#b88b4f"/></linearGradient><linearGradient id="mg-dn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9463e"/><stop offset="1" stop-color="#942620"/></linearGradient></defs>${n>1?`<line x1="0" y1="${av}" x2="${W}" y2="${av}" stroke="#9cc3df" stroke-width="1.3" stroke-dasharray="5 5"/>`:''}${g}<line x1="0" y1="${y0}" x2="${W}" y2="${y0}" stroke="#eef3f8" stroke-width="2"/>`;
s.setAttribute('role','img');s.setAttribute('aria-label',A.map((x,i)=>`${i+1}. ${x.ten}: ${bd1(x.m)}%`).join('; '));s.querySelectorAll('g').forEach(e=>e.onclick=()=>bamLN(A[+e.dataset.i].c.id))}
addEventListener('resize',()=>{if(!$('#s3').hidden)veLN()});
/* ==================== TỔNG QUAN ==================== */
let C1=null,chonCT=null,sel=11,pos=8,lastW=0,xemHet=false,tien=null;
const tr=n=>(n/1e6).toLocaleString('vi-VN',{maximumFractionDigits:1}).replace('-','−'),dong=n=>n.toLocaleString('vi-VN');
/* '12,5' là 12,5 triệu; '12.500.000' hay '12500000' là đồng */
function docTien(s){s=s.trim().replace(/\s/g,'');if(!/^\d[\d.,]*$/.test(s))return 0;const nhom=/^\d{1,3}([.,]\d{3}){2,}$/.test(s);let n=nhom?+s.replace(/[.,]/g,''):+s.replace(',','.');if(!isFinite(n))return 0;return Math.round(n>=1e5?n:n*1e6)}
const cong2=(c,l)=>(c.tien||[]).filter(x=>x.l==l).reduce((a,x)=>a+x.so,0);
const moKhoan=()=>CT.flatMap(c=>(c.tien||[]).map(x=>({c,x}))).sort((a,b)=>a.x.ngay<b.x.ngay?1:a.x.ngay>b.x.ngay?-1:a.x.k<b.x.k?1:-1);
function veTQ(){if(!CT)return;const ds=CT.map(c=>({c,L:lich(c,TD)})).filter(x=>!x.c.dung&&!x.L.het).sort((a,b)=>a.L.du-b.L.du);
$('#tqr').hidden=!!ds.length;$('#stg').hidden=!ds.length;
if(ds.length){const h=ds.find(x=>x.c.id==chonCT)||ds[0];chonCT=h.c.id;const t=$('#tabs');t.textContent='';ds.forEach(x=>{const b=nut('','',()=>{chonCT=x.c.id;veTQ()}),v=cong2(x.c,'vao');b.setAttribute('aria-pressed',x==h);b.append(`${x.c.loai} ${x.c.viTri}`,el('small','',x.c.hd?`Thu ${tr(v)}/${tr(x.c.hd)} triệu`:v?`Đã thu ${tr(v)} triệu`:x.c.ten));t.append(b)});
const r=$('#rd'),L=h.L,q=L.co.find(x=>x.s==3)||L.co.find(x=>x.s==2);r.textContent='';const p=el('b','',Math.round(L.xong/L.tong*100));p.append(el('small','','%'));r.append(p,el('strong','',tenCT(h.c)),el('span',q.s==3?'late':'',(q.s==3?`Trễ ${q.l} ngày: `:q.b>TD?`Từ ${dm(q.b)}: `:'Đang làm: ')+q.n[0].toLowerCase()+q.n.slice(1)),el('span','frac',`Xong ${L.xong}/${L.tong} việc, dự kiến bàn giao ${dm(L.du)}`));
C1??=Cab($('#c1'),null,0);C1.set({t:L.co,k:L.xong})}
veHan(ds);veTien(ds);veXL()}
function veHan(ds){const a=ds.flatMap(({c,L})=>[...L.co.filter(x=>x.s==2||x.s==3).map(x=>({c,n:x.n,e:x.due,l:x.l})),...L.co.filter(x=>x.s==0&&!x.d).slice(0,1).map(x=>({c,n:x.n,e:x.e,l:0})),...(c.banGiao?[{c,n:'Hạn bàn giao cho khách',e:LICH.so(c.banGiao),l:dem(LICH.so(c.banGiao),TD)}]:[])]).sort((x,y)=>y.l-x.l||x.e-y.e).slice(0,6),u=$('#due');u.textContent='';$('#hanr').hidden=!!a.length;
a.forEach(x=>{const l=el('li',x.l?'x':''),n=Math.round((x.e-TD)/D),b=el('b','',x.l||(n>0?n:'Nay')),m=nut('dn','',()=>{mo=x.c.id;viec=null;loc=null;muc(2);const e=$('.pj.mo');e&&e.scrollIntoView({block:'start'})}),s=el('span');if(x.l||n>0)b.append(el('small','',x.l?'trễ':'ngày'));s.append(el('span','nm',x.n),el('span','sm',`${tenCT(x.c)}, ${dm(x.e)}`));m.append(b,s);l.append(m);u.append(l)})}
/* tiền: chỉ những khoản mày tự ghi */
function veTien(ds){const kh=moKhoan(),co=kh.length>0;$('#tr').hidden=co;$('#tc').hidden=$('#t12').hidden=!co;const u=$('#kt');u.textContent='';if(!co)return;
const a=ds.reduce((s,x)=>s+cong2(x.c,'vao'),0),b=ds.reduce((s,x)=>s+cong2(x.c,'ra'),0),c=a-b,mx=Math.max(a,b,1),am=c<0;
$('#cash').innerHTML='';for(const [n,v,k] of [['Đã vào',a,'vao'],['Đã ra',b,'ra']]){const r=el('div','cb '+k),i=el('i');i.style.width=Math.max(v?2:0,v/mx*100)+'%';r.append(el('span','',n),el('b','',tr(v)),i);$('#cash').append(r)}
const g=el('div','giu'+(am?' am':''));g.append(el('span','',am?'Đang bù':'Còn giữ'),el('b','',tr(Math.abs(c))),el('small','','triệu'));$('#cash').append(g);
kh.slice(0,xemHet?200:4).forEach(({c,x})=>{const l=el('li',x.l),s=nut('kh','',()=>moTien({c,x})),n=loaiCua(x);s.append(el('b','',x.ghi||n||(x.l=='vao'?'Khách đưa':'Chi công trình')),el('small','',[x.ghi&&n,tenCT(c),dm(LICH.so(x.ngay))].filter(Boolean).join(', ')));if(!n)s.append(el('small','thieu',x.l=='vao'?'Chưa chọn đợt, bấm để chọn':'Chưa chọn loại chi, bấm để chọn'));l.append(s,el('strong','',(x.l=='vao'?'+':'−')+tr(x.so)));const z=nut('xo','×',()=>lamOps([{id:c.id,tienXoa:x.k}],`Đã xoá khoản ${tr(x.so)} triệu`));z.setAttribute('aria-label',`Xoá khoản ${tr(x.so)} triệu`);l.append(z);u.append(l)});
if(kh.length>4){const l=el('li','xt');l.append(nut('bo',xemHet?'Thu gọn':`Xem cả ${kh.length} khoản`,()=>{xemHet=!xemHet;veTQ()}));u.append(l)}duLieu();chart()}
/* 12 tháng: xem 4 tháng, kéo qua lại */
let IN=[],OU=[],MO=[];const scr=$('#scr');
function duLieu(){const n=new Date(TD);MO=[...Array(12)].map((_,i)=>{const d=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()-11+i,1));return [d.getUTCMonth()+1,d.getUTCFullYear()]});const t=l=>MO.map(([m,y])=>moKhoan().filter(({x})=>x.l==l&&x.ngay.startsWith(`${y}-${f2(m)}`)).reduce((s,{x})=>s+x.so,0)/1e6);IN=t('vao');OU=t('ra');
const mx=Math.max(1,...IN,...OU),gon=v=>v?(v>0?'+':'−')+Math.abs(v).toLocaleString('vi-VN',{maximumFractionDigits:Math.abs(v)<10?1:0}):'0',k=$('#cols');k.textContent='';IN.forEach((v,i)=>{const b=nut('','',()=>{if(!mv){sel=i;chart()}});b.setAttribute('aria-label',`Tháng ${MO[i][0]}: vào ${tr(v*1e6)}, ra ${tr(OU[i]*1e6)} triệu`);b.append(el('span','mo',`Tháng ${MO[i][0]}`),el('span','nt'+(v<OU[i]?' neg':''),gon(v-OU[i])));k.append(b)});
$('#mini').innerHTML=IN.map((v,i)=>`<span><i style="height:${v/mx*100}%;background:var(--chart-in)"></i><i style="height:${OU[i]/mx*100}%;background:var(--chart-ou)"></i></span>`).join('')+'<em></em>'}
function mono(P){
  const n=P.length,m=[],s=[];
  for(let i=0;i<n-1;i++)s.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
  m[0]=s[0];m[n-1]=s[n-2];
  for(let i=1;i<n-1;i++)m[i]=s[i-1]*s[i]<=0?0:2*s[i-1]*s[i]/(s[i-1]+s[i]);
  let d=`M${P[0]}`;
  for(let i=0;i<n-1;i++){
    const h=(P[i+1][0]-P[i][0])/3;
    d+=`C${P[i][0]+h} ${P[i][1]+m[i]*h} ${P[i+1][0]-h} ${P[i+1][1]-m[i+1]*h} ${P[i+1]}`;
  }
  return d;
}

function chart(){const W=$('#trk').clientWidth;if(!W||!MO.length)return;const mx=Math.max(1,...IN,...OU),Y=v=>226-v/mx*132,c=W/12,X=i=>c*(i+.5),a=mono(IN.map((v,i)=>[X(i),Y(v)])),b=mono(OU.map((v,i)=>[X(i),Y(v)])),x=X(sel);
$('#cv').innerHTML=`<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--chart-in)" stop-opacity=".28"/><stop offset="1" stop-color="var(--chart-in)" stop-opacity="0"/></linearGradient></defs>${[0,.5,1].map(v=>`<line x1="0" y1="${Y(v*mx)}" x2="${W}" y2="${Y(v*mx)}" stroke="var(--grid-line)"/>`).join('')}<path d="${a}V${Y(0)}H${X(0)}Z" fill="url(#ga)"/><line x1="${x}" y1="${Y(IN[sel])}" x2="${x}" y2="${Y(0)}" stroke="var(--ac)" stroke-width="1.5" stroke-dasharray="3 3"/><path d="${b}" fill="none" stroke="var(--chart-ou)" stroke-width="2.4" stroke-dasharray="6 5"/><path d="${a}" fill="none" stroke="var(--chart-in)" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${Y(OU[sel])}" r="4.5" fill="var(--chart-ou)" stroke="var(--sf)" stroke-width="2.5"/><circle cx="${x}" cy="${Y(IN[sel])}" r="6.5" fill="var(--sf)" stroke="var(--chart-in)" stroke-width="4"/>`;
const t=$('#tip');t.innerHTML=`Vào <b>${tr(IN[sel]*1e6)}</b> · Ra <b>${tr(OU[sel]*1e6)}</b>`;const hw=t.offsetWidth/2+6;t.style.left=Math.max(hw,Math.min(W-hw,x))+'px';t.style.top=Math.max(58,Math.min(Y(IN[sel]),Y(OU[sel]))-14)+'px';$$('#cols button').forEach((b,i)=>b.setAttribute('aria-pressed',i==sel));if(W!=lastW){lastW=W;scr.scrollLeft=pos*c}range()}
function range(){const c=$('#trk').clientWidth/12;if(!c||!MO.length)return pos;const i=Math.max(0,Math.min(8,Math.round(scr.scrollLeft/c))),s=a=>a.slice(i,i+4).reduce((x,y)=>x+y,0)*1e6,v=s(IN),r=s(OU);$('#rg').textContent=`Tháng ${MO[i][0]} đến tháng ${MO[i+3][0]}/${MO[i+3][1]}: vào ${tr(v)}, ra ${tr(r)}, ${v<r?'hụt':'dư'} ${tr(Math.abs(v-r))} triệu`;const e=$('#mini em');if(e)e.style.left=scr.scrollLeft/(c*12)*100+'%';$('#pv').disabled=scr.scrollLeft<4;$('#nx').disabled=scr.scrollLeft>c*8-4;return i}
scr.addEventListener('scroll',()=>{if(lastW&&$('#trk').clientWidth==lastW)pos=range()});
const goScr=i=>{
  const c=$('#trk').clientWidth/12,a=scr.scrollLeft,b=c*Math.max(0,Math.min(8,i)),t0=performance.now();
  scr.style.scrollSnapType='none';
  const f=()=>{
    const u=RMO?1:Math.min(1,(performance.now()-t0)/400);
    scr.scrollLeft=a+(b-a)*(1-Math.pow(1-u,3));
    pos=range();
    if(u<1&&!dg)requestAnimationFrame(f);else scr.style.scrollSnapType='';
  };
  f();
};
$('#pv').onclick=()=>goScr(range()-2);
$('#nx').onclick=()=>goScr(range()+2);

let dg=null,mv=false;
scr.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&!e.button){dg=[e.clientX,scr.scrollLeft];mv=false}});
addEventListener('pointermove',e=>{
  if(!dg)return;
  const d=e.clientX-dg[0];
  if(Math.abs(d)>5){mv=true;scr.classList.add('drag')}
  if(mv)scr.scrollLeft=dg[1]-d;
});
addEventListener('pointerup',()=>{
  if(!dg)return;dg=null;
  if(mv){const i=range();scr.classList.remove('drag');goScr(i);setTimeout(()=>mv=false)}
});
let md=false;
const mm=e=>{
  const r=$('#mini').getBoundingClientRect();
  scr.classList.add('drag');
  scr.scrollLeft=((e.clientX-r.left)/r.width-1/6)*$('#trk').clientWidth;
};
$('#mini').addEventListener('pointerdown',e=>{md=true;$('#mini').setPointerCapture(e.pointerId);mm(e)});
$('#mini').addEventListener('pointermove',e=>md&&mm(e));
$('#mini').addEventListener('pointerup',()=>{md=false;const i=range();scr.classList.remove('drag');goScr(i)});


addEventListener('resize',()=>{if(!$('#s2').hidden)chart()});
/* phiếu ghi tiền. Mã loại khớp bảng trong sheet Lịch ứng - chi */
const TEN={d1:'Đợt 1',d2:'Đợt 2',tt:'Tất toán',V:'Ván, chỉ',TB:'Thiết bị',NM:'Đá, kính',VT:'Vật tư phụ',CN:'Gia công CNC',VC:'Vận chuyển',CL:'Công lắp'},GOI={d1:'Chuyển khoản',d2:'Chuyển khoản',tt:'Chuyển khoản',ung:'Mua ván',V:'Ván MDF, chỉ',TB:'Bếp từ, hút mùi',NM:'Đá mặt bếp',VT:'Ốc vít, keo',CN:'Cắt CNC',VC:'Xe chở ván',CL:'Thợ phụ'};
function loaiCua(x){return x.m=='ung'?`${RIENG.congSu||'Cộng sự'} ứng`:TEN[x.m]||''}
let sua=null;const rad=(n,v)=>$$(`input[name=${n}]`).forEach(i=>i.checked=i.value==v),dangChon=n=>$(`input[name=${n}]:checked`)?.value||'';
const loaiTien=()=>dangChon('gtl'),ctGT=()=>CT.find(x=>x.id==$('#gtc').value),maTien=()=>loaiTien()=='vao'?dangChon('gtv'):dangChon('gtr')=='ung'?'ung':dangChon('gtk');
/* s: khoản cần sửa {c,x}; không có là ghi khoản mới */
function moTien(s0){const l=CT||[],f=$('#gt');sua=s0&&s0.x?s0:null;if(!l.length)return baoLui2('Tạo công trình trước rồi mới ghi tiền được');const s=$('#gtc');s.textContent='';(sua?[sua.c]:l.filter(c=>!c.dung).sort((a,b)=>a.id<b.id?1:-1)).forEach(c=>{const o=el('option','',tenCT(c));o.value=c.id;s.append(o)});if(!s.options.length)return baoLui2('Không còn công trình nào đang theo dõi');s.disabled=!!sua;const x=sua?.x;s.value=!sua&&[...s.options].some(o=>o.value==chonCT)?chonCT:s.options[0].value;
if(x)rad('gtl',x.l);rad('gtv',x?.l=='vao'?x.m:'');rad('gtr',x?.l=='ra'&&x.m?x.m=='ung'?'ung':'tu':'');rad('gtk',x?.l=='ra'?x.m:'');$('#gts').value=x?String(x.so/1e6).replace('.',','):'';$('#gtg').value=x?.ghi||'';$('#gtn').value=x?.ngay||iso(TD);$('#gtn').max=iso(TD);$('#gtb').textContent='';$('#gto').textContent=sua?'Lưu thay đổi':'Lưu khoản này';f.hidden=false;hdCu();dotDau();xemTien();f.scrollIntoView({block:sua?'start':'center'})}
const hdCu=()=>{const c=ctGT();$('#gth').value=c&&c.hd?String(c.hd/1e6).replace('.',','):''};
/* công trình chưa thu đồng nào thì khoản đầu là đợt 1, còn lại để mày tự chọn */
const dotDau=()=>{if(!sua&&loaiTien()=='vao')rad('gtv',cong2(ctGT(),'vao')?'':'d1')};
function xemTien(){const n=docTien($('#gts').value),v=loaiTien()=='vao',tu=!v&&dangChon('gtr')=='tu';$('#gtx').textContent=n?`= ${dong(n)} đồng`:'Gõ 12,5 là 12,5 triệu';$('#gtg').placeholder=GOI[maTien()]||'';$('#gtvo').hidden=$('#gthl').hidden=!v;$('#gtro').hidden=v;$('#gtko').hidden=!tu;$('#gtm').hidden=v||dangChon('gtr')!='ung'}
$('#gt').oninput=e=>{const t=e.target;if(t.id=='gtc'){hdCu();dotDau()}if(t.name=='gtl')dotDau();$('#gtb').textContent='';xemTien()};$$('.mgt').forEach(b=>b.onclick=()=>moTien());$('#gtd').onclick=()=>{$('#gt').hidden=true;sua=null};
$('#gto').onclick=()=>{const n=docTien($('#gts').value),g=$('#gtn').value,id=$('#gtc').value,l=loaiTien(),m=maTien(),c=CT.find(x=>x.id==id),hs=$('#gth').value.trim(),h=docTien(hs),b=$('#gtb');if(!m)return b.textContent=l=='vao'?'Chọn khách đưa đợt nào.':dangChon('gtr')?'Chọn chi cho nhóm nào.':'Chọn đưa ai, hay mày tự trả.';if(!n||n>1e11)return b.textContent='Số tiền chưa đúng.';if(!g||g>iso(TD))return b.textContent='Ngày chưa đúng.';if(l=='vao'&&hs&&!h)return b.textContent='Giá trị hợp đồng chưa đúng.';
const ops=[{id,tien:{k:sua?sua.x.k:Date.now().toString(36)+Math.random().toString(36).slice(2,5).padEnd(3,'0'),l,m,so:n,ngay:g,ghi:$('#gtg').value.trim().slice(0,100)}}],cu=sua;if(l=='vao'&&h!=(c.hd||0))ops.push({id,hd:h});$('#gt').hidden=true;sua=null;chonCT=id;lamOps(ops,cu?`Đã sửa khoản ${tr(n)} triệu`:`Đã ghi ${l=='vao'?'vào':'ra'} ${tr(n)} triệu`)};
/* máy tính đã điền Excel tới đâu: chỉ hiện chỗ cần xem */
function veXL(){const a=CT.filter(c=>!c.dung&&c.xl),can=a.filter(c=>c.xl.tt!='xong'||c.xl.canh.length),u=$('#xlu');$('#xl').hidden=!a.length;u.textContent='';can.forEach(c=>{const l=el('li',c.xl.tt=='loi'||c.xl.canh.length?'loi':'');l.append(el('b','',tenCT(c)));if(c.xl.tt!='xong')l.append(el('p','',c.xl.noi));c.xl.canh.forEach(t=>l.append(el('p','',t)));u.append(l)});const n=a.length-can.length;$('#xlx').textContent=n?`${n} công trình đã vào Excel đủ.`:'';$('#xlx').hidden=!n}
{let m=0;try{m=+localStorage.getItem(MK)||0}catch{}muc([0,1,2,3].includes(m)?m:0,1)}

if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
