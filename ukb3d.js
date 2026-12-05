/* Özgün UKB — etkileşimli 3B kart görüntüleyici
   Kart dokuları Gerber dosyalarından, parça konumları EasyEDA PCB dosyasından üretildi.
   Birim: mm. X sağa, Y yukarı, Z kartın alt kenarına (uçuş yönünün tersine) doğru. */

const SMALL = [["C1","22u","C0805","b",-62.33,-22.14,0,[2.0,0.0]],["C2","10u","C0805","b",-54.08,-21.0,90,[0.0,2.0]],["C3","220p","C0805","b",-51.92,-33.06,90,[0.0,2.0]],["C4","220p","C0805","b",-46.84,-8.55,270,[0.0,2.0]],["C5","100n","C0805","t",-32.36,3.26,90,[0.0,2.0]],["C6","100n","C0805","b",-36.68,-25.31,270,[0.0,2.0]],["C7","100n","C0805","t",-5.31,-9.19,0,[2.0,0.0]],["C8","100n","C0805","t",-18.26,-20.49,180,[2.0,0.0]],["C9","100n","C0805","t",4.47,19.26,180,[2.0,0.0]],["C10","100n","C0805","t",47.14,11.64,180,[2.0,0.0]],["C11","100n","C0805","t",-10.26,13.55,0,[2.0,0.0]],["C12","100n","C0805","b",58.95,28.41,0,[2.0,0.0]],["C13","100n","C0805","b",55.65,30.44,0,[2.0,0.0]],["C14","100n","C0805","b",49.93,24.98,180,[2.0,0.0]],["C15","100n","C0805","b",61.11,19.01,180,[2.0,0.0]],["C16","100n","C0805","b",62.13,25.74,0,[2.0,0.0]],["C17","100n","C0805","b",-57.89,-22.65,180,[2.0,0.0]],["C18","100n","C0805","b",-38.16,-18.72,0,[2.0,0.0]],["C19","NS","C0805","b",-49.76,-33.06,90,[0.0,2.0]],["C20","10u","C0805","b",-42.9,-20.74,270,[0.0,2.0]],["C21","47u","CAPACITOR ELEC","t",58.9,13.39,90,[6.0,0.0]],["C22","100u","SMD,6.3X7.7MM","t",0.66,28.41,90,[0.0,5.2]],["C23","NS","C0805","b",-44.68,-8.55,270,[0.0,2.0]],["C29","22u","C0805","b",-33.2,-18.84,90,[0.0,2.0]],["D1","1SMA4742A","SMA","b",-36.55,-4.61,180,[4.39,0.0]],["D2","1N4007W","SOD-123","b",-58.52,-20.11,0,[3.39,0.0]],["D3","1SMA4742A","SMA","b",-59.54,-33.57,0,[4.38,0.0]],["D4","1N4007W","SOD-123","b",-39.09,-21.63,180,[3.39,0.0]],["OC1","OPTO","OPTOCOUPLER","b",22.38,25.23,0,[7.59,2.65]],["OC2","OPTO","OPTOCOUPLER","b",35.33,25.23,0,[7.6,2.65]],["OC3","OPTO","OPTOCOUPLER","b",44.6,32.6,90,[2.64,7.6]],["OC4","OPTO","OPTOCOUPLER","b",13.73,32.47,270,[2.65,7.6]],["P1","LVLP8040","VLP8040","b",-60.05,-27.85,180,[4.7,0.0]],["P2","LVLP8040","VLP8040","b",-35.24,-12.49,0,[4.7,0.0]],["Q1","IRLML2502","SOT-23-3","b",-32.82,-24.72,0,[2.5,1.9]],["Q2","IRLML6402","SOT-23","b",-33.24,-29.81,0,[2.3,1.9]],["R1","1k","R0805","t",10.18,25.61,180,[2.0,0.0]],["R2","100k","R0805","t",10.18,28.28,0,[2.0,0.0]],["R3","100k","R0805","t",50.06,27.01,0,[2.0,0.0]],["R4","1k","R0805","t",50.06,29.17,180,[2.0,0.0]],["R5","100k","R0805","b",-30.46,-31.03,270,[0.0,2.0]],["R6","100k","R0805","b",-29.82,-24.68,90,[0.0,2.0]],["R7","100k","R0805","b",-36.81,-29.63,270,[0.0,2.0]],["R8","10k","R0805","b",-27.54,-24.68,90,[0.0,2.0]],["R9","10k","R0805","t",-21.82,13.04,270,[0.0,2.0]],["R10","330","R0805","b",22.5,21.8,0,[2.0,0.0]],["R11","330","R0805","b",35.2,22.06,0,[2.0,0.0]],["R12","54k","R0805","b",-46.59,-31.28,180,[2.0,0.0]],["R13","10k","R0805","b",-46.71,-29.12,0,[2.0,0.0]],["R14","10k","R0805","b",-48.24,-11.73,180,[2.0,0.0]],["R15","31.6k","R0805","b",-48.24,-13.76,0,[2.0,0.0]],["R16","100k","R0805","b",-40.62,-8.68,270,[0.0,2.0]],["R17","100k","R0805","b",-52.05,-21.12,90,[0.0,2.0]],["R18","200k","R0805","b",-44.93,-20.49,90,[0.0,2.0]],["R19","200k","R0805","b",-49.13,-21.89,0,[2.0,0.0]],["R20","68.1k","R0805","b",-49.0,-6.9,270,[0.0,2.0]],["R21","68.1k","R0805","b",-46.59,-33.57,0,[2.0,0.0]],["R22","24.9k","R0805","b",-53.95,-33.19,90,[0.0,2.0]],["R23","24.9k","R0805","b",-42.65,-8.68,270,[0.0,2.0]],["R24","330","R0805","b",44.73,26.37,180,[2.0,0.0]],["R25","100k","R0805","t",57.17,30.18,180,[2.0,0.0]],["R26","1k","R0805","t",61.75,30.06,0,[2.0,0.0]],["R27","330","R0805","b",9.04,32.47,270,[0.0,2.0]],["R28","1k","R0805","t",57.3,32.72,0,[2.0,0.0]],["R29","100k","R0805","t",61.75,32.47,180,[2.0,0.0]],["R30","1k","R0805","b",-28.3,-28.74,270,[0.0,2.0]],["R31","10k","R0805","b",-5.57,-14.14,180,[2.0,0.0]],["R32","4.7k","R0805","t",-13.82,-5.25,0,[2.0,0.0]],["R33","4.7k","R0805","t",-8.1,-5.25,0,[2.0,0.0]],["R34","4.7k","R0805","t",-21.31,-14.39,180,[2.0,0.0]],["U1","MP1584EN-LF-Z","SOIC-8","b",-43.12,-14.78,0,[3.81,5.54]],["U5","MAX3232EIDBE4","SSOP-16","b",55.77,22.82,0,[4.55,6.98]],["U11","MP1584EN-LF-Z","SOIC-8","b",-52.44,-27.05,180,[3.81,5.54]]];

