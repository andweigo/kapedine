gsap.registerPlugin(ScrollTrigger);
const DATA = {"cups": {"spanish": ["img/cup-spanish-0.webp", "img/cup-spanish-1.webp", "img/cup-spanish-2.webp", "img/cup-spanish-3.webp", "img/cup-spanish-4.webp", "img/cup-spanish-5.webp", "img/cup-spanish-6.webp", "img/cup-spanish-7.webp", "img/cup-spanish-8.webp"], "matcha": ["img/cup-matcha-0.webp", "img/cup-matcha-1.webp", "img/cup-matcha-2.webp", "img/cup-matcha-3.webp", "img/cup-matcha-4.webp", "img/cup-matcha-5.webp", "img/cup-matcha-6.webp", "img/cup-matcha-7.webp", "img/cup-matcha-8.webp"], "ube": ["img/cup-ube-0.webp", "img/cup-ube-1.webp", "img/cup-ube-2.webp", "img/cup-ube-3.webp", "img/cup-ube-4.webp", "img/cup-ube-5.webp", "img/cup-ube-6.webp", "img/cup-ube-7.webp", "img/cup-ube-8.webp"], "mango": ["img/cup-mango-0.webp", "img/cup-mango-1.webp", "img/cup-mango-2.webp", "img/cup-mango-3.webp", "img/cup-mango-4.webp", "img/cup-mango-5.webp", "img/cup-mango-6.webp", "img/cup-mango-7.webp", "img/cup-mango-8.webp"], "strawberry": ["img/cup-strawberry-0.webp", "img/cup-strawberry-1.webp", "img/cup-strawberry-2.webp", "img/cup-strawberry-3.webp", "img/cup-strawberry-4.webp", "img/cup-strawberry-5.webp", "img/cup-strawberry-6.webp", "img/cup-strawberry-7.webp", "img/cup-strawberry-8.webp"], "salt": ["img/cup-salt-0.webp", "img/cup-salt-1.webp", "img/cup-salt-2.webp", "img/cup-salt-3.webp", "img/cup-salt-4.webp", "img/cup-salt-5.webp", "img/cup-salt-6.webp", "img/cup-salt-7.webp", "img/cup-salt-8.webp"]}, "bits": {"bean1": "img/bit-bean1.webp", "bean2": "img/bit-bean2.webp", "ice1": "img/bit-ice1.webp", "mango1": "img/bit-mango1.webp"}, "img": {"cafe": "img/cafe.webp", "dusk": "img/dusk.webp", "tent": "img/tent.webp", "iced": "img/iced.webp", "lattes2": "img/lattes2.webp", "lemon": "img/lemon.webp", "strings": "img/strings.webp", "biscoff": "img/biscoff.webp", "trio": "img/trio.webp", "closed": "img/closed.webp", "mango": "img/mango.webp", "club": "img/club.webp", "burger": "img/burger.webp", "chicken": "img/chicken.webp", "sisig": "img/sisig.webp", "waffle": "img/waffle.webp", "pesto": "img/pesto.webp", "turon2": "img/turon2.webp", "cheesecups": "img/cheesecups.webp", "wings": "img/wings.webp", "creampasta": "img/creampasta.webp", "cheesebrownie": "img/cheesebrownie.webp", "matcha": "img/matcha.webp", "strawberry": "img/strawberry.webp", "mango2": "img/mango2.webp", "cappu": "img/cappu.webp", "saltposter": "img/saltposter.webp"}, "logo": ["M199.7 644.1C201.6 644.1 201.6 637.7 201.6 519.7L201.6 395.6L199.6 395.6L199.0 395.6L162.6 395.6C119.8 395.6 122.3 395.6 125.3 397.7C132.7 404.3 137.5 411.4 140.4 420.0C143.9 425.6 143.9 414.4 143.9 534.8L143.9 644.1L143.9 644.1C143.9 644.1 199.0 644.1 199.7 644.1Z", "M375.5 644.1C376.1 644.1 375.4 641.8 371.8 636.9C371.1 636.0 369.8 634.2 368.8 632.8C367.7 631.3 366.1 629.1 365.1 627.8C364.1 626.5 362.3 623.9 360.9 622.0C359.6 620.1 357.7 617.5 356.7 616.2C355.7 614.8 354.0 612.4 352.9 610.9C350.8 607.9 346.5 601.9 341.7 595.5C340.2 593.3 338.3 590.8 337.6 589.9C336.9 588.9 335.1 586.4 333.6 584.3C330.2 579.6 326.6 574.6 324.7 572.1C323.9 571.0 322.6 569.2 321.8 568.0C320.9 566.8 319.8 565.2 319.2 564.5C318.6 563.7 317.3 562.0 316.4 560.6C315.4 559.3 313.8 557.1 312.9 555.8C311.9 554.5 309.3 550.8 307.0 547.8C304.8 544.7 302.2 541.1 301.2 539.8C300.3 538.4 298.9 536.6 298.3 535.6C297.6 534.7 296.3 532.8 295.4 531.6C293.0 528.5 291.0 525.8 288.2 521.9C287.0 520.1 284.4 516.6 282.6 514.1C280.8 511.6 278.8 508.9 278.1 507.9C277.4 507.0 276.5 505.7 276.0 505.0C275.5 504.3 274.4 502.8 273.5 501.5C272.6 500.2 271.4 498.6 270.8 497.8C270.2 497.0 269.3 495.7 268.7 494.9C266.9 492.4 268.2 491.6 254.8 504.0C240.7 517.1 237.6 519.9 236.9 520.5C233.9 522.8 228.5 528.3 228.5 529.1C228.5 530.0 228.4 529.8 234.9 538.7C236.2 540.5 237.9 542.8 238.7 544.0C239.6 545.2 241.1 547.4 242.2 548.9C243.3 550.4 245.0 552.6 245.8 553.9C246.7 555.1 248.5 557.5 249.8 559.3C251.1 561.0 253.4 564.2 255.0 566.4C256.5 568.6 258.5 571.4 259.4 572.6C260.3 573.9 261.9 576.1 263.0 577.5C265.2 580.7 270.7 588.2 273.0 591.4C273.9 592.6 275.2 594.4 275.9 595.3C276.6 596.3 277.6 597.8 278.3 598.6C279.3 600.0 280.5 601.7 283.5 605.9C284.1 606.7 285.1 608.2 285.8 609.0C286.4 609.9 287.4 611.3 288.0 612.1C288.6 613.0 290.0 614.8 291.0 616.3C292.0 617.7 293.3 619.3 293.8 620.0C294.2 620.7 295.4 622.3 296.4 623.7C297.3 625.0 298.8 627.0 299.6 628.2C300.4 629.3 302.1 631.6 303.4 633.4C308.9 641.2 310.5 644.1 311.2 644.1C312.1 644.1 375.0 644.1 375.5 644.1Z", "M301.2 453.4C302.1 452.6 305.6 449.1 309.0 445.7C312.4 442.4 316.0 438.8 317.0 437.9C318.0 436.9 321.8 433.3 325.4 429.9C339.8 415.9 347.6 408.8 359.1 399.2C361.5 395.6 361.9 395.6 361.5 395.6C361.2 395.6 354.7 395.6 310.9 395.6L260.6 395.6L260.5 395.6C260.5 395.6 260.9 395.6 262.3 398.3C267.7 402.2 270.0 404.0 271.6 405.5C272.5 406.5 273.4 407.2 273.5 407.2C274.9 407.2 285.2 421.5 289.2 428.9C292.7 435.3 296.9 446.8 298.0 453.1C298.4 455.6 298.8 455.6 301.2 453.4Z", "M475.6 644.1L477.6 644.1L477.6 519.5L477.6 395.6L475.6 395.6C474.6 395.6 418.8 395.6 418.8 395.6C418.8 395.6 418.8 644.1 418.8 644.1C418.8 644.1 418.8 644.1 447.1 644.1L475.0 644.1L475.6 644.1Z", "M555.5 644.1C558.6 641.9 561.9 641.2 562.9 640.9C563.8 640.6 565.5 640.0 566.5 639.7C570.3 638.6 578.1 635.2 581.5 633.2C588.4 629.0 590.8 627.4 594.9 624.3C611.9 611.1 626.9 589.5 634.1 568.1C634.3 567.3 635.0 565.4 635.5 563.9C637.7 557.6 639.4 550.4 640.3 544.2C640.6 542.1 641.0 539.2 641.3 537.9C642.3 532.7 642.5 510.5 641.6 504.7C640.7 499.2 640.2 496.0 640.0 494.1C639.5 490.5 636.9 480.0 635.5 476.1C635.2 475.3 634.6 473.7 634.2 472.6C631.9 466.0 630.4 462.5 626.9 455.6C622.9 447.8 617.8 439.8 613.3 434.2C606.2 425.4 600.4 419.8 592.1 413.6C589.2 411.5 588.4 410.9 584.0 408.2C581.4 406.6 575.5 403.6 573.1 402.6C563.2 398.7 557.1 395.6 547.3 395.6C541.1 395.6 541.1 395.6 545.2 401.5C545.6 402.0 546.1 402.7 546.4 403.2C546.6 403.6 547.3 404.6 547.8 405.3C553.7 414.0 563.5 437.2 565.1 446.6C565.2 447.1 565.5 448.0 565.7 448.6C566.0 449.2 566.5 451.0 566.9 452.7C567.2 454.3 567.9 457.3 568.4 459.4C569.8 465.6 570.3 468.4 571.5 476.0C571.8 477.7 572.2 480.0 572.4 481.1C572.6 482.2 572.7 483.6 572.7 484.2C572.7 484.8 573.0 486.7 573.2 488.5C575.2 501.6 575.2 537.1 573.3 551.6C573.0 553.5 572.7 556.0 572.6 557.1C572.5 558.2 572.3 559.6 572.2 560.1C572.0 561.1 571.2 565.5 570.7 569.1C570.5 571.1 569.9 573.8 568.3 580.9C566.4 589.7 566.2 590.4 565.8 591.2C565.6 591.7 565.3 593.0 565.0 594.1C563.9 598.8 560.0 610.6 558.5 613.6C558.1 614.4 557.4 616.2 556.9 617.4C554.9 622.8 548.2 634.9 545.2 638.5C542.2 644.1 541.9 644.1 542.4 644.1C543.2 644.1 548.7 644.1 555.5 644.1Z", "M906.4 644.1C906.4 642.1 906.4 644.1 906.4 587.9L906.4 549.1L904.0 548.1C903.4 547.0 900.7 543.9 897.4 540.3C896.4 539.2 894.4 537.0 893.0 535.4C891.6 533.8 889.6 531.6 888.8 530.6C887.9 529.6 885.5 527.0 883.6 524.9C881.7 522.7 879.5 520.2 878.6 519.3C876.5 516.9 871.3 511.1 869.0 508.5C867.9 507.3 865.8 505.0 864.3 503.3C862.8 501.6 860.8 499.3 859.8 498.2C858.7 497.0 856.9 495.0 855.8 493.7C852.2 489.7 848.7 485.8 845.6 482.4C844.0 480.6 841.7 477.9 840.4 476.5C839.2 475.1 836.8 472.5 835.3 470.7C833.7 469.0 831.4 466.4 830.1 465.0C828.9 463.6 827.2 461.7 826.4 460.8C825.5 459.9 823.7 457.8 822.2 456.1C820.8 454.5 818.0 451.4 816.0 449.1C807.1 439.2 804.3 436.1 801.1 432.5C799.2 430.4 797.2 428.2 796.6 427.5C796.1 426.9 793.7 424.2 791.4 421.6C789.0 419.0 786.3 415.9 785.3 414.8C784.2 413.6 782.6 411.8 781.6 410.7C780.7 409.7 778.8 407.6 777.4 406.0C773.0 400.9 768.4 395.6 767.9 395.6C767.3 395.6 682.0 395.6 681.1 395.6C680.1 395.6 681.0 395.6 684.6 401.0C685.6 402.0 689.0 405.7 692.1 409.3C699.4 417.4 703.0 421.3 708.6 427.5C711.1 430.2 714.3 433.7 715.8 435.3C719.2 439.1 724.2 444.5 727.9 448.6C729.5 450.3 731.8 452.9 733.0 454.2C734.1 455.5 736.8 458.5 738.8 460.7C740.9 463.0 744.3 466.7 746.4 469.0C753.2 476.6 756.8 480.6 761.4 485.5C763.9 488.1 766.7 491.2 767.6 492.3C768.6 493.5 770.8 495.9 772.5 497.7C774.2 499.6 776.1 501.6 776.6 502.2C777.1 502.9 779.1 505.1 781.0 507.1C782.9 509.2 788.1 514.9 792.5 519.8C796.9 524.6 802.2 530.4 804.2 532.6C806.3 534.8 808.6 537.4 809.4 538.3C811.6 540.8 821.4 551.6 823.5 553.9C824.5 555.0 826.8 557.5 828.6 559.5C830.4 561.5 832.6 563.9 833.4 564.7C834.2 565.6 836.1 567.7 837.5 569.2C840.9 573.0 841.3 573.5 845.0 577.5C846.7 579.4 849.5 582.4 851.1 584.2C852.8 586.1 855.1 588.7 856.4 590.0C857.6 591.3 859.9 593.8 861.5 595.6C863.1 597.4 866.3 601.0 868.8 603.6C871.2 606.3 875.7 611.2 878.8 614.6C881.8 618.0 886.4 623.0 888.8 625.7C891.3 628.4 895.8 633.4 898.8 636.7C904.1 644.1 906.4 644.1 906.4 644.1Z", "M770.1 644.1C770.7 644.1 770.3 644.1 765.5 639.1C760.7 635.4 756.2 631.4 751.7 626.5C749.2 623.8 747.7 621.9 742.8 615.6C741.9 614.5 740.4 612.5 736.7 607.5C735.4 605.7 732.7 601.7 729.7 597.0C728.3 594.9 727.9 594.2 724.0 587.2C721.0 581.9 718.8 577.3 716.1 570.9C713.2 564.1 713.2 564.1 711.9 572.0C711.4 574.8 710.9 577.7 710.8 578.5C709.8 583.6 708.7 588.3 708.4 589.5C708.2 590.3 707.7 592.2 707.4 593.9C705.8 600.7 699.5 617.0 695.9 623.5C691.7 631.2 689.0 634.8 683.3 640.4C680.7 644.1 680.4 644.1 681.2 644.1C682.0 644.1 769.5 644.1 770.1 644.1Z", "M902.7 453.6C902.9 452.8 903.3 451.3 903.5 450.2C904.1 447.8 906.4 439.1 906.4 437.0C908.5 433.8 910.0 430.3 911.2 427.5C912.0 425.9 912.8 424.0 913.2 423.2C914.7 419.5 919.0 411.7 922.3 406.8C924.0 404.2 929.4 395.6 930.0 395.6C930.5 395.6 930.3 395.6 929.7 395.6C928.8 395.6 855.3 395.6 855.0 395.6C854.5 395.6 854.9 395.6 857.4 398.1C859.7 399.7 861.7 401.3 865.4 404.3C867.4 406.0 872.7 410.9 873.9 412.3C885.9 425.6 894.6 438.7 899.6 451.2C901.4 455.8 901.9 456.1 902.7 453.6Z"], "lite": ["cafe", "dusk", "tent", "latte", "iced", "lattes2", "lemon", "strings", "ube", "biscoff", "trio", "closed", "mango", "club", "burger", "chicken", "sisig", "waffle", "pesto", "turon2", "cheesecups", "wings", "creampasta", "cheesebrownie", "bowl", "matcha", "strawberry", "mango2", "cappu", "saltposter"]};                     // { cups, bits, img, logo }
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, STACK = matchMedia('(max-width:1100px) and (orientation:portrait)'), small = () => STACK.matches, narrow = () => innerWidth <= 820;   // small: upright phone or tablet, scenes are stacked. narrow: one column of text
const clamp = gsap.utils.clamp, lerp = gsap.utils.interpolate, ease = gsap.parseEase, IMG = DATA.img, PARTS = DATA.logo.map(d => new Path2D(d));
document.querySelectorAll('img[data-k]').forEach(i => { IMG[i.dataset.k] = i.getAttribute('src'); });
if (DATA.lite && Math.min(innerWidth, innerHeight) * (devicePixelRatio || 1) < 900) DATA.lite.forEach(k => { IMG[k] = `img/s/${k}.webp`; });   // hosted page: smaller photos for smaller screens
const peso = n => `<span class="sr">₱</span><span class="peso" aria-hidden="true">P</span>${n}`;
const scrub = (trigger, start = 'top top', end = 'bottom bottom', x = {}) => ({ trigger, start, end, scrub: true, invalidateOnRefresh: true, ...x });
const shown = (el, cb, m = '0px') => new IntersectionObserver(e => cb(e[0].isIntersecting), { rootMargin: m }).observe(el);

