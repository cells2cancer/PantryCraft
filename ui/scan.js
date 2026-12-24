import { html, useState, useEffect, useRef, api, isPhone, Icon, Btn } from './lib.js';

// Reads barcodes, from the live camera or from a photo, right here on the phone.
let zx; const load = async () => { if (!zx) { await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'zxing.js'; s.onload = ok; s.onerror = () => no(new Error('The barcode reader didn’t load.')); document.head.append(s); }); zx = window.ZXing; } return zx; };
const hints = hard => new Map([...(hard ? [[zx.DecodeHintType.TRY_HARDER, true]] : []), [zx.DecodeHintType.POSSIBLE_FORMATS, [zx.BarcodeFormat.UPC_A, zx.BarcodeFormat.UPC_E, zx.BarcodeFormat.EAN_13, zx.BarcodeFormat.EAN_8]]]);
function decode(c, hard) { const px = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, l = new Uint8ClampedArray(c.width * c.height); for (let i = 0; i < l.length; i++) l[i] = (px[i * 4] * 2 + px[i * 4 + 1] * 5 + px[i * 4 + 2]) >> 3; try { const r = new zx.MultiFormatReader(); r.setHints(hints(hard)); return r.decode(new zx.BinaryBitmap(new zx.HybridBinarizer(new zx.RGBLuminanceSource(l, c.width, c.height)))).getText(); } catch { return null; } }
function turned(src, sx, sy, sw, sh, k, turn, c = document.createElement('canvas')) { const W = Math.round(sw * k), H = Math.round(sh * k); c.width = turn ? H : W; c.height = turn ? W : H; const g = c.getContext('2d', { willReadFrequently: true }); if (turn) { g.translate(H, 0); g.rotate(Math.PI / 2); } g.drawImage(src, sx, sy, sw, sh, 0, 0, W, H); return c; }
export async function readCode(file) {
  await load(); const b = await createImageBitmap(file);
  for (const max of [1000, 1600, 640]) for (const turn of [0, 1]) { const r = decode(turned(b, 0, 0, b.width, b.height, Math.min(1, max / Math.max(b.width, b.height)), turn), true); if (r) return r; } return null;
}
export const canScan = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
// The live camera. Point it at a barcode and it says what it read, once. The same number has to come up twice, so a blurry frame never adds the wrong food.
// not: what was scanned just now. It's passed over until it leaves the picture, or for four seconds, so saving doesn't scan the same can again.
export function Scanner({ on, off, note, not = '' }) {
  const v = useRef(), [bad, setBad] = useState(''), [ready, setReady] = useState(false), [lit, setLit] = useState(null), [again, setAgain] = useState(0), track = useRef(), say = useRef(); say.current = on;
  useEffect(() => {
    let stop = false, stream = null, last = '', turn = 0, gone = 0, skip = not, t0 = 0, c = document.createElement('canvas');
    const look = async () => {
      if (stop) return; const e = v.current;
      if (e && e.readyState > 1 && e.videoWidth) {
        const w = e.videoWidth, h = e.videoHeight, s = Math.min(w, h) * 0.94, code = decode(turned(e, (w - s) / 2, (h - s * 0.7) / 2, s, s * 0.7, Math.min(1, 900 / s), turn++ % 3 === 2, c), turn % 2 === 0);
        t0 = t0 || Date.now(); if (skip) { gone = code === skip ? 0 : gone + 1; if (gone > 5 || Date.now() - t0 > 4000) skip = ''; else if (code === skip) return void setTimeout(look, 90); }
        if (code && code === last) { stop = true; if (navigator.vibrate) navigator.vibrate(60); say.current(code); return; } if (code) last = code;
      }
      setTimeout(look, 90);
    };
    (async () => {
      try {
        await load(); stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }); if (stop) return stream.getTracks().forEach(t => t.stop());
        const t = track.current = stream.getVideoTracks()[0], can = t.getCapabilities ? t.getCapabilities() : {}; if (can.focusMode && can.focusMode.includes('continuous')) t.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {}); setLit(can.torch ? false : null);
        v.current.srcObject = stream; await v.current.play(); setReady(true); look();
      } catch (e) { if (!stop) setBad(e.name === 'NotAllowedError' ? (isPhone ? 'PantryCraft isn’t allowed to use the camera. Tap Try again and choose Allow. If it doesn’t ask, open your phone’s Settings, then Apps, PantryCraft, Permissions, and allow Camera.' : 'This browser isn’t allowed to use the camera.') : e.name === 'NotFoundError' ? 'No camera was found.' : 'The camera didn’t start. Another app may be using it.'); }
    })();
    const woke = () => { if (document.visibilityState === 'visible' && track.current && (track.current.readyState === 'ended' || track.current.muted)) setAgain(x => x + 1); }; document.addEventListener('visibilitychange', woke);
    return () => { stop = true; document.removeEventListener('visibilitychange', woke); if (stream) stream.getTracks().forEach(t => t.stop()); };
  }, [again]);
  const light = () => track.current.applyConstraints({ advanced: [{ torch: !lit }] }).then(() => setLit(!lit)).catch(() => setLit(null));
  if (bad) return html`<div class="scan off"><p>${bad}</p><p class="btns"><${Btn} kind="main" onClick=${() => { setBad(''); setAgain(again + 1); }}>Try again<//><${Btn} onClick=${off}>Type it instead<//></p></div>`;
  return html`<div class="scan"><video ref=${v} playsinline muted></video><i class="aim"></i><p>${ready ? note || 'Point at the barcode' : 'Starting the camera…'}</p>${lit != null && html`<button type="button" class="torch ${lit ? 'on' : ''}" aria-pressed=${lit} onClick=${light}><${Icon} n="bulb" s=${20} />Light</button>`}</div>`;
}