/* ---------- parça bilgileri ---------- */
const HOT = [
  {n:1, side:'top', refs:['U6'], title:'ESP32-DevKitC V4', model:'Espressif ESP32-WROOM-32 · çift çekirdekli 240 MHz işlemci',
   desc:'Kartın beyni. Sensörleri okuyor, uçuş aşamalarını izleyen durum makinesini çalıştırıyor ve kurtarma kararlarını veriyor. Telemetri paketini LoRa modülüne, uçuş kaydını SD karta gönderiyor; görevler FreeRTOS ile iki çekirdeğe dağıtılıyor.'},
  {n:2, side:'top', refs:['U8'], title:'LoRa telemetri modülü', model:'EBYTE E22-900T30D · SX1262 · 30 dBm (1 W)',
   desc:'Uçuş verilerini yer istasyonuna anlık olarak iletiyor. ESP32’ye UART ile bağlı; M0 ve M1 uçları toprakta olduğu için transparan modda çalışıyor, AUX ucu modülün meşgul olup olmadığını bildiriyor. Anteni SMA konnektöre bağlanıyor.'},
  {n:3, side:'top', refs:['U9'], title:'Ataletsel ölçüm birimi (IMU)', model:'MPU-9255 modülü · I2C',
   desc:'İvmeölçer ve jiroskopla roketin ivmesini ve açısal hızını ölçüyor; yönelim kestirimi ve gövdenin dikeyden sapma kontrolü bu verilerle yapılıyor. İvmeölçer ±16 g, jiroskop ±1000 °/s aralığında kullanılıyor; manyetometre kullanılmıyor.'},
  {n:4, side:'top', refs:['U7'], title:'Barometrik basınç sensörü', model:'MS5611 · GY-63 modülü · I2C',
   desc:'Hava basıncından irtifayı hesaplıyor. Telemetride gönderilen irtifa ve apogee tespitinde kullanılan irtifa bu sensörden geliyor; ölçümler Kalman süzgecinden geçiriliyor.'},
  {n:5, side:'top', refs:['U10'], title:'microSD kart modülü', model:'SPI arayüzlü microSD kart modülü',
   desc:'Uçuş boyunca sensör ve durum verisini karta kaydediyor. Telemetri bağlantısından bağımsız bir uçuş kaydı tutuyor.'},
  {n:6, side:'top', refs:['U13'], title:'GNSS alıcısı', model:'u-blox NEO-M8N modülü · UART',
   desc:'Roketin konumunu veriyor; konum telemetriyle yer istasyonuna iletiliyor ve inişten sonra roketi bu sayede buluyoruz. Yüksek dinamikli uçuşa uygun “Airborne <4g” modunda, 5 Hz güncelleme hızında çalışıyor.'},
  {n:7, side:'top', refs:['U2'], title:'GNSS anteni alanı', model:'Seramik yama anten',
   desc:'GNSS alıcısının seramik yama anteni için ayrılan bölge. Uçuşta anten koaksiyel kabloyla, sinyalin geçebildiği fiberglas gövde bölümüne yakın konumlandırılıyor.'},
  {n:8, side:'top', refs:['U3','U12','HS1','HS3'], title:'Drogue ateşleme kanalı', model:'2 × IRL540N lojik seviyeli N-kanal MOSFET · soğutuculu',
   desc:'Sürüklenme paraşütünün (drogue) fünyesini ateşleyen kanal. Birincil MOSFET (U3) ve yedek MOSFET (U12) fünye akımını düşük taraftan anahtarlıyor; yedek hat birincilin ardından devreye giriyor.'},
  {n:9, side:'top', refs:['U4','U14','HS2','HS4'], title:'Main ateşleme kanalı', model:'2 × IRL540N lojik seviyeli N-kanal MOSFET · soğutuculu',
   desc:'Ana paraşütün fünyesini ateşleyen kanal. Birincil (U4) ve yedek (U14) MOSFET’ten oluşuyor, drogue kanalıyla aynı yapıda çalışıyor.'},
  {n:10, side:'top', refs:['CN1'], title:'Drogue fünye klemensi', model:'5,08 mm adımlı 2 pinli vidalı klemens',
   desc:'Drogue fünyesinin bağlandığı uç. Bir ucu 7,4 V batarya hattına, diğer ucu ateşleme MOSFET’lerine bağlı.'},
  {n:11, side:'top', refs:['CN2'], title:'Main fünye klemensi', model:'5,08 mm adımlı 2 pinli vidalı klemens',
   desc:'Ana paraşüt fünyesinin bağlandığı uç; drogue klemensiyle aynı bağlantı yapısında.'},
  {n:12, side:'top', refs:['J1'], title:'RS-232 test portu', model:'DB9 dişi konnektör',
   desc:'Yarışmadaki Sensör İzleme Testi (SİT) ve Simülasyon Uçuş Testi (SUT) için test cihazının kabloyla bağlandığı port. Sinyal seviyeleri alt yüzdeki MAX3232 ile dönüştürülüyor.'},
  {n:13, side:'top', refs:['BZ1'], title:'Sesli uyarıcı', model:'Aktif buzzer',
   desc:'Kartın durumunu sesli olarak bildiriyor; ESP32’nin bir çıkışından doğrudan sürülüyor.'},
  {n:14, side:'top', refs:['CN3'], title:'Batarya girişi', model:'AMASS XT30PW-M konnektör',
   desc:'Kartı besleyen 2S Li-Po bataryanın (7,4 V) bağlandığı giriş. Fünye kanalları doğrudan bu hattan, kartın geri kalanı alt yüzdeki regülatörlerden besleniyor.'},
  {n:15, side:'bottom', refs:['U11','P1'], title:'5 V regülatör', model:'MPS MP1584EN düşürücü (buck) dönüştürücü · 3,3 µH bobin',
   desc:'Batarya gerilimini 5 V’a düşürüyor; ESP32 kartını, LoRa modülünü, SD kart modülünü ve RS-232 dönüştürücüsünü besliyor.'},
  {n:16, side:'bottom', refs:['U1','P2'], title:'3,3 V regülatör', model:'MPS MP1584EN düşürücü (buck) dönüştürücü · 3,3 µH bobin',
   desc:'Batarya gerilimini 3,3 V’a düşürüyor; IMU ve barometre modüllerini ve 3,3 V lojik hattını besliyor.'},
  {n:17, side:'bottom', refs:['D2','D4'], title:'Ters polarite koruması', model:'1N4007W doğrultucu diyot',
   desc:'Regülatör girişlerine seri bağlı. Batarya ters takılırsa regülatörlere ters gerilim gelmesini engelliyor.'},
  {n:18, side:'bottom', refs:['D1','D3'], title:'EN koruma diyotları', model:'1SMA4742A · 12 V zener diyot',
   desc:'Regülatörlerin etkinleştirme (EN) girişindeki gerilimi sınırlayarak girişi koruyor.'},
  {n:19, side:'bottom', refs:['Q1','Q2'], title:'Batarya ölçüm anahtarı', model:'IRLML2502 + IRLML6402 MOSFET',
   desc:'Batarya gerilimini ölçen 11:1 gerilim bölücüyü (R7, R8) yalnız ölçüm sırasında devreye alıyor; ölçüm yapılmadığında bölücü bataryadan akım çekmiyor.'},
  {n:20, side:'bottom', refs:['OC1','OC2','OC3','OC4'], title:'Optokuplörler', model:'4 × tek kanallı SMD optokuplör',
   desc:'ESP32 çıkışlarını fünye MOSFET’lerinin sürüş devresinden ayırıyor; her ateşleme hattında bir optokuplör bulunuyor. MOSFET kapı gerilimi optokuplör üzerinden 7,4 V hattan geliyor.'},
  {n:21, side:'bottom', refs:['U5'], title:'RS-232 seviye dönüştürücü', model:'Texas Instruments MAX3232E',
   desc:'ESP32’nin UART sinyallerini DB9 portundaki RS-232 seviyelerine dönüştürüyor. Çevresindeki kondansatörler şarj pompası ve besleme dekuplajı için.'}
];