let lenis = null, vel = 0;
if (!calm) {
  lenis = new Lenis({ autoRaf: false, lerp: .1 });
  lenis.on('scroll', e => { vel = e.velocity; ScrollTrigger.update(); });
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
const soft = t => .5 - Math.cos(Math.PI * t) / 2, goTo = (y, duration = 1) => lenis ? lenis.scrollTo(y, { duration, easing: soft }) : scrollTo(0, y);
/* links: a short hop glides there, a long one goes behind a curtain instead of racing through every scene */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || calm || e.ctrlKey || e.metaKey) return; const to = $(a.hash); if (!to) return; e.preventDefault();
  const at = () => a.hash === '#top' ? 0 : to.getBoundingClientRect().top + scrollY, arrive = () => { to.tabIndex = -1; to.focus({ preventScroll: true }); history.replaceState(null, '', a.hash); };
  if (Math.abs(at() - scrollY) < innerHeight * 1.5) { goTo(at()); return arrive(); }
  gsap.timeline().set('#veil', { visibility: 'visible' }).fromTo('#veil', { yPercent: 100 }, { yPercent: 0, duration: .5, ease: 'power3.inOut' })
    .call(() => { lenis.scrollTo(at(), { immediate: true, force: true }); arrive(); }).to('#veil', { yPercent: -100, duration: .6, ease: 'power3.inOut' }, '+=.14').set('#veil', { visibility: 'hidden' });
});
let mx = 0, my = 0, smx = 0, smy = 0;
addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
const SLOW = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3, DPR = () => Math.min(devicePixelRatio || 1, SLOW ? 1.5 : 2);
const TZ = { timeZone: 'Asia/Manila' }, today = new Intl.DateTimeFormat('en-CA', TZ).format(new Date());   // 2026-12-27
const now = (([h, m]) => h + m / 60)(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', ...TZ }).format(new Date()).split(':').map(Number));
const SPECIAL = { '2026-12-31': [8, 17] }, [OPENS, CLOSES] = SPECIAL[today] || [8, 22], isOpen = now >= OPENS && now < CLOSES, ampm = h => `${(h + 11) % 12 + 1} ${h < 12 ? 'AM' : 'PM'}`;   // from the shop's post of 24 December 2026

/* ---------- hero: the logo is a stencil you look, then walk, through ---------- */
const sheet = $('#sheet'), sx = sheet.getContext('2d'), room = $('#room'), hero = { p: 0, cut: calm ? 1 : 0, lean: 0 }, OPEN = .66;   // OPEN: how far through the hero the logo has opened fully
const LW = 804.7, LX = 125.3, FOCUS = [448.2, 520], SUB = [['K', 152], ['A', 239], ['P', 326], ['E', 412], ['D', 573], ['I', 656], ['N', 814], ['E', 901]];
let HW, HH;
function drawSheet() {
  const c = sx, d = DPR(), p = hero.p, m = small(); c.setTransform(d, 0, 0, d, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, HW, HH);
  if (p >= OPEN) return;
  c.fillStyle = '#f4f2ee'; c.fillRect(0, 0, HW, HH);
  const u = Math.min(HW * (m ? .9 : .92), HH * (HH < 500 ? 1.36 : 1.62)) / LW, t = p / OPEN, far = 1.12 * Math.max(HW / (58.8 * u), HH / (248.5 * u)), z = Math.exp(Math.log(far) * ease('sine.in')(t)) * (1 + hero.lean);   // grows at an even rate until the I fills the screen, whatever its shape
  const x0 = (HW - LW * u) / 2 + (FOCUS[0] - LX) * u, y0 = HH * (m ? .4 : .415), k = ease('sine.inOut')(clamp(0, 1, t * 1.5)), fx = lerp(x0, HW / 2, k), fy = lerp(y0, HH / 2, k);
  c.translate(fx, fy); c.scale(u * z, u * z); c.translate(-FOCUS[0], -FOCUS[1]); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000';
  PARTS.forEach((path, i) => { // on arrival each piece is cut out in turn, alternately from the top and the bottom
    const q = ease('power3.inOut')(clamp(0, 1, hero.cut * 1.9 - i * .125)); if (!q) return;
    if (q < 1) { c.save(); c.beginPath(); c.rect(100, i % 2 ? 390 : 650 - 262 * q, 860, 262 * q); c.clip(); c.fill(path); c.restore(); } else c.fill(path);
  });
  const a = clamp(0, 1, 1 - p / .1) * clamp(0, 1, hero.cut * 3 - 2); if (a) { c.globalCompositeOperation = 'source-over'; c.globalAlpha = a; c.fillStyle = '#15110f'; c.font = '500 29px Jost'; c.textAlign = 'center'; SUB.forEach(([t, x]) => c.fillText(t, x, 688)); c.globalAlpha = 1; }
}
function sizeHero() { HW = innerWidth; HH = $('.hero .pin').clientHeight; const d = DPR(); sheet.width = HW * d; sheet.height = HH * d; drawSheet(); sheet.style.background = 'none'; }
$('#openNow').textContent = isOpen ? `Open now, until ${ampm(CLOSES)}` : 'Closed now. Coffee starts at 8 AM';
if (today <= '2026-12-31') $('#holiday').textContent = ' On December 31 we close at 5 PM. January 1 is as usual.';

/* ---------- statement ---------- */
{ const p = $('#say'); [...p.childNodes].forEach(n => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w ? ' ' : ''); const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s); }); n.replaceWith(f); } else n.style.objectPosition = n.dataset.pos; }); }

/* ---------- drinks ---------- */
const DR = [
  { k: 'spanish', n: ['Spanish', 'Latte'], bg: '#d47e34', sc: '#fffaf0', bits: ['bean1', 'bean2', 'bean1'], p: 'Espresso over sweet, creamy milk, capped with foam.', s: [['Hot 12oz', 115], ['Iced 12oz', 115], ['Iced 16oz', 145]], photo: 'iced' },
  { k: 'matcha', n: ['Dirty', 'Matcha'], bg: '#bccb5c', sc: '#3d5510', bits: ['bean2', 'ice1', 'bean1'], p: 'Matcha at the bottom, milk in the middle, espresso on top.', s: [['Hot 12oz', 145], ['Iced 12oz', 145], ['Iced 16oz', 160]], photo: 'matcha' },
  { k: 'ube', n: ['Ube taro', 'Frappe'], bg: '#a283c8', sc: '#fffaf0', bits: ['ice1'], p: 'Our new frappe. Ube and taro, blended thick, under a big swirl.', photo: 'ube' },
  { k: 'mango', n: ['Mango', 'Shake'], bg: '#ffcb3d', sc: '#b8400a', bits: ['mango1'], p: 'Thick enough to stand up in the glass.', photo: 'mango' },
  { k: 'strawberry', n: ['Strawberry', 'Milk'], bg: '#ff9f98', sc: '#8f1024', bits: ['ice1'], p: 'Strawberry at the bottom, cold milk on top. No coffee in it.', s: [['Iced 16oz', 140]], photo: 'strawberry' },
  { k: 'salt', n: ['Sea salt', 'Latte'], bg: '#9fccd4', sc: '#8a3c0c', bits: ['bean1', 'bean2', 'ice1'], p: 'Smooth espresso with a touch of sea salt and creamy foam.', photo: 'saltposter' },
];
const full_ = d => d.n.join(' ').replace(/(^|\s)\S/g, c => c.toUpperCase()), split = w => [...w].map(c => c === ' ' ? '&nbsp;' : `<i>${c}</i>`).join('');
$('#names').innerHTML = DR.map((d, i) => `<${i ? 'h3' : 'h2'} aria-label="${full_(d)}"><span class="a" aria-hidden="true">${split(d.n[0])}</span><span class="b" style="color:${d.sc}" aria-hidden="true">${d.n[1]}</span></${i ? 'h3' : 'h2'}>`).join('');
$('#infos').innerHTML = DR.map(d => { const last = d.s && d.s[d.s.length - 1]; return `<div class="info"><p>${d.p}${d === DR[0] ? ' <span class="tip"><span class="m">Scroll</span><span class="t">Swipe up</span> for the next drink.</span>' : ''}</p><dl class="sizes${d.s ? '' : ' ask'}">${(d.s || [['Price', 'Ask at the counter']]).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><button type="button" class="btn" data-add="${full_(d)}${last ? ', ' + last[0].toLowerCase() : ''}" data-price="${last ? last[1] : ''}">Add to my list</button></div>`; }).join('') + DR.map(d => `<div class="snap"><img loading="lazy" src="${IMG[d.photo]}" alt="${full_(d)}, photographed at the shop"></div>`).join('');
$('#picker').innerHTML = DR.map(d => `<button>${full_(d)}</button>`).join('') + '<p class="tip">Scroll, or pick one</p>';
const nms = $('#names').children, inf = $$('.info'), snp = $$('.snap'), dots = $$('#picker button');
const FR = {}, bgc = $('#bg'), cupc = $('#cup'), bx = bgc.getContext('2d'), box = $('#cupbox'), shadow = $('#shadow'); let W, H, CX;
const S = { k: '', turn: 0, spin: 0, y: 0, rot: 0, bgFrom: DR[0].bg, bgTo: DR[0].bg, wipe: 1, tilt: 0, tv: 0 };
async function loadCups() { for (const d of DR) { FR[d.k] = await Promise.all(DATA.cups[d.k].map(u => { const i = new Image(); i.src = u; return i.decode().then(() => i); })); if (gl) addTex(d.k); if (calm && d.k === S.k) drawCup(); } }
function size() {
  W = innerWidth; H = $('.stage').clientHeight; const d = DPR(); bgc.width = W * d; bgc.height = H * d; CX = small() ? .5 : .73;
  const pad = parseFloat(getComputedStyle(nms[0]).left) || 20, tall = small() ? H * .15 : Math.min(H * .33, (Math.min(...inf.map(e => e.offsetTop)) - nms[0].offsetTop - 14) / 1.86);
  [...nms].forEach(n => { ['--fs', '--fb'].forEach(v => n.style.setProperty(v, '100px')); const room = small() ? W - pad * 2 : W * .53 - pad, wa = $('.a', n).offsetWidth, wb = $('.b', n).offsetWidth, fs = Math.min(room / wa * 100, tall); n.style.setProperty('--fs', fs + 'px'); n.style.setProperty('--fb', Math.min(room * .8 / wb * 100, fs * 1.05, H * (small() ? .14 : .26)) + 'px'); });
}
/* each cup is rendered from 9 angles; between two angles both frames slide around the cup's own curve, so the print turns */
const gl = cupc.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }), c2 = gl ? null : cupc.getContext('2d'); let TEX = {}, U, up, probe;
function glInit() {
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, 'precision highp float;varying vec2 v;uniform sampler2D a,b,w;uniform float u;const float D=.1308997;void main(){float R=max(texture2D(w,vec2(.5,v.y)).r*.5,.02),n=clamp((v.x-.5)/R,-1.,1.),c=R*sqrt(1.-n*n)*D;gl_FragColor=mix(texture2D(a,v-vec2(c*u,0.)),texture2D(b,v+vec2(c*(1.-u),0.)),u);}'));
  gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const l = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  U = gl.getUniformLocation(P, 'u'); [...'abw'].forEach((n, i) => gl.uniform1i(gl.getUniformLocation(P, n), i)); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  up = src => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  for (const k in FR) addTex(k);
}
function addTex(k) { // half-width of the drink on every row, read from its own outline
    if (!probe) { const c = document.createElement('canvas'); c.width = 500; c.height = 815; probe = c.getContext('2d', { willReadFrequently: true }); } const x = probe;
    x.clearRect(0, 0, 500, 815); x.drawImage(FR[k][4], 0, 0); const d = x.getImageData(0, 0, 500, 815).data, o = x.createImageData(1, 815); for (let y = 0; y < 815; y++) { let h = 0; for (let q = 0; q < 250; q++) if (d[(y * 500 + q) * 4 + 3] > 90) { h = 250 - q; break; } o.data[y * 4] = h / 250 * 255; o.data[y * 4 + 3] = 255; }
    const w = document.createElement('canvas'); w.width = 1; w.height = 815; w.getContext('2d').putImageData(o, 0, 0); TEX[k] = { f: FR[k].map(up), w: up(w) };
}
cupc.addEventListener('webglcontextlost', e => { e.preventDefault(); TEX = {}; }); cupc.addEventListener('webglcontextrestored', glInit);
function drawCup() {
  const f = FR[S.k]; if (!f && c2) return; const a = clamp(0, 7.999, 4 + (S.turn + S.spin) / 7.5), i = Math.floor(a), T = TEX[S.k];
  if (c2) { c2.clearRect(0, 0, 500, 815); return c2.drawImage(f[Math.round(a)], 0, 0); }
  if (!T) return gl.clear(gl.COLOR_BUFFER_BIT); [T.f[i], T.f[i + 1], T.w].forEach((t, k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.uniform1f(U, a - i); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
const bitsEl = $('#bits'), SPOT = [[-.27, -.33, 1.1], [-.36, -.06, .75], [-.3, .2, .6], [.24, .02, .95], [-.2, .39, 1.35], [-.05, -.46, .5]], SPOTM = [[-.4, -.16, 1.2], [.34, -.2, .9], [-.42, .1, .8], [.38, .14, 1.3]]; let bits = [], live = [];
function makeBits(d) {
  bits.forEach(b => calm ? b.el.remove() : gsap.to(b, { s: 0, by: b.by - 160, duration: .4, ease: 'power2.in', onComplete: () => b.el.remove() }));
  bits = (small() ? SPOTM : SPOT).map(([x, y, z], i) => { const el = new Image(); el.src = DATA.bits[d.bits[i % d.bits.length]]; el.alt = ''; el.style.filter = z > 1.2 ? 'blur(2.5px)' : z < .6 ? 'blur(1.5px)' : ''; bitsEl.append(el);
    const b = { el, x, y, z, r: i * 67, s: calm ? 1 : 0, by: calm ? 0 : 120, out: calm ? 1 : .35 }; if (!calm) gsap.to(b, { s: 1, by: 0, out: 1, duration: 1.15, delay: .42 + i * .04, ease: 'expo.out' }); return b; });
  live = [...live.filter(b => b.el.isConnected), ...bits];
}
function placeBits(t) {
  if (!W) return;
  const u = Math.min(W * (small() ? 1.05 : .95), H * 1.5);
  for (const b of live) { const w = u * .1 * b.z, x = W * CX + b.x * u * b.out - smx * 42 * b.z, y = H * (small() ? .47 : .5) + b.y * H * .86 * b.out + b.by + Math.sin(t * .8 + b.r) * 13 * b.z - smy * 26 * b.z - vel * 1.6 * b.z; b.el.style.width = w + 'px'; b.el.style.transform = `translate(${x - w / 2}px,${y - w / 2}px) scale(${Math.max(0, b.s)}) rotate(${b.r + t * 9 * (b.z - .2) * (b.x < 0 ? 1 : -1) + vel * .8}deg)`; }
}
let painted = '';
function drawBg(t) {
  if (!W || (S.wipe === 1 && painted === S.bgTo + W + H)) return; painted = S.wipe === 1 ? S.bgTo + W + H : '';   // a still colour needs no repaint
  const c = bx, d = DPR(); c.setTransform(d, 0, 0, d, 0, 0); c.fillStyle = S.bgFrom; c.fillRect(0, 0, W, H);
  if (S.wipe > 0) { const y = lerp(H + 60, -80, S.wipe), a = 34 * Math.sin(Math.PI * clamp(0, 1, S.wipe)); c.fillStyle = S.bgTo; c.beginPath(); c.moveTo(0, H + 90); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, y + Math.sin(x / W * 7 + t * 3) * a + Math.sin(x / W * 13 - t * 2) * a * .4); c.lineTo(W + 20, H + 90); c.fill(); }
}
let cur = -1, tl;
function show(i, first) {
  if (i === cur) return; const old = cur; cur = i; const d = DR[i], up = i > old ? 1 : -1, groups = [nms, inf, snp];
  dots.forEach((b, k) => b.setAttribute('aria-current', k === i));
  if (calm) { groups.forEach(g => [...g].forEach((e, k) => e.classList.toggle('on', k === i))); Object.assign(S, { k: d.k, bgFrom: d.bg, bgTo: d.bg, wipe: 1 }); drawBg(0); drawCup(); makeBits(d); return placeBits(0); }
  tl && tl.kill(); tl = gsap.timeline();
  [...nms].forEach((w, k) => { if (k !== i && w.classList.contains('on')) { gsap.killTweensOf($$('i', w)); tl.to($$('i', w), { yPercent: -115 * up, duration: .32, stagger: .008, ease: 'power3.in', onComplete: () => k !== cur && w.classList.remove('on') }, 0).to($('.b', w), { opacity: 0, duration: .2 }, 0); } });
  [inf, snp].forEach(g => g.forEach((w, k) => { if (k !== i && w.classList.contains('on')) tl.to(w, { autoAlpha: 0, duration: .16, onComplete: () => { if (k !== cur) { w.classList.remove('on'); gsap.set(w, { clearProps: 'all' }); } } }, 0); }));
  if (!first) { S.bgFrom = S.wipe > .5 ? S.bgTo : S.bgFrom; S.bgTo = d.bg; S.wipe = 0; tl.to(S, { y: -1.15 * up, rot: 16 * up, spin: 30 * up, duration: .42, ease: 'power3.in' }, 0); }
  const at = first ? .1 : .4; gsap.killTweensOf([inf[i], snp[i]]); gsap.set([inf[i], snp[i]], { clearProps: 'all' });
  tl.add(() => { S.k = d.k; Object.assign(S, { y: 1.15 * up, rot: -18 * up, spin: -30 * up }); groups.forEach(g => g[i].classList.add('on')); makeBits(d); }, at)
    .to(S, { wipe: 1, duration: 1, ease: 'power2.inOut' }, first ? 0 : .12)
    .to(S, { y: 0, rot: 0, duration: 1.15, ease: 'back.out(1.25)' }, at + .02).to(S, { spin: 0, duration: 1.6, ease: 'power3.out' }, at + .02)
    .fromTo($$('i', nms[i]), { yPercent: k => k % 2 ? 112 : -112 }, { yPercent: 0, duration: .8, stagger: .022, ease: 'expo.out' }, at)
    .set($('.b', nms[i]), { opacity: 1 }, at).fromTo($('.b', nms[i]), { clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -10% -20% 0)', duration: .8, ease: 'power2.inOut' }, at + .3)      // written on, left to right
    .fromTo(inf[i].children, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .55, stagger: .05, ease: 'expo.out' }, at + .22)
    .fromTo(snp[i], { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .7, ease: 'expo.out' }, at + .3);
}
const N = DR.length - 1, pour = ScrollTrigger.create({ trigger: '#drinks', start: 'top top', end: 'bottom bottom', onUpdate: s => show(Math.round(clamp(0, N, s.progress * (N + .7) - .1))) });
dots.forEach((b, i) => b.addEventListener('click', () => goTo(pour.start + (pour.end - pour.start) * (i + .1) / (N + .7))));
let seen = false, last = 0; shown($('.stage'), v => { seen = v; });
function loopCup(t) {
  if (!seen) return; const dt = Math.min(.04, t - last || .016); last = t;
  const want = clamp(-11, 11, -vel * .22 + smx * 2.5); S.tv += ((want - S.tilt) * 55 - S.tv * 7) * dt; S.tilt += S.tv * dt;
  const drift = Math.sin(t * .55), bob = Math.sin(t * 1.1) * .011; S.turn = small() ? drift * 17 : drift * 8 + smx * 19;
  cupc.style.transform = `translate(${smx * -12}px,${(S.y + bob) * H + smy * 8}px) rotate(${S.tilt + S.rot + Math.sin(t * .7) * 1.1}deg)`;
  const far = clamp(0, 1, Math.abs(S.y) * 1.6); shadow.style.opacity = (1 - far) * .9; shadow.style.transform = `scale(${1 - bob * 9 - far * .5},1)`;
  drawBg(t); drawCup(); placeBits(t);
}

/* ---------- menu board ---------- */
const same = (p, s) => s.split(', ').map(n => [n, p]);
const MENU = {   // from the shop's menu board, sent December 2026. A price of null shows as "Ask". A third value is the line under the name
  Coffee: { pics: ['latte', 'iced', 'lattes2'], g: [
    { h: 'Espresso', sizes: ['hot 12oz', 'iced 12oz', 'iced 16oz'], items: [['Americano', [110, 110, 120]], ['Cappuccino', [120, 120, 130]], ...same([115, 115, 145], 'Caramel Macchiato, White Mocha, Dark Mocha, Biscoff Latte, Almond Latte, Brown Butter Latte, Spanish Latte, Salted Caramel'), ['Dirty Matcha', [145, 145, 160]]] },
    { h: 'Add-ons', items: [...same(25, 'Flavored syrup, Fruit syrup, Flavored sauce'), ['Espresso shot', 35], ['Coffee jelly', 15], ['Chocolate chips', 15], ['Milk', 20], ['Swap to oat or almond milk', 50]] },
    { h: 'Not on the board', items: [['Sea Salt Latte', null]] }] },
  'Not coffee': { pics: ['strawberry', 'mango2'], g: [
    { h: 'Hot or iced', sizes: ['hot 12oz', 'iced 16oz'], items: [['Chocolate', [110, 120]], ['Cloud Matcha', [150, 160]]] },
    { h: 'Iced milk', hint: '16oz, milk tea 22oz', items: [['Strawberry Milk', 140], ['Strawberry Yogurt Milk', 155], ['Raspberry Yogurt Milk', 155], ['Thai Milktea', 120]] },
    { h: 'Hot tea', hint: '12oz', suf: 'tea', items: same(90, 'Earl Grey, Pure Camomile, Lemon & Ginger') },
    { h: 'Not on the board', items: [['Mango Shake', null]] }] },
  Frappes: { pics: ['ube', 'strings', 'biscoff'], g: [
    { h: 'With coffee', suf: 'frappe', items: [['Java Chip', 179], ['Peppermint Mocha', 169], ['Triple Chocolate Mocha', 169]] },
    { h: 'Without coffee', suf: 'frappe', items: [...same(169, 'White Chocolate, Creamy Vanilla, Salted Caramel, Cookies & Cream, Matcha'), ...same(179, 'Dark Chocolate, Matcha Oreo, Strawberry, Raspberry, Mixed Berries')] },
    { h: 'Not on the board', suf: 'frappe', items: [['Ube Taro', null]] }] },
  'Lemonade & soda': { pics: ['lemon'], g: [
    { h: 'Lemonade', hint: '22oz', suf: 'lemonade', items: [['Classic', 85], ...same(105, 'Yakult, Peppermint, Raspberry, Strawberry, Mixed Berries, Lychee, Passion Fruit, Green Apple, Kiwi'), ['Strawberry Lychee', 110], ['Raspberry Lychee', 110]] },
    { h: 'Fruity soda', hint: '22oz', suf: 'soda', items: same(115, 'Raspberry, Strawberry, Mixed Berries, Passion Fruit, Green Apple, Kiwi, Peach, Lychee') }] },
  'Rice & wings': { pics: ['bowl', 'sisig', 'wings'], g: [
    { h: 'Rice bowls', suf: 'rice bowl', items: [...same(159, 'Bangus belly, Corned beef, Chicken tocino, Spam, Fish fillet, Pork skinless longganisa'), ...same(189, 'Beef tapa, Hungarian sausage, Chicken teriyaki, Sizzling pork sisig'), ['Cheesy sausage overload', 219]] },
    { h: 'Wings', hint: 'Four pieces, with rice or fries', suf: 'wings', items: same(169, 'Teriyaki, Spicy teriyaki, Garlic parmesan, Spicy garlic parmesan, Sweet chili, Salted egg, Soy garlic, Spicy buffalo, Smoked BBQ, Spicy BBQ') },
    { h: 'Chicken tenders', suf: 'chicken tenders', items: same(179, 'Smoked BBQ, Teriyaki') },
    { h: 'Student meals', suf: 'student meal', items: [['Two wings with rice', 99], ['Longganisa rice bowl', 99]] },
    { h: 'Not on the board', items: [['Fried chicken, rice or fries', null]] }] },
  Breakfast: { pics: ['waffle', 'cappu'], g: [
    { h: 'Big breakfast', hint: 'Each comes with waffle, hash brown, scrambled egg and maple syrup', suf: 'big breakfast', items: same(255, 'K: Spam, A: Hungarian sausage, P: Bacon, E: Fish fillet') },
    { h: 'Waffles', hint: 'Four pieces, topped with whipped cream', suf: 'waffle', items: [['Plain', 90], ...same(115, 'Cheese, Chocolate, Caramel, Strawberry'), ...same(125, 'Ham & Cheese, S’mores, Nutty Nutella'), ...same(129, 'Strawberry Banana, Chocolate Banana')] }] },
  'Pasta & snacks': { pics: ['pesto', 'creampasta', 'club'], g: [
    { h: 'Pasta', hint: 'White sauce and mushroom, topped with parmesan', items: [['Creamy Tuna Pesto', 210, 'Basil pesto and tuna'], ['Creamy Carbonara', 210, 'Ham'], ['Truffle Pasta', 240, 'Truffle pesto and shiitake'], ['Crispy Chicken Alfredo', 260, 'Chicken fillet']] },
    { h: 'Starters', items: [['Solo Fries', 40], ['Barkada Fries', 165, 'Two flavors: cheese, BBQ, sour cream or honey butter'], ['Mojos', 120], ['Sour & Cream Wedges', 120], ['Fish & Fries', 160], ['Nachos', 165], ['Cheesy Bacon Fries', 170]] },
    { h: 'Burgers & sandwiches', items: [['Classic Burger', 49], ['Cheesy Burger', 69], ['Beef Burger Overload', 160, 'KDN patty, cheese, fries and dip'], ['Clubhouse Sandwich', 165, 'Ham, egg, cheese, fries and dip'], ['Buffalo Chicken Burger', 180, 'Chicken breast, buffalo sauce, cheese, fries and dip'], ['Premium Beef Burger', 210, 'Angus patty, cheese, wedges and dip'], ['Fish Fillet Burger', 230, 'Cream dory, cheese, wedges and dip']] }] },
  Dessert: { pics: ['turon2', 'cheesecups', 'cheesebrownie'], g: [
    { h: 'From the counter', hint: 'Not on the board, so ask what’s out today', items: same(null, 'Banana Ube Turon, Dark Chocolate Cheesecake Cups, Double Chocolate Brownies, Cheesecake Brownies') }] },
};
const cap = s => s[0].toUpperCase() + s.slice(1); let sz = 'iced 16oz', tab = 'Coffee';
const cup = g => g.sizes.includes(sz) ? sz : g.sizes[g.sizes.length - 1];   // the chosen size, or this group's largest if it has no such cup
const list = new Map(); try { JSON.parse(sessionStorage.kdn26 || '[]').forEach(([k, v]) => list.set(k, v)); } catch {}
const PLUS = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1V11M1 6H11"/></svg>', cats = $('#cats'), items = $('#items'), shots = $('#shots');
const full = (g, n) => n + (g.suf ? ' ' + g.suf : '') + (g.sizes ? ', ' + cup(g) : '');
cats.innerHTML = Object.keys(MENU).map((k, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="items">${k}</button>`).join('');
function drawItems() {
  items.innerHTML = MENU[tab].g.map(g => `<div class="grp"><h3>${g.h}</h3>${g.sizes ? `<div class="sz" role="group" aria-label="Cup size">${g.sizes.map(s => `<button type="button" data-sz="${s}" aria-pressed="${s === cup(g)}">${cap(s)}</button>`).join('')}</div>` : g.hint ? `<p class="hint">${g.hint}</p>` : ''}<ul>${g.items.map(([n, p, note]) => { const pr = g.sizes ? p[g.sizes.indexOf(cup(g))] : p, f = full(g, n), q = list.get(f)?.q; return `<li><button type="button" class="it${q ? ' has' : ''}" data-add="${f}" data-price="${pr ?? ''}" ><span class="nm"><span class="sr">Add </span>${n}${note ? `<small>${note}</small>` : ''}</span><span class="dots"></span><span class="pr${pr ? '' : ' ask'}">${pr ?? 'Ask'}</span><span class="plus" aria-hidden="true">${q || PLUS}</span></button></li>`; }).join('')}</ul></div>`).join('');
}
function setTab(k, anim) {
  tab = k; $$('button', cats).forEach(b => { const on = b.textContent === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) items.setAttribute('aria-labelledby', b.id); }); drawItems();
  shots.innerHTML = MENU[k].pics.map(p => `<div class="shot"><img src="${IMG[p]}" alt="">${Array.from({ length: 7 }, (_, i) => `<b style="left:${i / 7 * 100}%;width:${100 / 7 + .4}%"></b>`).join('')}</div>`).join('');
  if (calm) return $$('b', shots).forEach(b => b.remove());
  gsap.fromTo($$('b', shots), { scaleX: 1 }, { scaleX: 0, duration: .55, stagger: { amount: .3 }, ease: 'power3.inOut', delay: anim ? 0 : .5, paused: !anim, id: 'slats' }); gsap.fromTo($$('.shot img', shots), { scale: 1.25 }, { scale: 1.02, duration: 1.3, ease: 'expo.out' });
  if (anim) gsap.fromTo('.grp', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .04, ease: 'expo.out', clearProps: 'all' });
}
cats.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.textContent === tab) return; setTab(b.textContent, true); if (narrow()) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); ScrollTrigger.refresh(); });
cats.addEventListener('keydown', e => { const k = Object.keys(MENU), i = k.indexOf(tab), n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: k.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); const b = $$('button', cats)[(n + k.length) % k.length]; b.click(); b.focus({ preventScroll: true }); });
items.addEventListener('click', e => { const s = e.target.closest('[data-sz]'); if (!s) return; sz = s.dataset.sz; drawItems(); $(`[data-sz="${sz}"]`, items).focus({ preventScroll: true }); if (!calm) gsap.fromTo('.grp:first-child .pr', { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .3, stagger: .012, ease: 'expo.out' }); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return; const k = b.dataset.add, v = list.get(k) || { p: b.dataset.price ? +b.dataset.price : null, q: 0 }; v.q++; list.set(k, v); tray();
  if (b.classList.contains('it')) { b.classList.add('has'); $('.plus', b).textContent = v.q; }
  if (!calm) { const r = (b.querySelector('.plus') || b).getBoundingClientRect(), t = $('#trayBar').getBoundingClientRect(), o = document.createElement('div'); o.style.cssText = `position:fixed;z-index:60;left:${r.left + r.width / 2 - 8}px;top:${r.top + r.height / 2 - 8}px;width:16px;height:16px;background:#ffe227;box-shadow:0 0 0 1.5px #15110f;pointer-events:none`; document.body.append(o); gsap.to(o, { x: t.left + 40 - r.left, rotation: 180, duration: .55, ease: 'power1.in' }); gsap.to(o, { y: t.top + 20 - r.top, duration: .55, ease: 'back.in(1.4)', onComplete: () => o.remove() }); }
});
const trayEl = $('#tray');
function tray() {
  let n = 0, sum = 0, ask = 0; list.forEach(v => { n += v.q; v.p ? sum += v.p * v.q : ask += v.q; });
  try { sessionStorage.kdn26 = JSON.stringify([...list]); } catch {}
  const was = trayEl.hidden; trayEl.hidden = !n; if (!n) { trayEl.classList.remove('open'); $('#trayBar').setAttribute('aria-expanded', false); return; }
  if (was && !calm) gsap.fromTo(trayEl, { yPercent: 160 }, { yPercent: 0, duration: .5, ease: 'expo.out', clearProps: 'transform' });
  $('#trayCount').textContent = `${n} on your list`; $('#trayTotal').innerHTML = (sum ? peso(sum) : '') + (ask ? `<small>${sum ? ' + ' : ''}ask</small>` : '');
  $('#trayList').innerHTML = [...list].map(([k, v]) => `<li><span>${k}</span><button type="button" class="q" data-k="${k}" data-n="-1" aria-label="One less ${k}">&minus;</button><b>${v.q}</b><button type="button" class="q" data-k="${k}" data-n="1" aria-label="One more ${k}">+</button></li>`).join('');
}
$('#trayList').addEventListener('click', e => { const b = e.target.closest('.q'); if (!b) return; const { k, n } = b.dataset, v = list.get(k); v.q += +n; if (v.q < 1) list.delete(k); tray(); drawItems(); ($$('.q').find(x => x.dataset.k === k && x.dataset.n === n) || $('#trayBar')).focus({ preventScroll: true }); });
$('#trayBar').addEventListener('click', () => $('#trayBar').setAttribute('aria-expanded', trayEl.classList.toggle('open')));
$('#clear').addEventListener('click', () => { list.clear(); tray(); drawItems(); });
$('#copy').addEventListener('click', async () => {
  const msg = 'Hi po! Gusto ko po sanang umorder:\n' + [...list].map(([k, v]) => `${v.q} x ${k}${v.p ? ' (P' + v.p + ')' : ''}`).join('\n') + '\nMagkano po lahat? Salamat po!';
  let ok = false; try { await navigator.clipboard.writeText(msg); ok = true; } catch { const a = document.createElement('textarea'); a.value = msg; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch {} a.remove(); }
  $('#trayNote').textContent = ok ? 'List copied. Paste it into the chat, then send.' : 'Your browser blocked copying. Type your list in the chat instead.';
  open('https://m.me/GrabYourCoffeeHere', '_blank', 'noopener');
});
setTab('Coffee'); tray();

/* ---------- on the table ---------- */
const DISH = [   // a tall picture, then a stacked pair, and so on: [photo, name, price or note, shape]
  [['club', 'Clubhouse sandwich', 165, 1.42]], [['chicken', 'Fried chicken and rice', 'New', 1.36], ['burger', 'Burger and fries', 'Snacks', 1.36]],
  [['sisig', 'Sizzling pork sisig', 189, 1.1]], [['waffle', 'Big breakfast', 255, 1.42], ['pesto', 'Creamy tuna pesto', 210, 1.42]],
  [['mango', 'Mango shake', 'By the neon', .74]], [['turon2', 'Banana ube turon', 'Merienda', 1.36], ['cheesecups', 'Dark chocolate cheesecake', 'Dessert', 1.36]],
  [['wings', 'Wings and rice', 169, 1.42]], [['creampasta', 'Crispy chicken Alfredo', 260, 1.42], ['cheesebrownie', 'Cheesecake brownies', 'Dessert', 1.42]],
  [['bowl', 'Chicken teriyaki bowl', 189, 1.12]]];
$('#rail').innerHTML = `<div class="intro"><h2>On the <em>table</em></h2><p class="tip"><span class="m">Keep scrolling</span><span class="t">Keep swiping up</span> and the plates slide past</p></div>` + DISH.map(c => `<div class="col${c.length > 1 ? ' two' : ''}">${c.map(([k, n, t, r]) => `<figure class="dish" style="--r:${r}"><div><img loading="lazy" src="${IMG[k]}" alt="${n}"></div><figcaption><b>${n}</b><span${typeof t === 'number' ? ' class="d"' : ''}>${t}</span></figcaption></figure>`).join('')}</div>`).join('');

/* ---------- a day, 8 to 10 ---------- */
const DAY = [[8, '8:00', 'AM', 'Doors open', 'Get the window bar while it’s free, and start with a latte.', 'trio'], [12, '12:00', 'PM', 'Lunch', 'Chicken teriyaki over rice, or the sizzling sisig. Either one is 189.', 'bowl'], [15, '3:00', 'PM', 'Merienda', 'Banana ube turon, and a latte to go with it.', 'turon2'], [18.5, '6:30', 'PM', 'Lights on', 'The red sign and the string lights come on outside. Stay a while.', 'dusk'], [22, '10:00', 'PM', 'Good night', 'The sign on the door flips. See you at eight.', 'closed']], SKY = [['#f3dfbd', '#15110f', '#a8451a'], ['#ffe227', '#15110f', '#a32f12'], ['#e58a45', '#15110f', '#4b1d1c'], ['#3a1b33', '#fbf6ec', '#ffe227'], ['#15110f', '#fbf6ec', '#ffe227']];
const SL = 9, dayPics = $('#dayPics'), clock = $('#clock');
dayPics.innerHTML = DAY.map(d => `<div class="dp" style="--im:url(${IMG[d[5]]});--bp:50% ${d[5] === 'trio' ? 78 : 50}%">${'<i></i>'.repeat(SL)}</div>`).join('');
$('#dayTxt').innerHTML = DAY.map(d => `<div><h3>${d[3]}</h3><p><span class="sr">${d[1]} ${d[2]}. </span>${d[4]}</p></div>`).join('');
clock.innerHTML = '<span></span><span></span><span></span><span></span><span></span><small></small>';
const dps = $$('.dp'), dts = $$('#dayTxt>div'), strip = (k, t, b) => `inset(${t}% ${Math.max(0, 100 - (k + 1) / SL * 100 - .2)}% ${b}% ${k / SL * 100}%)`;
$('#ruler').innerHTML = '<svg></svg>'; const rul = $('#ruler svg'); let mark;
function drawRuler() { const w = $('#ruler').clientWidth; if (!w) return; const x = h => (h - 8) / 14 * w; let o = ''; for (let h = 8; h <= 22; h += .5) { const big = h % 2 === 0; o += `<path d="M${x(h)} ${big ? 0 : 10}V24" stroke="currentColor" stroke-width="1.5" opacity="${big ? 1 : .45}"/>`; if (h === 8 || h === 12 || h === 16 || h === 20 && w > 420 || h === 22) o += `<text x="${x(h)}" y="50" fill="currentColor" font-family="Jost" font-weight="500" font-size="16" text-anchor="${h === 8 ? 'start' : h === 22 ? 'end' : 'middle'}">${(h + 11) % 12 + 1} ${h < 12 ? 'AM' : 'PM'}</text>`; } if (isOpen) o += `<path d="M${x(now)} -2l-6 -10h12z" fill="currentColor"><title>Now</title></path>`; rul.innerHTML = o + '<path id="mk" d="M0 -10V28" stroke="currentColor" stroke-width="5"/>'; mark = $('#mk'); }
let dcur = -1;
function day(i) {
  if (i === dcur) return; const up = i > dcur ? 1 : -1, old = dcur; dcur = i; const s = DAY[i][1].padStart(5, ' '), sp = $$('span', clock);
  const sec = $('#day'), [bg, fg, ac] = SKY[i]; sec.style.cssText = `--db:${bg};--df:${fg};--da:${ac}`; sec.dataset.nav = i > 2 ? 'dark' : 'light'; sec.dataset.ground = bg; navState();
  dps.forEach((p, k) => { p.style.zIndex = k === i ? 2 : k === old ? 1 : 0; });
  gsap.killTweensOf(dps[i].children); gsap.fromTo(dps[i].children, { clipPath: k => up > 0 ? strip(k, 100, 0) : strip(k, 0, 100) }, { clipPath: k => strip(k, 0, 0), duration: old < 0 ? 0 : .7, stagger: { each: .035, from: up > 0 ? 'start' : 'end' }, ease: 'power3.inOut' });
  dts.forEach((d, k) => { gsap.killTweensOf(d); k === i ? gsap.fromTo(d, { autoAlpha: 0, y: 24 * up }, { autoAlpha: 1, y: 0, duration: .5, delay: .12, ease: 'expo.out' }) : gsap.to(d, { autoAlpha: 0, duration: .15 }); });
  sp.forEach((e, k) => { const ch = s[k]; if (e.dataset.c === ch) return; e.dataset.c = ch; const o = $('.now', e); gsap.killTweensOf($$('b', e)); $$('b', e).forEach(b => b !== o && b.remove()); if (o) { o.classList.remove('now'); gsap.set(o, { yPercent: 0 }); } const n = document.createElement('b'); n.className = 'now'; n.textContent = ch.trim(); e.style.display = ch === ' ' ? 'none' : ''; if (up > 0) e.append(n); else e.prepend(n); if (o) gsap.fromTo([o, n], { yPercent: up > 0 ? 0 : -100 }, { yPercent: up > 0 ? -100 : 0, duration: .55, delay: k * .03, ease: 'power3.inOut', onComplete: () => { o.remove(); gsap.set(n, { yPercent: 0 }); } }); });
  $('small', clock).textContent = DAY[i][2];
}

/* ---------- story: K, D, N, built one piece at a time ---------- */
const LET = [['latte', 96, 352, 300, 400, 125, 372], ['tent', 372, 380, 420, 280, 411, 592], ['cafe', 628, 385, 372, 279, 640, 931]], who = [0, 0, 0, 1, 1, 2, 2, 2], cam = { i: 0 };   // photo box, then where the letter starts and ends
$('#build').innerHTML = `<defs>${DATA.logo.map((d, i) => `<clipPath id="c${i}"><path d="${d}"/></clipPath>`).join('')}</defs>`  + DATA.logo.map((d, i) => { const [n, x, y, w, h] = LET[who[i]]; return `<g class="pc"><g clip-path="url(#c${i})"><image href="${IMG[n]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></g><path class="inkp" d="${d}" fill="#15110f" opacity="0"/></g>`; }).join('') + SUB.map(([t, x]) => `<text class="sb" x="${x}" y="688" text-anchor="middle" font-family="Jost" font-weight="500" font-size="28" fill="#15110f">${t}</text>`).join('');

function camera() { // 0, 1, 2 look closely at K, D and N; 3 is the whole logo
  const w = innerWidth, h = $('.story .pin').clientHeight, m = small(), at = i => { if (i > 2) return [528, 520, Math.min(w * (m ? .9 : .82) / 806, h * .62 / 250), .5, .47]; const [, , , , , a, b] = LET[i]; return [(a + b) / 2, 520, Math.min(w * (m ? .8 : .43) / (b - a), h * (m ? .4 : .7) / 250), m ? .5 : .285, m ? .33 : .5]; };
  const a = at(Math.floor(cam.i)), b = at(Math.min(3, Math.floor(cam.i) + 1)), t = cam.i % 1, v = a.map((x, k) => k === 2 ? x * Math.pow(b[2] / x, t) : lerp(x, b[k], t));
  $('#build').setAttribute('viewBox', `${v[0] - w * v[3] / v[2]} ${v[1] - h * v[4] / v[2]} ${w / v[2]} ${h / v[2]}`);
}

/* ---------- reviews: one cup each ---------- */
const cupSvg = k => `<svg viewBox="0 0 60 78" aria-hidden="true"${k === 1 ? ' style="transform:rotate(-96deg) translate(6px,2px)"' : ''}><path d="M8 12H52L46 76H14Z" fill="${k === 5 ? '#c08a56' : k === 4 ? '#e6c79f' : 'none'}" stroke="#15110f" stroke-width="2.4" stroke-linejoin="round"/><path d="M5 5H55V13H5Z" fill="#fbf6ec" stroke="#15110f" stroke-width="2.4" stroke-linejoin="round"/><svg x="16" y="34" width="28" height="11" viewBox="125 395 806 249"><use href="#logo" x="125" y="395" width="806" height="249"/></svg></svg>`;
$('#cups').innerHTML = [[5, 18, 'Five stars'], [4, 2, 'Four'], [3, 2, 'Three'], [1, 1, 'One']].map(([k, n, t]) => `<figure><figcaption>${t}: ${n}</figcaption><div>${cupSvg(k).repeat(n)}</div></figure>`).join('');

/* ---------- visit ---------- */
$('#signText').innerHTML = isOpen ? 'Come in, we’re <strong>Open</strong>' : 'Sorry, we’re <strong>Closed</strong>';
const swing = $('#swing'), sw = { a: calm ? 0 : 9, v: 0 }; let signOn = false; shown($('#doorsign'), v => { signOn = v; if (v && Math.abs(sw.a) < .5) sw.v = 60; });
swing.addEventListener('pointermove', e => { sw.v += clamp(-14, 14, e.movementX * .9); }); swing.addEventListener('click', () => { sw.v += 160; });
function loopSign(dt) { if (!signOn) return; sw.v += (-sw.a * 22 - sw.v * .9) * dt; sw.a = clamp(-26, 26, sw.a + sw.v * dt); swing.style.transform = `rotate(${sw.a}deg)`; }

/* ---------- footer: the neon sign and the string lights ---------- */
$('#neon').innerHTML = '<rect class="tube" x="10" y="10" width="980" height="420" rx="6"/><g transform="translate(-59.4 -361) scale(1.06)">' + DATA.logo.map(d => `<path class="tube" d="${d}"/>`).join('') + '</g>' + SUB.map(([t, x]) => `<text class="tube nt" x="${x * 1.06 - 59.4}" y="388" text-anchor="middle" font-family="Jost" font-weight="500" font-size="30" style="stroke-width:2">${t}</text>`).join('');
const tubes = $$('.tube'), sBtn = $('#switch'); let power = false, neonTl;
function neon(on) {
  if (on === power) return; power = on; neonTl && neonTl.kill(); sBtn.setAttribute('aria-pressed', on); $('#foot').classList.toggle('lit', on); $('span', sBtn).textContent = on ? 'Switch the sign off' : 'Switch the sign on';
  if (calm || !on) return tubes.forEach(t => t.classList.toggle('on', on)); neonTl = gsap.timeline();
  tubes.forEach((t, i) => { const at = i < 9 ? i * .09 : .8; [0, .05, .11, .16, .3].forEach((o, k) => neonTl.call(() => t.classList.toggle('on', k % 2 === 0), null, at + o)); });
}
sBtn.addEventListener('click', () => neon(!power)); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { neon(true); o.disconnect(); } }, { threshold: .45 }).observe($('.sign'));
const lc = $('#lights'), lx = lc.getContext('2d'); let LWd, LHt, ropes = [], lit = calm ? 1 : 0, lvis = false, px = -999, py = -999, pvx = 0;
function rope() { LWd = lc.clientWidth; LHt = lc.clientHeight; lc.width = LWd * DPR(); lc.height = LHt * DPR(); const m = small() || innerHeight < 500, n = small() ? 9 : 21; ropes = [[-.03, 30, 1.03, 70], [-.03, 120, 1.03, 10]].map(([a, y0, b, y1], r) => { const p = []; for (let i = 0; i <= n; i++) { const u = i / n; const x = lerp(a * LWd, b * LWd, u), y = lerp(y0, y1, u) + (m ? 50 : 80) * 4 * u * (1 - u); p.push({ x, y, ox: x, oy: y, pin: !i || i === n, k: r * n + i }); } return { p, L: Math.hypot(p[1].x - p[0].x, p[1].y - p[0].y) * 1.01 }; }); }
$('#foot').addEventListener('pointermove', e => { const b = lc.getBoundingClientRect(), x = e.clientX - b.left; pvx = x - px; px = x; py = e.clientY - b.top; }, { passive: true });
const glow = document.createElement('canvas'); glow.width = glow.height = 128; { const g = glow.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,205,110,.75)'); r.addColorStop(.3, 'rgba(255,170,60,.24)'); r.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }
let beat = 0;
function lights(t) {
  if (!lvis || (!calm && beat++ % 2)) return;   // every other frame is plenty for a slow sway, and halves the work
  const c = lx, d = DPR(); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, LWd, LHt);
  for (const { p, L } of ropes) {
    if (!calm) { for (const q of p) if (!q.pin) { let vx = (q.x - q.ox) * .985, vy = (q.y - q.oy) * .985; const dx = q.x - px, dy = q.y - py, d2 = dx * dx + dy * dy; if (d2 < 8000) { const f = 1 - d2 / 8000; vx += clamp(-3, 3, pvx * .09) * f; vy += (dy > 0 ? 1 : -1) * .35 * f; } vx += Math.sin(t * .8 + q.k) * .008; q.ox = q.x; q.oy = q.y; q.x += vx; q.y += vy + .16; }
      for (let k = 0; k < 10; k++) for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, h = Math.hypot(dx, dy) || 1, f = (h - L) / h / 2; if (!a.pin) { a.x += dx * f * (b.pin ? 2 : 1); a.y += dy * f * (b.pin ? 2 : 1); } if (!b.pin) { b.x -= dx * f * (a.pin ? 2 : 1); b.y -= dy * f * (a.pin ? 2 : 1); } } }
    c.strokeStyle = '#5a3a2c'; c.lineWidth = 2.5; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y)); c.stroke();
    for (const q of p) if (!q.pin) { const on = clamp(0, 1, lit * 50 - q.k); if (on) { c.globalAlpha = on * (.88 + .12 * Math.sin(t * 3 + q.k * 1.7)); c.drawImage(glow, q.x - 62, q.y - 48, 124, 124); c.globalAlpha = 1; } c.fillStyle = '#5a3a2c'; c.fillRect(q.x - 4, q.y, 8, 9); c.fillStyle = on > .5 ? '#ffe9b0' : '#6d4a3c'; c.beginPath(); c.arc(q.x, q.y + 16, 8, 0, 7); c.fill(); }
  }
  pvx *= .8;
}
shown(lc, v => { lvis = v; if (v && calm) lights(0); });