const ROLE = {
  C1:'5 V regülatörünün çıkış kondansatörü', C29:'3,3 V regülatörünün çıkış kondansatörü',
  C2:'5 V regülatörünün giriş kondansatörü', C20:'3,3 V regülatörünün giriş kondansatörü',
  C17:'5 V regülatörünün bootstrap (BST) kondansatörü', C18:'3,3 V regülatörünün bootstrap (BST) kondansatörü',
  C3:'5 V regülatörünün kompanzasyon (COMP) kondansatörü', C4:'3,3 V regülatörünün kompanzasyon (COMP) kondansatörü',
  C19:'Kompanzasyon ağı için ayrılan yer; bu kartta takılı değil', C23:'Kompanzasyon ağı için ayrılan yer; bu kartta takılı değil',
  R21:'5 V regülatörünün kompanzasyon direnci', R20:'3,3 V regülatörünün kompanzasyon direnci',
  R12:'5 V geri besleme bölücüsünün üst direnci', R13:'5 V geri besleme bölücüsünün alt direnci',
  R15:'3,3 V geri besleme bölücüsünün üst direnci', R14:'3,3 V geri besleme bölücüsünün alt direnci',
  R17:'5 V regülatörünün EN bölücüsü, üst direnç', R22:'5 V regülatörünün EN bölücüsü, alt direnç',
  R16:'3,3 V regülatörünün EN bölücüsü, üst direnç', R23:'3,3 V regülatörünün EN bölücüsü, alt direnç',
  R19:'5 V regülatörünün anahtarlama frekansını belirleyen direnç', R18:'3,3 V regülatörünün anahtarlama frekansını belirleyen direnç',
  C5:'GNSS modülünün besleme dekuplajı', C6:'Batarya ölçüm hattının süzgeç kondansatörü', C7:'IMU modülünün besleme dekuplajı',
  C8:'Barometre modülünün besleme dekuplajı', C9:'ESP32 kartının 5 V dekuplajı', C10:'LoRa modülünün besleme dekuplajı',
  C11:'SD kart modülünün besleme dekuplajı', C15:'MAX3232’nin besleme dekuplajı',
  C12:'MAX3232 şarj pompası kondansatörü', C13:'MAX3232 şarj pompası kondansatörü', C14:'MAX3232 şarj pompası kondansatörü', C16:'MAX3232 şarj pompası kondansatörü',
  C21:'LoRa modülünün 5 V tampon kondansatörü (elektrolitik)', C22:'ESP32 kartının 5 V tampon kondansatörü (elektrolitik)',
  R1:'Drogue birincil MOSFET’inin kapı seri direnci', R26:'Drogue yedek MOSFET’inin kapı seri direnci',
  R4:'Main birincil MOSFET’inin kapı seri direnci', R28:'Main yedek MOSFET’inin kapı seri direnci',
  R2:'Drogue birincil MOSFET’ini sinyal yokken kapalı tutan pull-down', R25:'Drogue yedek MOSFET’ini sinyal yokken kapalı tutan pull-down',
  R3:'Main birincil MOSFET’ini sinyal yokken kapalı tutan pull-down', R29:'Main yedek MOSFET’ini sinyal yokken kapalı tutan pull-down',
  R10:'Drogue birincil hattının optokuplör LED akım direnci', R24:'Drogue yedek hattının optokuplör LED akım direnci',
  R11:'Main birincil hattının optokuplör LED akım direnci', R27:'Main yedek hattının optokuplör LED akım direnci',
  R5:'Ölçüm anahtarındaki P-MOSFET’in kapı pull-up direnci', R30:'Ölçüm anahtarındaki P-MOSFET’in kapı seri direnci',
  R6:'Ölçüm anahtarındaki N-MOSFET’in kapı pull-down direnci',
  R7:'Batarya gerilim bölücüsünün üst direnci (11:1)', R8:'Batarya gerilim bölücüsünün alt direnci (11:1)',
  R9:'SD kartın CS hattı pull-up direnci', R31:'Barometrenin PS ucunu yukarı çekip I2C modunu seçen direnç',
  R32:'I2C hattı pull-up direnci', R33:'I2C hattı pull-up direnci', R34:'LoRa modülünün AUX hattı pull-up direnci'
};

const refToHot = {};
HOT.forEach(h => h.refs.forEach(r => refToHot[r] = h));
const smallBy = {}; SMALL.forEach(s => smallBy[s[0]] = s);

function fmtVal(ref, v){
  if (!v || v === 'NS') return v === 'NS' ? 'takılı değil' : '';
  const m = /^([\d.]+)([pnuµkM]?)$/.exec(v);
  if (!m) return v;
  const num = m[1].replace('.', ',');
  if (ref[0] === 'C') return num + ' ' + ({p:'pF', n:'nF', u:'µF', 'µ':'µF'}[m[2]] || 'F');
  if (ref[0] === 'R') return num + ' ' + ({k:'kΩ', M:'MΩ'}[m[2]] || 'Ω');
  return v;
}
function infoFor(ref){
  const h = refToHot[ref];
  if (h) return {n:h.n, title:h.title, model:h.model, desc:h.desc, ref:h.refs.join(', ')};
  const s = smallBy[ref];
  const PK = [[/0805/, '0805 SMD'], [/ELEC|6\.3X/, 'SMD alüminyum elektrolitik'], [/^SMA/, 'SMA (DO-214AC)'], [/SOD/, 'SOD-123'], [/SOT/, 'SOT-23'], [/SOIC/, 'SOIC-8'], [/SSOP/, 'SSOP-16'], [/VLP/, 'VLP8040'], [/OPTO/, 'SMD 4 pin']];
  const pkg = s ? ((PK.find(([re]) => re.test(s[2])) || [0, s[2]])[1]) : '';
  const kind = ref[0] === 'R' ? 'Direnç' : ref[0] === 'C' ? 'Kondansatör' : 'Parça';
  const val = s ? fmtVal(ref, s[1]) : '';
  return {n:null, title: ref + ' · ' + kind, model:[val, pkg].filter(Boolean).join(' · '), desc: ROLE[ref] || '', ref};
}

/* ---------- liste (WebGL olmadan da görünür) ---------- */
const root = document.getElementById('ukb3d');
const listEl = document.getElementById('ukbList');
if (listEl){
  const rows = HOT.map(h => `<tr data-n="${h.n}" tabindex="0"><td class="no"><span>${h.n}</span></td><td><b>${h.title}</b><small>${h.model}</small><p>${h.desc}</p></td><td class="sd">${h.side === 'top' ? 'Üst' : 'Alt'}</td></tr>`).join('');
  listEl.innerHTML = `<table><thead><tr><th>No</th><th>Bileşen ve görevi</th><th>Yüz</th></tr></thead><tbody>${rows}</tbody></table>`;
}

/* ---------- 3B ---------- */
let started = false;
const io = new IntersectionObserver(es => {
  if (es.some(e => e.isIntersecting) && !started){ started = true; io.disconnect(); boot(); }
}, {rootMargin:'300px 0px'});
io.observe(root);

async function boot(){
  const loadEl = document.getElementById('ukbLoad');
  let THREE, OrbitControls, RoomEnvironment;
  try{
    THREE = await import('three');
    ({OrbitControls} = await import('three/addons/controls/OrbitControls.js'));
    ({RoomEnvironment} = await import('three/addons/environments/RoomEnvironment.js'));
  }catch(e){ if (loadEl) loadEl.textContent = '3B görünüm yüklenemedi.'; return; }
  const canvas = document.getElementById('ukbCanvas');
  let renderer;
  try{ renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true}); }
  catch(e){ if (loadEl) loadEl.textContent = 'Tarayıcın WebGL desteklemiyor; kartın görseli gösteriliyor.'; return; }
  start(THREE, OrbitControls, RoomEnvironment, renderer);
}