/* ---------- scroll motion ----------
   the opening is ready at once; everything further down is set up in small slices so the page never freezes on a phone */
const later = [() => { size(); show(0, true); }, () => { drawRuler(); rope(); if (!calm) camera(); }];
if (!calm) {
  gsap.timeline({ scrollTrigger: scrub('#hero', 'top top', 'bottom bottom', { scrub: .7 }), defaults: { ease: 'none' }, onUpdate() { const was = hero.p > .5; hero.p = this.progress(); drawSheet(); if (was !== hero.p > .5) navState(); } })
    .fromTo('#hello', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -30, duration: .14 }, .02).fromTo('#room', { scale: 1.4 }, { scale: 1, duration: .84, ease: 'sine.inOut' }, 0)
    .to('#shade', { opacity: 1, duration: .2, ease: 'sine.inOut' }, .56).fromTo('#comein', { autoAlpha: 0 }, { autoAlpha: 1, duration: .02 }, .64).fromTo('#comein h2', { clipPath: 'inset(0 0 100% 0)', yPercent: 40 }, { clipPath: 'inset(0 0 -10% 0)', yPercent: 0, duration: .2, ease: 'power2.out' }, .64).fromTo('#comein p', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .14, ease: 'power2.out' }, .74)
    .to({}, { duration: .1 }, .9);
  $('#enter').addEventListener('click', () => goTo(($('#hero').offsetHeight - innerHeight) * .94, 3));
  // before the first scroll the logo leans towards you twice, to show that it opens
  hero.nudge = gsap.timeline({ delay: 2.4, repeat: 1, repeatDelay: 3.5, onUpdate: drawSheet }).to(hero, { lean: .055, duration: .9, ease: 'sine.inOut' }).to(hero, { lean: 0, duration: 1.1, ease: 'sine.inOut' });
  addEventListener('scroll', () => { hero.nudge.kill(); gsap.to(hero, { lean: 0, duration: .4 }); }, { once: true, passive: true });
  later.push(() => {
  gsap.to('#say .w', { color: '#15110f', stagger: .1, ease: 'none', scrollTrigger: scrub('.say', 'top 62%', 'bottom 72%') });
  $$('#say img').forEach(i => gsap.fromTo(i, { clipPath: 'inset(0 50% 0 50%)', scale: 1.15 }, { clipPath: 'inset(0 0% 0 0%)', scale: 1, ease: 'power2.out', scrollTrigger: scrub(i, 'top 88%', 'top 55%') }));
  }, () => {   // the board unfolds on its hinge
  gsap.timeline({ scrollTrigger: { trigger: '#board', start: 'top 74%', once: true } }).fromTo('.p-l', { ...(narrow() ? { rotationX: -70 } : { rotationY: 74 }), opacity: 0 }, { rotationX: 0, rotationY: 0, opacity: 1, duration: 1.1, ease: 'expo.out', clearProps: 'transform' }, 0).fromTo('.p-r', { ...(narrow() ? { rotationX: -70 } : { rotationY: -74 }), opacity: 0 }, { rotationX: 0, rotationY: 0, opacity: 1, duration: 1.25, ease: 'expo.out', clearProps: 'transform' }, .12).call(() => gsap.fromTo($$('b', shots), { scaleX: 1 }, { scaleX: 0, duration: .6, stagger: { amount: .4 }, ease: 'power3.inOut' }), null, .5);
  }, () => {
  const rail = $('#rail'), run = gsap.to(rail, { x: () => innerWidth - rail.scrollWidth, ease: 'none', scrollTrigger: scrub('#table') });
  $$('.dish img').forEach(i => gsap.fromTo(i, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: i.parentNode, containerAnimation: run, start: 'left right', end: 'right left', scrub: true } }));
  $$('.dish>div').forEach((d, i) => { if (d.getBoundingClientRect().left > innerWidth * .9) gsap.from(d, { clipPath: i % 2 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)', duration: .9, ease: 'expo.out', scrollTrigger: { trigger: d, containerAnimation: run, start: 'left 92%' } }); });
  }, () => {
  ScrollTrigger.create({ ...scrub('#day'), onUpdate: s => { const p = clamp(0, 1, s.progress * 1.16 - .05), h = 8 + p * 14; if (mark) mark.setAttribute('transform', `translate(${p * $('#ruler').clientWidth} 0)`); let i = 0; DAY.forEach((d, k) => { if (h >= d[0] - .35) i = k; }); day(i); } });
  day(0);
  }, () => {
  gsap.set('.sb, .steps li > *', { opacity: 0 });
  const from = [[-260, -200, -40], [180, 320, 60], [240, -300, 30], [0, -420, 0], [380, 60, 50], [-120, -380, -24], [-60, 330, 90], [300, -120, -70]], st = $$('.steps li'), b = gsap.timeline({ scrollTrigger: scrub('#story', 'top top', 'bottom bottom', { scrub: .3 }) });
  $$('.pc').forEach((g, i) => { const w = who[i], n = i - who.indexOf(w); b.fromTo(g, { x: from[i][0], y: from[i][1], rotation: from[i][2], opacity: 0, transformOrigin: '50% 50%' }, { x: 0, y: 0, rotation: 0, opacity: 1, duration: .8, ease: 'power3.out' }, w * 1.35 + n * .16); });
  st.forEach((l, i) => { b.fromTo(l.children, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .45, stagger: .08, ease: 'power3.out' }, i * 1.35 + .35).to(l.children, { opacity: 0, y: -50, duration: .3, stagger: .03, ease: 'power2.in' }, i * 1.35 + 1.15); });
  [1, 2, 3].forEach(i => b.to(cam, { i, duration: i === 3 ? .8 : .5, ease: 'power2.inOut' }, i * 1.35 - .15));
  b.eventCallback('onUpdate', camera); b.to('.inkp', { opacity: 1, duration: .4, stagger: .05 }, 4.35).to('.story .pin', { backgroundColor: '#ffe227', duration: .5 }, 4.35).fromTo('.sb', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .3, stagger: .03 }, 4.6).to({}, { duration: .35 });
  }, () => {
  const sc = { v: 1 }; gsap.to(sc, { v: 4.6, duration: 1.3, ease: 'power3.out', onUpdate: () => { $('#score').textContent = sc.v.toFixed(1); }, scrollTrigger: { trigger: '#score', start: 'top 82%', once: true } });
  gsap.from('#cups div>svg', { y: -160, rotation: () => gsap.utils.random(-40, 40), opacity: 0, duration: .75, stagger: .035, ease: 'bounce.out', scrollTrigger: { trigger: '#cups', start: 'top 86%', once: true }, clearProps: 'opacity' });
  }, () => {
  gsap.fromTo('#front img', { yPercent: () => small() ? 0 : -6 }, { yPercent: () => small() ? 0 : 6, ease: 'none', scrollTrigger: scrub('#front', 'top bottom', 'bottom top') });
  gsap.timeline({ scrollTrigger: { trigger: '#front', start: 'top 45%', once: true } }).fromTo('#front', { '--off': .9 }, { '--off': .35, duration: .06 }).to('#front', { '--off': .85, duration: .08 }).to('#front', { '--off': .2, duration: .05 }, '+=.12').to('#front', { '--off': .7, duration: .06 }).to('#front', { '--off': 0, duration: .5 }, '+=.08');
  gsap.fromTo('.doorsign img', { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: scrub('.doorsign', 'top bottom', 'bottom top') });
  gsap.from('#front h2', { clipPath: 'inset(0 100% 0 0)', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#front h2', start: 'top 88%', once: true } });
  $$('.facts>div').forEach(d => gsap.from(d, { clipPath: 'inset(0 100% 0 0)', duration: .9, ease: 'expo.out', scrollTrigger: { trigger: d, start: 'top 92%', once: true } }));
  ScrollTrigger.create({ trigger: '#foot', start: 'top 70%', once: true, onEnter: () => gsap.to({ v: 0 }, { v: 1, duration: 1.6, ease: 'power1.inOut', onUpdate() { lit = this.targets()[0].v; } }) });
  });
  let pt = 0; gsap.ticker.add(t => { const dt = Math.min(.04, t - pt); pt = t; vel *= .92; smx += (mx - smx) * .07; smy += (my - smy) * .07; loopCup(t); loopSign(dt); lights(t); });
} else { $('#sheet').remove(); $('#comein').style.visibility = 'visible'; $('#shade').style.opacity = 1; $('#hello').style.display = 'none'; $$('.inkp').forEach(e => e.remove()); cam.i = 3; }

/* nav: hides going down, returns going up, and takes its colour from the section behind it */
let ly = 0; const nav = $('#nav');
function navState() {
  const y = scrollY, inPin = [...document.querySelectorAll('.drinks')].some(e => { const r = e.getBoundingClientRect(); return r.top <= 0 && r.bottom > innerHeight; });
  nav.classList.toggle('up', y > ly + 1 && y > 300 && !inPin); if (y < ly - 1) nav.classList.remove('up'); ly = y;
  const s = [...document.querySelectorAll('[data-nav]')].find(e => { const r = e.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40; });
  const zoom = !calm && s?.id === 'hero'; nav.classList.toggle('dark', zoom ? hero.p > .5 : calm && s?.id === 'hero' ? true : s?.dataset.nav === 'dark'); nav.classList.toggle('top', zoom && hero.p < .5); nav.style.setProperty('--g', s?.dataset.ground || 'transparent');
}
addEventListener('scroll', navState, { passive: true });

let rw = 0, place = null; function layout() { sizeHero(); size(); drawRuler(); rope(); if (calm) { if (cur >= 0) { drawBg(0); drawCup(); placeBits(0); } } else camera(); ScrollTrigger.refresh(); navState(); }
const parts = $$('main>section, footer'), coarse = matchMedia('(pointer:coarse)').matches;
addEventListener('scroll', () => { if (innerWidth !== rw) return; const y = scrollY, e = parts.find(p => p.offsetTop + p.offsetHeight > y + 1) || parts[0]; place = [e, (y - e.offsetTop) / Math.max(1, e.offsetHeight - innerHeight)]; }, { passive: true });
addEventListener('resize', () => {
  if (innerWidth === rw && coarse) return;   // only the address bar moved
  const turned = innerWidth !== rw && coarse && place; rw = innerWidth; layout();
  if (turned) { const y = place[0].offsetTop + place[1] * Math.max(1, place[0].offsetHeight - innerHeight); lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }
});
const others = Promise.all(['40px "KDN Stencil"', '40px Anton', '40px "Mr Dafoe"'].map(f => document.fonts.load(f))).catch(() => {});   // the opening needs only Jost and the photo
Promise.all([document.fonts.load('500 20px Jost'), room.decode()].map(p => p.catch(() => {}))).then(() => {
  rw = innerWidth; sizeHero(); navState(); if (!calm) { gsap.to(hero, { cut: 1, duration: 1.5, ease: 'none', delay: .15, onUpdate: drawSheet }); }
  (async () => { await others; for (const f of later) { f(); await new Promise(r => setTimeout(r)); } ScrollTrigger.refresh(); navState(); if (location.hash) $(location.hash)?.scrollIntoView(); })();
});
if (gl) glInit();
{ let once = 0; shown($('#drinks'), v => { if (v && !once++) loadCups(); }, '150% 0px'); }