function start(THREE, OrbitControls, RoomEnvironment, renderer){
  const stage = document.getElementById('ukbStage');
  const pinsEl = document.getElementById('ukbPins');
  const tipEl = document.getElementById('ukbTip');
  const cardEl = document.getElementById('ukbCard');
  const loadEl = document.getElementById('ukbLoad');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(32, 1, 1, 2000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minDistance = 25; controls.maxDistance = 520;
  controls.screenSpacePanning = true;

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-70, 160, 90); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, {left:-110, right:110, top:90, bottom:-90, near:20, far:420});
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  scene.add(key);
  const under = new THREE.DirectionalLight(0x9fd4ff, 0.55); under.position.set(60, -140, -60); scene.add(under);
  scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x0a0f18, 0.35));

  /* malzemeler */
  const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color:c, roughness:0.55, metalness:0}, o));
  const mat = {
    fr4: M(0x2a2414, {roughness:0.8}),
    black: M(0x17181b, {roughness:0.5}), epoxy: M(0x121315, {roughness:0.42}),
    plastic: M(0x1c1d20, {roughness:0.62}),
    gold: M(0xd6b25c, {metalness:1, roughness:0.32}),
    tin: M(0xd0d4d9, {metalness:1, roughness:0.35}),
    steel: M(0xbfc5cc, {metalness:0.92, roughness:0.3}),
    alu: M(0xb9c0c8, {metalness:0.85, roughness:0.38}),
    brass: M(0xc9a560, {metalness:1, roughness:0.35}),
    green: M(0x2f9e58, {roughness:0.5}), yellow: M(0xf0c419, {roughness:0.45}),
    white: M(0xeef0f2, {roughness:0.5}), ceramic: M(0xbab4a6, {roughness:0.75}),
    cap: M(0xb08550, {roughness:0.55}), ferrite: M(0x34373c, {roughness:0.6}),
    blue: M(0x1c4fb6, {roughness:0.55}), purple: M(0x3346c2, {roughness:0.55}),
    cream: M(0xd8cc94, {roughness:0.6}), darkpcb: M(0x141519, {roughness:0.55}),
    led: M(0xff3b30, {roughness:0.3, emissive:0x400000})
  };

  /* yardımcılar */
  const B = (w, h, d, m) => { const g = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); g.castShadow = true; g.receiveShadow = true; return g; };
  const Cyl = (r, h, m, seg = 24) => { const g = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); g.castShadow = true; g.receiveShadow = true; return g; };
  function put(obj, x, y, z){ obj.position.set(x, y, z); return obj; }

  function labelTex(w, h, draw){
    const S = 8, c = document.createElement('canvas');
    c.width = Math.round(w * S); c.height = Math.round(h * S);
    const g = c.getContext('2d'); g.scale(S, S); draw(g, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function topBox(w, h, d, sideMat, topTex, topOpts = {}){
    const top = new THREE.MeshStandardMaterial(Object.assign({map:topTex, roughness:0.5}, topOpts));
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [sideMat, sideMat, top, sideMat, sideMat, sideMat]);
    m.castShadow = true; m.receiveShadow = true; return m;
  }
  function silk(g, txt, x, y, size, opts = {}){
    g.save(); g.fillStyle = opts.color || '#f1f3f6'; g.font = `${opts.weight || 600} ${size}px "IBM Plex Sans", Arial, sans-serif`;
    g.textAlign = opts.align || 'center'; g.textBaseline = 'middle';
    g.translate(x, y); if (opts.rot) g.rotate(opts.rot); g.fillText(txt, 0, 0); g.restore();
  }
  function pcbTex(w, h, bg, pads, texts){
    return labelTex(w, h, (g) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 0.25;
      for (let i = 0; i < 6; i++){ g.beginPath(); g.moveTo(w * Math.random(), 0); g.lineTo(w * Math.random(), h); g.stroke(); }
      (pads || []).forEach(p => { g.fillStyle = '#d8b45e'; g.beginPath(); g.arc(p[0], p[1], 0.85, 0, 7); g.fill(); g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(p[0], p[1], 0.45, 0, 7); g.fill(); });
      (texts || []).forEach(t => silk(g, t[0], t[1], t[2], t[3], t[4] || {}));
    });
  }

  const SURF = 0.8;           // kart üst yüzeyi (kalınlık 1,6 mm)
  const board = new THREE.Group();
  scene.add(board);
  const parts = {};           // ref -> Group
  function part(ref, side = 'top'){
    const g = new THREE.Group(); g.userData.ref = ref; g.userData.side = side;
    parts[ref] = g; board.add(g); return g;
  }
  function pinRow(group, x0, z0, dx, dz, n, yTop, yBot, r = 0.32){
    const geo = new THREE.BoxGeometry(0.64, yTop - yBot, 0.64);
    const im = new THREE.InstancedMesh(geo, mat.gold, n); const m4 = new THREE.Matrix4();
    for (let i = 0; i < n; i++){ m4.makeTranslation(x0 + dx * i, (yTop + yBot) / 2, z0 + dz * i); im.setMatrixAt(i, m4); }
    im.castShadow = true; group.add(im); return im;
  }
  function header(group, x0, z0, dx, dz, n, height, y0 = SURF){
    const len = Math.hypot(dx, dz) * (n - 1) + 2.54;
    const along = Math.abs(dx) > Math.abs(dz);
    const strip = B(along ? len : 2.5, height, along ? 2.5 : len, mat.plastic);
    put(strip, x0 + dx * (n - 1) / 2, y0 + height / 2, z0 + dz * (n - 1) / 2);
    group.add(strip);
    pinRow(group, x0, z0, dx, dz, n, y0 + height + 2.2, y0 - 1.2);
  }

  /* ---------- kart ---------- */
  const W = 130, D = 90;
  const holes = [[-60,-40,3],[60,-40,3],[-60,40,3],[60,40,3],
                 [-31.22,-4.11,1.25],[-31.22,16.47,1.25],[-62.08,16.21,1.25],[-61.95,-4.11,1.25],
                 [-5.67,42.74,1.02],[-5.67,4.93,1.02],[-25.68,4.93,1.02],[-25.68,42.76,1.02]];
  function outline(sign){
    const s = new THREE.Shape();
    s.moveTo(-W/2, -D/2); s.lineTo(W/2, -D/2); s.lineTo(W/2, D/2); s.lineTo(-W/2, D/2); s.lineTo(-W/2, -D/2);
    holes.forEach(([x, z, r]) => { const p = new THREE.Path(); p.absarc(x, sign * z, r, 0, Math.PI * 2, true); s.holes.push(p); });
    return s;
  }
  const texLoader = new THREE.TextureLoader();
  const loadTex = (u) => new Promise(res => texLoader.load(u, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy()); res(t); }, undefined, () => res(null)));

  function cap(tex, top){
    const geo = new THREE.ShapeGeometry(outline(top ? -1 : 1), 1);
    geo.rotateX(top ? -Math.PI / 2 : Math.PI / 2);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++){
      const x = pos.getX(i), z = pos.getZ(i);
      uv.setXY(i, top ? (x + W/2) / W : (W/2 - x) / W, (D/2 - z) / D);
    }
    geo.translate(0, top ? SURF : -SURF, 0);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({map:tex, roughness:0.42, metalness:0.05, color: tex ? 0xffffff : 0x17306a}));
    m.receiveShadow = true; m.userData.board = true; return m;
  }
  const sideGeo = new THREE.ExtrudeGeometry(outline(-1), {depth:1.6, bevelEnabled:false, curveSegments:24});
  sideGeo.rotateX(-Math.PI / 2); sideGeo.translate(0, -SURF, 0);
  const sideMesh = new THREE.Mesh(sideGeo, [new THREE.MeshBasicMaterial({visible:false}), mat.fr4]);
  sideMesh.userData.board = true; board.add(sideMesh);

  /* ---------- modüller (üst yüz) ---------- */
  const STAND = 3.0;
  // U6 ESP32-DevKitC
  {
    const g = part('U6'); const y0 = SURF + 8.5;
    header(g, -0.13, -26.33, 0, 2.54, 19, 8.5); header(g, 25.33, -26.33, 0, 2.54, 19, 8.5);
    const bw = 29.2, bd = 55.4, cx = 12.7, cz = -7.1;
    const pads = []; for (let i = 0; i < 19; i++){ pads.push([(-0.13 - cx) + bw/2, (-26.33 + 2.54*i - cz) + bd/2]); pads.push([(25.33 - cx) + bw/2, (-26.33 + 2.54*i - cz) + bd/2]); }
    const tex = pcbTex(bw, bd, '#141519', pads, [['ESP32 Dev Kit V4', bw/2, bd*0.7, 2.2], ['EN', 5.5, bd - 7.6, 1.6], ['BOOT', bw - 6, bd - 7.6, 1.6], ['USB', bw/2, bd - 2.6, 1.5]]);
    g.add(put(topBox(bw, 1.6, bd, mat.darkpcb, tex), cx, y0 + 0.8, cz));
    const mz = -21.3; // WROOM modülü
    g.add(put(B(18, 0.9, 25.5, mat.darkpcb), cx, y0 + 2.05, mz));
    const canTex = labelTex(16, 17.6, (c, w, h) => { c.fillStyle = '#c9cdd2'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = .3; c.strokeRect(.6, .6, w - 1.2, h - 1.2);
      silk(c, 'ESPRESSIF', w/2, h*0.3, 1.9, {color:'#4b4f55', weight:700}); silk(c, 'ESP32-WROOM-32', w/2, h*0.48, 1.5, {color:'#4b4f55'}); silk(c, 'CE  FCC  IC', w/2, h*0.66, 1.1, {color:'#5c6066'}); });
    g.add(put(topBox(16, 2.4, 17.6, mat.steel, canTex, {metalness:0.85, roughness:0.32}), cx, y0 + 3.7, mz + 3.2));
    const ant = labelTex(18, 6.4, (c, w, h) => { c.fillStyle = '#141519'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d2ae58'; c.lineWidth = .5; c.beginPath(); c.moveTo(2, h - 1); for (let i = 0; i < 6; i++){ c.lineTo(2 + i*2.4, 1.2); c.lineTo(3.2 + i*2.4, 1.2); c.lineTo(3.2 + i*2.4, h - 1.8); c.lineTo(4.4 + i*2.4, h - 1.8); } c.stroke(); });
    g.add(put(topBox(18, 0.05, 6.4, mat.darkpcb, ant), cx, y0 + 2.53, mz - 9.4));
    g.add(put(B(6.5, 1.6, 3.5, mat.epoxy), cx - 2, y0 + 2.4, 0.5));          // AMS1117
    g.add(put(B(3.2, 0.6, 1.2, mat.tin), cx - 2, y0 + 1.9, 2.8));
    g.add(put(B(5, 0.9, 5, mat.epoxy), cx + 1, y0 + 2.05, 9));                // CP2102
    [[4.6, 16.6], [20.7, 16.6]].forEach(([x, z]) => { g.add(put(B(4.2, 1.4, 3.2, mat.steel), x, y0 + 2.3, z)); g.add(put(Cyl(0.9, 1.2, mat.black), x, y0 + 3.4, z)); });
    g.add(put(B(7.8, 2.8, 5.6, mat.steel), cx, y0 + 3.0, 18.6));             // micro USB
    g.add(put(B(1.2, 0.5, 0.8, mat.led), cx + 6, y0 + 1.85, 12));
  }
  // U8 LoRa E22-900T30D
  {
    const g = part('U8'); const y0 = SURF + 2.5;
    header(g, 32.92, 18.75, 2.54, 0, 7, 2.5); pinRow(g, 32.92, -19.75, 2.54, 0, 4, y0 + 0.4, SURF - 1.2);
    const cx = 40.54, cz = 0;
    g.add(put(B(24, 1.2, 40.5, mat.blue), cx, y0 + 0.6, cz));
    const lt = labelTex(22, 33, (c, w, h) => { c.fillStyle = '#e9ecef'; c.fillRect(0, 0, w, h);
      silk(c, 'EBYTE', w/2, h*0.22, 3.2, {color:'#1d3f8f', weight:800}); silk(c, 'E22-900T30D', w/2, h*0.38, 2.4, {color:'#22262b', weight:700});
      silk(c, 'LoRa  SX1262', w/2, h*0.5, 1.7, {color:'#4a4f57'}); silk(c, '850–930 MHz  30 dBm', w/2, h*0.6, 1.5, {color:'#4a4f57'});
      silk(c, 'M0 M1 RXD TXD AUX VCC GND', w/2, h*0.9, 1.35, {color:'#4a4f57'}); });
    g.add(put(topBox(22, 3.6, 33, mat.white, lt), cx, y0 + 3.0, cz + 2.5));
    // SMA
    const sx = 47.6, sy = y0 + 3.2;
    const flange = B(6.4, 6.4, 1.6, mat.brass); put(flange, sx, sy, -20.6); g.add(flange);
    const nut = Cyl(4.2, 3, mat.brass, 6); nut.rotation.x = Math.PI / 2; put(nut, sx, sy, -22.9); g.add(nut);
    const thr = Cyl(3.1, 8.5, mat.brass, 28); thr.rotation.x = Math.PI / 2; put(thr, sx, sy, -28.6); g.add(thr);
    const ins = Cyl(2.1, 0.4, M(0xe9e2cf), 20); ins.rotation.x = Math.PI / 2; put(ins, sx, sy, -32.9); g.add(ins);
  }
  // U9 MPU9255
  {
    const g = part('U9'); const y0 = SURF + STAND;
    header(g, -26.77, -11.34, 2.54, 0, 10, STAND);
    const w = 25, d = 15, cx = -15.3, cz = -4.95;
    const lbl = ['FSYNC','NCS','INT','AD0','ECL','EDA','SDA','SCL','GND','VCC'];
    const pads = lbl.map((_, i) => [(-26.77 + 2.54*i - cx) + w/2, (-11.34 - cz) + d/2]);
    const tex = pcbTex(w, d, '#2f47c6', pads, lbl.map((t, i) => [t, pads[i][0], 4.8, 1.05, {rot:-Math.PI/2}]).concat([['MPU-92/65', w/2, d - 1.6, 1.8]]));
    g.add(put(topBox(w, 1.6, d, mat.purple, tex), cx, y0 + 0.8, cz));
    g.add(put(B(3, 0.9, 3, mat.epoxy), cx + 2, y0 + 2.05, cz + 1));
    g.add(put(B(2.8, 1, 1.5, mat.epoxy), cx - 7, y0 + 2.1, cz + 3));
    g.add(put(B(1.6, .8, .9, mat.cap), cx + 7, y0 + 2, cz + 4.6));
  }
  // U7 MS5611 GY-63
  {
    const g = part('U7'); const y0 = SURF + STAND;
    header(g, -19.79, -17.57, 2.54, 0, 7, STAND);
    const w = 18, d = 15.6, cx = -12.17, cz = -23.9;
    const lbl = ['VCC','GND','SCL','SDA','CSB','SDO','PS'];
    const pads = lbl.map((_, i) => [(-19.79 + 2.54*i - cx) + w/2, (-17.57 - cz) + d/2]);
    const tex = pcbTex(w, d, '#d8cc93', pads, lbl.map((t, i) => [t, pads[i][0], pads[i][1] - 3.1, 1.05, {rot:-Math.PI/2, color:'#3a3420'}]).concat([['GY-63', w/2, 2.2, 1.7, {color:'#3a3420'}]]));
    g.add(put(topBox(w, 1.6, d, mat.cream, tex), cx, y0 + 0.8, cz));
    const ms = labelTex(5, 3, (c, w2, h2) => { c.fillStyle = '#cfd3d8'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#121212'; c.beginPath(); c.arc(w2*0.68, h2/2, 0.85, 0, 7); c.fill(); });
    g.add(put(topBox(5, 1, 3, mat.steel, ms, {metalness:.8, roughness:.3}), cx - 1.5, y0 + 2.1, cz - 2));
    g.add(put(B(2.9, 1.1, 1.6, mat.epoxy), cx + 4.8, y0 + 2.15, cz - 3));
  }
  // U10 microSD
  {
    const g = part('U10'); const y0 = SURF + STAND;
    header(g, -22.06, 6.19, 2.54, 0, 6, STAND);
    const w = 24.4, d = 42, cx = -15.5, cz = 24;
    const lbl = ['CS','SCK','MOSI','MISO','VCC','GND'];
    const pads = lbl.map((_, i) => [(-22.06 + 2.54*i - cx) + w/2, (6.19 - cz) + d/2]);
    const tex = pcbTex(w, d, '#1f55c6', pads, lbl.map((t, i) => [t, pads[i][0], pads[i][1] + 3.2, 1.2, {rot:-Math.PI/2}]).concat([['Micro SD Card Adapter', w - 2, d*0.42, 1.6, {rot:Math.PI/2}]]));
    g.add(put(topBox(w, 1.6, d, mat.blue, tex), cx, y0 + 0.8, cz));
    const sock = labelTex(15, 15, (c, w2, h2) => { c.fillStyle = '#c2c7cd'; c.fillRect(0, 0, w2, h2); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = .3; for (let i = 1; i < 5; i++){ c.beginPath(); c.moveTo(1, i*3); c.lineTo(w2 - 1, i*3); c.stroke(); } });
    g.add(put(topBox(15, 1.9, 15, mat.steel, sock, {metalness:.8, roughness:.32}), cx, y0 + 2.55, cz + 11.5));
    g.add(put(B(6.5, 1.6, 3.5, mat.epoxy), cx + 4.5, y0 + 2.4, cz - 8));
    g.add(put(B(5, 1.1, 4.4, mat.epoxy), cx - 3.5, y0 + 2.15, cz - 2));
    [[-7, -12], [-3, -12], [6, 0], [8, 3]].forEach(([a, b]) => g.add(put(B(1.6, .8, .9, mat.cap), cx + a, y0 + 2, cz + b)));
  }
  // U13 GNSS
  {
    const g = part('U13'); const y0 = SURF + STAND;
    header(g, -29.95, 2.37, 0, 2.54, 4, STAND);
    const w = 35.4, d = 25.8, cx = -46.7, cz = 6.2;
    const pads = [0,1,2,3].map(i => [(-29.95 - cx) + w/2, (2.37 + 2.54*i - cz) + d/2]);
    const tex = pcbTex(w, d, '#2059c8', pads, [['GPS', w*0.14, d*0.12, 1.8], ['VCC RX TX GND', w - 3.4, d/2 + 1, 1.2, {rot:Math.PI/2}]]);
    g.add(put(topBox(w, 1.6, d, mat.blue, tex), cx, y0 + 0.8, cz));
    const nt = labelTex(16, 12.2, (c, w2, h2) => { c.fillStyle = '#e6e8eb'; c.fillRect(0, 0, w2, h2); silk(c, 'u-blox', w2/2, h2*0.36, 2.4, {color:'#d6261f', weight:800}); silk(c, 'NEO-M8N', w2/2, h2*0.62, 1.8, {color:'#2a2d31', weight:700}); });
    g.add(put(topBox(16, 2.4, 12.2, mat.steel, nt, {metalness:.5, roughness:.35}), cx - 2, y0 + 2.8, cz));
    const bat = Cyl(3.1, 1.2, mat.steel, 32); put(bat, cx + 9.5, y0 + 2.2, cz - 7); g.add(bat);
    g.add(put(B(2.6, 1.3, 2.6, mat.brass), cx - 13.5, y0 + 2.25, cz - 8));
    g.add(put(B(3, 1.1, 1.6, mat.epoxy), cx + 10, y0 + 2.15, cz + 5));
    g.add(put(B(1.2, .5, .8, mat.led), cx + 13.5, y0 + 1.85, cz + 9));
    [[-31.22,-4.11],[-31.22,16.47],[-62.08,16.21],[-61.95,-4.11]].forEach(([x, z]) => { const s = Cyl(1.9, STAND, mat.brass, 6); put(s, x, SURF + STAND/2, z); g.add(s); const h = Cyl(1.9, 1.2, mat.steel, 16); put(h, x, y0 + 2.2, z); g.add(h); });
  }
  [[-5.67,42.74],[-5.67,4.93],[-25.68,4.93],[-25.68,42.76]].forEach(([x, z]) => { const s = Cyl(1.7, STAND, mat.brass, 6); put(s, x, SURF + STAND/2, z); parts.U10.add(s); const h = Cyl(1.7, 1.1, mat.steel, 16); put(h, x, SURF + STAND + 2.15, z); parts.U10.add(h); });
  // U2 seramik anten
  {
    const g = part('U2');
    g.add(put(B(25, 4, 25, mat.ceramic), -43.4, SURF + 2, 32.1));
    const p = B(18.5, 0.3, 18.5, mat.steel); put(p, -43.4, SURF + 4.15, 32.1); g.add(p);
    g.add(put(Cyl(1.1, 0.6, mat.tin, 16), -40.5, SURF + 4.4, 34.6));
  }
  // J1 DB9
  {
    const g = part('J1');
    g.add(put(B(12.3, 12.5, 30.8, mat.black), 59.2, SURF + 6.25, -6.14));
    g.add(put(B(1, 12.6, 30.8, mat.steel), 65.8, SURF + 6.3, -6.14));
    const sh = new THREE.Shape(); sh.moveTo(-8.3, 2.7); sh.lineTo(8.3, 2.7); sh.lineTo(7.2, -2.7); sh.lineTo(-7.2, -2.7); sh.lineTo(-8.3, 2.7);
    const dsub = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, {depth:6, bevelEnabled:true, bevelSize:.6, bevelThickness:.4, bevelSegments:2}), mat.steel);
    dsub.rotation.y = Math.PI / 2; put(dsub, 65.9, SURF + 6.3, -6.14); dsub.castShadow = true; g.add(dsub);
    const face = new THREE.Mesh(new THREE.ExtrudeGeometry((() => { const s = new THREE.Shape(); s.moveTo(-7.4, 2.0); s.lineTo(7.4, 2.0); s.lineTo(6.5, -2.0); s.lineTo(-6.5, -2.0); s.lineTo(-7.4, 2.0); return s; })(), {depth:.4, bevelEnabled:false}), mat.epoxy);
    face.rotation.y = Math.PI / 2; put(face, 72.35, SURF + 6.3, -6.14); g.add(face);
    [[-18.64], [6.36]].forEach(([z]) => { const nut = Cyl(2.3, 6, mat.steel, 6); nut.rotation.z = Math.PI / 2; put(nut, 69.2, SURF + 6.3, z); g.add(nut); });
  }
  // BZ1 buzzer
  {
    const g = part('BZ1'); const b = Cyl(6, 9.5, mat.black, 40); put(b, 58.57, SURF + 4.75, -28.48); g.add(b);
    const t = Cyl(1.2, 0.2, M(0xff8a2a), 24); put(t, 58.57, SURF + 9.6, -28.48); g.add(t);
  }
  // CN3 XT30
  {
    const g = part('CN3'); const cz = -13.63;
    g.add(put(B(10.4, 5.4, 10.6, mat.yellow), -63.6, SURF + 2.7, cz));
    [-2.6, 2.6].forEach(dz => { const p = Cyl(1.15, 9.5, mat.gold, 18); p.rotation.z = Math.PI / 2; put(p, -63.2, SURF + 2.7, cz + dz); g.add(p); });
    g.add(put(B(.6, 3.4, 8.4, mat.epoxy), -68.82, SURF + 2.7, cz));
  }
  // CN1, CN2 klemens
  [['CN1', 7.26], ['CN2', 50.19]].forEach(([ref, x]) => {
    const g = part(ref); const z = 39.3;
    g.add(put(B(10.2, 10, 9, mat.green), x, SURF + 5, z));
    [-2.54, 2.54].forEach(dx => {
      const s = Cyl(1.5, 0.6, mat.steel, 20); put(s, x + dx, SURF + 10.2, z - 1.3); g.add(s);
      const slot = B(2.4, .2, .5, mat.plastic); put(slot, x + dx, SURF + 10.55, z - 1.3); slot.rotation.y = 0.5; g.add(slot);
      g.add(put(B(3.6, 3.6, 0.4, mat.plastic), x + dx, SURF + 4, z + 4.4));
    });
  });
  // soğutucular ve MOSFET'ler
  function heatsink(ref, x, zPlate, dir){
    const g = part(ref); const h = 22;
    g.add(put(B(15.5, h, 1.6, mat.alu), x, SURF + h/2, zPlate));
    for (let i = 0; i < 7; i++){
      const fx = x - 7.0 + i * (14 / 6);
      g.add(put(B(0.9, h - 1, 8.9, mat.alu), fx, SURF + (h - 1)/2, zPlate + dir * (0.8 + 4.45)));
    }
  }
  heatsink('HS1', 21.36, 26.9, -1); heatsink('HS2', 36.34, 26.9, -1);
  heatsink('HS3', 21.49, 38.9, 1); heatsink('HS4', 36.47, 38.9, 1);
  function to220(ref, x, legZ, dir){
    const g = part(ref); const tabZ = legZ - dir * 1.75;
    const body = B(10, 9.2, 4.5, mat.epoxy); put(body, x, SURF + 3 + 4.6, tabZ + dir * 2.25); g.add(body);
    const tab = B(10, 15.5, 1.3, mat.tin); put(tab, x, SURF + 3 + 7.75, tabZ + dir * 0.65); g.add(tab);
    const hole = Cyl(1.8, 1.4, mat.epoxy, 16); hole.rotation.x = Math.PI / 2; put(hole, x, SURF + 3 + 12.6, tabZ + dir * 0.65); g.add(hole);
    const lt = labelTex(10, 9.2, (c, w, h) => { c.fillStyle = '#121315'; c.fillRect(0, 0, w, h); silk(c, 'IRL540N', w/2, h*0.4, 1.5, {color:'#9aa0a6'}); silk(c, 'IR', w/2, h*0.62, 1.4, {color:'#9aa0a6', weight:700}); });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(9.98, 9.18), new THREE.MeshStandardMaterial({map:lt, roughness:.45}));
    put(face, x, SURF + 3 + 4.6, tabZ + dir * 4.51); if (dir < 0) face.rotation.y = Math.PI; g.add(face);
    [-2.54, 0, 2.54].forEach(dx => g.add(put(B(0.8, 4.2, 0.5, mat.tin), x + dx, SURF + 1.2, legZ)));
  }
  to220('U3', 21.61, 30.18, 1); to220('U4', 36.47, 30.18, 1);
  to220('U12', 21.61, 35.65, -1); to220('U14', 36.47, 35.65, -1);

  /* ---------- küçük parçalar ---------- */
  SMALL.forEach(([ref, val, pkg, sd, x, z, rot, span]) => {
    const bottom = sd === 'b'; const g = part(ref, bottom ? 'bottom' : 'top');
    const s = bottom ? -1 : 1; const y0 = s * SURF;
    const alongX = span[0] >= span[1];
    const add = (w, h, d, m, dy = 0, dx = 0, dz = 0) => { const b = B(alongX ? w : d, h, alongX ? d : w, m); put(b, x + (alongX ? dx : dz), y0 + s * (h/2 + dy), z + (alongX ? dz : dx)); g.add(b); return b; };
    if (/^R\d/.test(ref)){ add(1.5, .5, 1.25, mat.black); add(.3, .52, 1.27, mat.tin, 0, .9); add(.3, .52, 1.27, mat.tin, 0, -.9); }
    else if (/^C\d/.test(ref) && /0805/.test(pkg)){ add(1.5, .8, 1.25, mat.cap); add(.3, .82, 1.27, mat.tin, 0, .9); add(.3, .82, 1.27, mat.tin, 0, -.9); }
    else if (ref === 'C21' || ref === 'C22'){
      const h = ref === 'C22' ? 7.7 : 5.8;
      add(6.6, 1, 6.6, mat.black);
      const can = Cyl(3.15, h - 1, mat.steel, 40); put(can, x, y0 + s * (1 + (h - 1)/2), z); g.add(can);
      const mk = new THREE.Mesh(new THREE.CircleGeometry(3.16, 40, 0, Math.PI * 0.7), mat.epoxy); mk.rotation.x = -Math.PI / 2; put(mk, x, y0 + s * (h + 0.02), z); g.add(mk);
    }
    else if (/SMA/.test(pkg)){ add(4.3, 2.1, 2.6, mat.epoxy); add(.5, 2.12, 2.62, M(0x9aa0a6), 0, -1.6); add(1.2, .3, 1.5, mat.tin, 0, 2.2); add(1.2, .3, 1.5, mat.tin, 0, -2.2); }
    else if (/SOD/.test(pkg)){ add(2.7, 1.1, 1.6, mat.epoxy); add(.35, 1.12, 1.62, M(0x9aa0a6), 0, -1.0); add(.8, .2, .7, mat.tin, 0, 1.6); add(.8, .2, .7, mat.tin, 0, -1.6); }
    else if (/SOT/.test(pkg)){ add(1.3, 1.0, 2.9, mat.epoxy); }
    else if (/SOIC/.test(pkg)){ add(3.9, 1.5, 4.9, mat.epoxy); for (let i = 0; i < 4; i++){ add(1.1, .3, .42, mat.tin, 0, 2.5, -1.905 + 1.27*i); add(1.1, .3, .42, mat.tin, 0, -2.5, -1.905 + 1.27*i); } }
    else if (/SSOP/.test(pkg)){ add(5.3, 1.7, 6.2, mat.epoxy); for (let i = 0; i < 8; i++){ add(1.2, .3, .3, mat.tin, 0, 3.2, -2.275 + .65*i); add(1.2, .3, .3, mat.tin, 0, -3.2, -2.275 + .65*i); } }
    else if (/OPTO/.test(pkg)){ add(4.4, 2.0, 3.6, mat.epoxy); [-1.27, 1.27].forEach(o => { add(1.4, .3, .6, mat.tin, 0, 2.9, o); add(1.4, .3, .6, mat.tin, 0, -2.9, o); }); }
    else if (/VLP/.test(pkg)){ add(8, 4, 8, mat.ferrite); add(2, 4.02, 6.4, mat.tin, 0, 3.4); add(2, 4.02, 6.4, mat.tin, 0, -3.4); }
    else { add(2, 1, 1.25, mat.epoxy); }
  });

  /* ---------- seçilebilir nesneler ---------- */
  const pickables = [];
  Object.values(parts).forEach(g => g.traverse(o => { if (o.isMesh) pickables.push(o); }));
  const boardMeshes = [sideMesh];

  /* kart dokuları */
  Promise.all([loadTex(root.dataset.top), loadTex(root.dataset.bottom)]).then(([tTop, tBot]) => {
    const top = cap(tTop, true), bot = cap(tBot, false);
    board.add(top); board.add(bot); boardMeshes.push(top, bot);
    stage.classList.add('ready'); if (loadEl) loadEl.hidden = true;
  });

  /* ---------- vurgulama ---------- */
  const hlMat = new THREE.LineBasicMaterial({color:0x6fe3ec, transparent:true, opacity:.95, depthTest:false});
  const hl = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), hlMat);
  hl.renderOrder = 10; hl.visible = false; scene.add(hl);
  const hlFill = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({color:0x43abb5, transparent:true, opacity:.14, depthWrite:false}));
  hlFill.visible = false; scene.add(hlFill);
  const tmpBox = new THREE.Box3(), unionBox = new THREE.Box3();
  function boxOf(refs){
    unionBox.makeEmpty(); refs.forEach(r => { if (parts[r]){ tmpBox.setFromObject(parts[r]); unionBox.union(tmpBox); } }); return unionBox;
  }
  let hlRefs = null;
  function highlight(refs){
    hlRefs = refs;
    if (!refs){ hl.visible = hlFill.visible = false; return; }
    const b = boxOf(refs), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()).addScalar(1.2);
    hl.position.copy(c); hl.scale.copy(s); hlFill.position.copy(c); hlFill.scale.copy(s);
    hl.visible = hlFill.visible = true;
  }

  /* ---------- işaretçiler ---------- */
  const markers = HOT.map(h => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ukb-pin';
    b.innerHTML = `<span class="ring" aria-hidden="true"></span><span class="num">${h.n}</span>`;
    b.setAttribute('aria-label', `${h.n}. ${h.title}`);
    pinsEl.appendChild(b);
    b.addEventListener('mouseenter', () => { if (!focused) { highlight(h.refs); showTip(infoFor(h.refs[0]), b); } });
    b.addEventListener('mouseleave', () => { if (!focused){ highlight(null); hideTip(); } });
    b.addEventListener('focus', () => { highlight(h.refs); showTip(infoFor(h.refs[0]), b); });
    b.addEventListener('blur', () => { if (!focused){ highlight(null); hideTip(); } });
    b.addEventListener('click', (e) => { e.stopPropagation(); focusHot(h, true); });
    return {h, el:b, anchor:new THREE.Vector3()};
  });
  function updateAnchors(){ // kart düz dururken bir kez hesaplanır (kart koordinatlarında)
    markers.forEach(m => { const bx = boxOf(m.h.refs); m.anchor.set((bx.min.x + bx.max.x)/2, m.h.side === 'top' ? bx.max.y + 1.5 : bx.min.y - 1.5, (bx.min.z + bx.max.z)/2); });
  }

  /* ---------- bilgi kutuları ---------- */
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function placeCard(){
    const narrow = stage.clientWidth < 640;
    if (narrow && cardEl.parentNode === stage) stage.after(cardEl);
    else if (!narrow && cardEl.parentNode !== stage) stage.appendChild(cardEl);
    if (narrow) requestAnimationFrame(() => cardEl.scrollIntoView({block:'nearest', behavior: reduce ? 'auto' : 'smooth'}));
  }
  function infoHTML(i){
    return `<div class="ukb-i-head">${i.n ? `<span class="ukb-badge">${i.n}</span>` : ''}<b>${esc(i.title)}</b></div>` +
           (i.model ? `<p class="ukb-i-model">${esc(i.model)}</p>` : '') + (i.desc ? `<p class="ukb-i-desc">${esc(i.desc)}</p>` : '') +
           `<p class="ukb-i-ref">${esc(i.ref)}</p>`;
  }
  function showTip(i, anchorEl, cx, cy){
    tipEl.innerHTML = infoHTML(i); tipEl.hidden = false;
    const r = stage.getBoundingClientRect();
    let x, y;
    if (anchorEl){ const a = anchorEl.getBoundingClientRect(); x = a.left - r.left + a.width/2; y = a.top - r.top; }
    else { x = cx; y = cy; }
    const tw = tipEl.offsetWidth, th = tipEl.offsetHeight;
    let left = x + 18, top = y - th - 14;
    if (left + tw > r.width - 10) left = x - tw - 18;
    if (left < 10) left = 10;
    if (top < 10) top = Math.min(y + 22, r.height - th - 10);
    tipEl.style.transform = `translate(${Math.round(left)}px,${Math.round(top)}px)`;
  }
  function hideTip(){ tipEl.hidden = true; }

  /* ---------- kamera ---------- */
  let side = 'top', flipping = false, focused = null, tween = null, pendingSide = null;
  // Dikey ekranda kartı uzun kenarı dikey kalacak şekilde yandan gösteriyoruz
  const portrait = () => camera.aspect < 0.85;
  const viewDir = () => portrait() ? new THREE.Vector3(0.8, 1, 0.1).normalize() : new THREE.Vector3(0, 1, 0.82).normalize();
  const focusDir = () => portrait() ? new THREE.Vector3(0.5, 1, 0.08).normalize() : new THREE.Vector3(0, 1, 0.55).normalize();
  function homeDist(){
    const a = camera.aspect, vf = THREE.MathUtils.degToRad(camera.fov);
    const hf = 2 * Math.atan(Math.tan(vf/2) * a);
    const [w, h] = portrait() ? [100, 142] : [138, 104];
    return Math.max(w / 2 / Math.tan(hf/2), h / 2 / Math.tan(vf/2));
  }
  function homeView(){ return {pos: viewDir().multiplyScalar(homeDist()).add(portrait() ? new THREE.Vector3(7, 0, 0) : new THREE.Vector3(0, 0, 7)), target: portrait() ? new THREE.Vector3(7, 0, 0) : new THREE.Vector3(0, 0, 7)}; }
  const ease = (t) => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2;
  function flyTo(view, dur = 900, done){
    if (reduce) dur = 1;
    tween = {p0:camera.position.clone(), t0:controls.target.clone(), p1:view.pos, t1:view.target, start:performance.now(), dur, done};
  }
  function setSide(s, after){
    if (flipping){ pendingSide = {s, after}; return; }
    if (s === side){ after && after(); return; }
    flipping = true; side = s; hideTip(); highlight(null); syncSideButtons();
    const from = board.rotation.z, to = s === 'top' ? 0 : Math.PI, st = performance.now(), dur = reduce ? 1 : 900;
    flyTo(homeView(), dur);
    (function step(){
      const t = Math.min(1, (performance.now() - st) / dur);
      board.rotation.z = from + (to - from) * ease(t); board.position.y = Math.sin(Math.PI * t) * 26;
      if (t < 1) requestAnimationFrame(step); else { board.position.y = 0; flipping = false; board.updateMatrixWorld(true); after && after(); if (pendingSide){ const q = pendingSide; pendingSide = null; setSide(q.s, q.after); } }
    })();
  }
  function focusHot(h, pinned){
    const go = () => {
      focused = h; highlight(h.refs); hideTip();
      const b = boxOf(h.refs), c = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length() / 2;
      const dist = Math.max(r * 3.3, 34);
      flyTo({pos:c.clone().add(focusDir().multiplyScalar(dist)), target:c}, 850);
      cardEl.innerHTML = infoHTML(infoFor(h.refs[0])) + `<button type="button" class="ukb-back">← Kartın tamamı</button>`;
      placeCard(); cardEl.hidden = false; cardEl.dataset.pinned = pinned ? '1' : '';
      cardEl.querySelector('.ukb-back').addEventListener('click', unfocus);
      document.querySelectorAll('#ukbList tr').forEach(tr => tr.classList.toggle('on', +tr.dataset.n === h.n));
    };
    if (h.side !== side) setSide(h.side, go); else go();
  }
  function unfocus(){
    if (!focused) return;
    focused = null; highlight(null); cardEl.hidden = true;
    document.querySelectorAll('#ukbList tr.on').forEach(tr => tr.classList.remove('on'));
    flyTo(homeView(), 800);
  }

  /* ---------- işaretçi ve fare ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let pointer = null, downAt = null, hoverRef = null;
  function pick(clientX, clientY){
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables.concat(boardMeshes), false)[0];
    if (!hit) return null;
    let o = hit.object; while (o && !o.userData.ref) o = o.parent;
    return o ? o.userData.ref : null;
  }
  const cv = renderer.domElement;
  cv.addEventListener('pointermove', (e) => { pointer = e; if (e.pointerType !== 'mouse') return; });
  cv.addEventListener('pointerleave', () => { pointer = null; if (!focused){ hoverRef = null; highlight(null); hideTip(); } cv.style.cursor = ''; });
  cv.addEventListener('pointerdown', (e) => { downAt = {x:e.clientX, y:e.clientY, t:performance.now()}; });
  cv.addEventListener('pointerup', (e) => {
    if (!downAt || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6 || performance.now() - downAt.t > 600) return;
    const ref = pick(e.clientX, e.clientY);
    if (!ref){ unfocus(); return; }
    const h = refToHot[ref];
    if (h) focusHot(h, true);
    else {
      // küçük parça: odakla ve kartta bilgisini göster
      focused = {n:null, refs:[ref], side:parts[ref].userData.side}; highlight([ref]); hideTip();
      const b = boxOf([ref]), c = b.getCenter(new THREE.Vector3());
      flyTo({pos:c.clone().add(focusDir().multiplyScalar(30)), target:c}, 850);
      cardEl.innerHTML = infoHTML(infoFor(ref)) + `<button type="button" class="ukb-back">← Kartın tamamı</button>`;
      placeCard(); cardEl.hidden = false; cardEl.querySelector('.ukb-back').addEventListener('click', unfocus);
    }
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') unfocus(); });
  controls.addEventListener('start', () => { tween = null; hideTip(); });

  /* ---------- düğmeler ---------- */
  const sideBtns = root.querySelectorAll('[data-side]');
  function syncSideButtons(){ sideBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.side === side))); }
  sideBtns.forEach(b => b.addEventListener('click', () => { if (focused){ focused = null; cardEl.hidden = true; } setSide(b.dataset.side); }));
  document.getElementById('ukbReset').addEventListener('click', () => { focused = null; cardEl.hidden = true; highlight(null); flyTo(homeView(), 800); });
  const numsBtn = document.getElementById('ukbNums');
  numsBtn.addEventListener('click', () => { const on = numsBtn.getAttribute('aria-pressed') !== 'true'; numsBtn.setAttribute('aria-pressed', String(on)); pinsEl.hidden = !on; });

  /* liste satırları: üzerine gelince yakınlaş, ayrılınca geri dön; tıklayınca sabitle */
  let leaveTimer = null, enterTimer = null;
  const stageInView = () => { const r = stage.getBoundingClientRect(); const vis = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0); return vis > r.height * 0.45; };
  document.querySelectorAll('#ukbList tbody tr').forEach(tr => {
    const h = HOT.find(x => x.n === +tr.dataset.n);
    tr.addEventListener('mouseenter', () => {
      clearTimeout(leaveTimer); clearTimeout(enterTimer);
      enterTimer = setTimeout(() => { if (stageInView() && (cardEl.dataset.pinned !== '1' || !focused)) focusHot(h, false); }, 180);
    });
    tr.addEventListener('mouseleave', () => { clearTimeout(enterTimer); clearTimeout(leaveTimer); leaveTimer = setTimeout(() => { if (cardEl.dataset.pinned !== '1') unfocus(); }, 260); });
    const pin = () => { focusHot(h, true); stage.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'center'}); };
    tr.addEventListener('click', pin);
    tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pin(); } });
  });

  /* ---------- boyut ve döngü ---------- */
  function resize(){
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(() => { resize(); if (!focused && !tween) { const v = homeView(); camera.position.copy(v.pos); controls.target.copy(v.target); } }).observe(stage);
  resize();
  const v0 = homeView();
  camera.position.copy(v0.pos.clone().multiplyScalar(1.6).add(new THREE.Vector3(-60, 40, 60))); controls.target.copy(v0.target);
  flyTo(v0, 1400);
  board.updateMatrixWorld(true); updateAnchors();

  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);
  const tmp = new THREE.Vector3(), camDir = new THREE.Vector3(), up = new THREE.Vector3(), toCam = new THREE.Vector3(), zAxis = new THREE.Vector3(0, 0, 1);
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    if (tween){
      const t = Math.min(1, (performance.now() - tween.start) / tween.dur), k = ease(t);
      camera.position.lerpVectors(tween.p0, tween.p1, k); controls.target.lerpVectors(tween.t0, tween.t1, k);
      if (t >= 1){ const d = tween.done; tween = null; d && d(); }
    }
    controls.enabled = !tween;
    controls.update();
    // fareyle parça üstüne gelme
    if (pointer && pointer.pointerType === 'mouse' && !tween && !flipping && !pointer.buttons){
      const ref = pick(pointer.clientX, pointer.clientY);
      cv.style.cursor = ref ? 'pointer' : '';
      if (ref !== hoverRef){
        hoverRef = ref;
        if (!focused){ if (ref){ const h = refToHot[ref]; highlight(h ? h.refs : [ref]); } else highlight(null); }
      }
      if (ref && !focused){ const r = stage.getBoundingClientRect(); showTip(infoFor(ref), null, pointer.clientX - r.left, pointer.clientY - r.top); }
      else if (!ref && !focused) hideTip();
    }
    if (hlRefs && flipping) highlight(null);
    // işaretçileri yerleştir
    const r = stage.getBoundingClientRect();
    camera.getWorldDirection(camDir);
    const flip = board.rotation.z;
    markers.forEach(m => {
      if (flipping) { m.el.style.opacity = 0; m.el.style.pointerEvents = 'none'; return; }
      tmp.copy(m.anchor).applyMatrix4(board.matrixWorld);
      up.set(0, m.h.side === 'top' ? 1 : -1, 0).applyAxisAngle(zAxis, flip);
      const facing = up.dot(toCam.subVectors(camera.position, tmp).normalize());
      tmp.project(camera);
      const ok = facing > 0.12 && tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05;
      m.el.style.opacity = ok ? (focused && focused !== m.h ? .35 : 1) : 0;
      m.el.style.pointerEvents = ok ? '' : 'none';
      m.el.style.transform = `translate(${((tmp.x + 1) / 2 * r.width).toFixed(1)}px,${((1 - tmp.y) / 2 * r.height).toFixed(1)}px)`;
    });
    renderer.render(scene, camera);
  });
}
