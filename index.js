/* =========================
   Customize here
   ========================= */
var tagKiniem = "./kiniem/";
const MEMORIES = [
  { img: tagKiniem + "predate.jpg", title: "Đi cafe trước ngày đi date nè", desc: "Bữa đó mình tìm được quán chân gà dới bánh cá siu ngon nè, khúc dìa anh còn bị bé tra khảo nữa :)))" },
  { img: tagKiniem + "date11.jpg", title: "Đi date nè", desc: "Mới vô ngồi trả đồ ngừi ta là cái rì 😠\n Nhưng hog sao cúi cùng anh vẫn tặng được cho bé cái túi nè ( xíu nữa là mất cái túi đó nhe:))) )" },
  { img: tagKiniem + "date2.jpg", title: "Tăng High nè", desc: "Mới quen được mấy phút đã đi hotel dới ngừi ta ùi chèn, ngại mún chít 🤤" },
  { img: tagKiniem + "after.jpg", title: "Sau khi em đi Intern về nè", desc: "Bữa đó tập trung train present cho mng, hog để ý bé chụp lúc nào nữaaaaaa, sogi bé \n Nhma chụp dì mà dthw dữ dzay chèn, cam đt ai đẹp ghiaaaa 😘" },
  { img: tagKiniem + "jolibee.jpg", title: "Bữa đi ăn đồ ăn em bé nè", desc: "Đồ ăn em bé ăn hẻm có nooooo, nhma đi ăn dới bé vẫn là siu phê nha 😗😗😗" },
  { img: tagKiniem + "sg.jpg", title: "Bữa đi cà hê trên SG nè", desc: "Ngồi ghép bàn các kỉu heeeee" },
  { img: tagKiniem + "nhaem.jpg", title: "Ăn cắp được tấm hình ở trong máy em nè", desc: "Mlem Mlem 🤤" },
  { img: tagKiniem + "tsua.jpg", title: "Mua tsua cho em nè", desc: "Hình nì là lần đầu tiên anh mua tsua đem wa cho bé đóoooooooo :))" },
  { img: tagKiniem + "videocall.jpg", title: "Videocall nè", desc: "Anh nhìn thấy tếu nên để vô 😘"},
  { img: tagKiniem + "saytoc.jpg", title: "Sấy tóc cho em iu nè", desc: "Đuộc buổi trưa sấy tóc cho, sướng nha:))"},
  { img: tagKiniem + "bundau.jpg", title: "Bún đậu mắm tôm nè", desc: "Ăn bún đậu sau khi chạy kpi nè:))"},
  { img: tagKiniem + "bangtay.jpg", title: "Em ghẹ damdang", desc: "Được em ghẹ mang bao cho ngón tay nàaaaaa, wa sướng"},
];

const DEFAULT_INFO = {
  fullName: "Lâm Nhã Trúc 😍🤤",
  nickname: "“Cô Ran”",
  birthday: "2025-12-25",
  understandingDate: "2025-08-18",
  relationshipDate: "2025-09-25",
  zodiac: "Ma Kết ♑",

  interests: [
    "Trà sữa (ún ít hoi 😡)",
    "Jolibee (ăn hem có no 🥺)",
    "Làm đẹp (./img/lamdep.webp)",
    "Quậy - Hay dỗi (./img/doi.gif)",
    "Shopping 🛍️",
    "Kuromiiiiiiii (./img/kuromii.gif)",
    "MÓC.................len 🧶",
    "Đánh anhhh (đau nhaaa) (./img/danh.gif)",
    "Iu anhhhhh 😍",
  ],
  advantages: [
    "Nấu ăn ngonnnnn (./img/nham.gif)",
    "Đáng yêuuuuuu (./img/dangyeu.gif)",
    "Tử tế",
    "Chăm chỉ",
    "Học dỏiiiii",
  ],
  disadvantages: [
    "Thức khuya, dậy muộn (ngủ sớm đeeeeeeeeeeee) (./img/ngu.gif)",
    "Mít ướt ( nhma vẫn cute nha:)) ) (./img/mituot.gif)",
    "Hog đi ún cf ăn cơm sườn dới anhhhhhh 🥺",
  ],

  letter: "Hé lu bé iu dễ thưng siu xinh đẹp của anh,\n\n" + 
          "Embe tròn 21 tuổi roài haaa, chúc em tủi mới ngày càng xinh đẹp (giờ vẫn xinh đẹp nên khoải ý kiến ((:), học dỏiiiiii, khỏe mạnh và quậy ít lại nhaaa:))" +
          "\n\n"+
          "😍 Sinh nhật em cũng trùng với ngày tụi mình quen nhau tròn 3 tháng ùi nèeeeee, anh có up một số kỉ niệm của 2 đứa mình trên đây, em mò kĩ nhaaa. Anh iu em nhìu lắm nên là suy nghĩ linh tinh ít lại iii nhaaa, có gì lạ thì nói \n\n" +
          "Anh hy vọng 2 đứa mình sẽ mãi iu thương nhau ở hiện tại và trong tương laiiiii nhaaaaa\n\n" +
          "Anh yêu em, bé iu của anh 💗"
};

const $ = (sel) => document.querySelector(sel);

function formatDateVN(iso) {
  if (!iso) return "--/--/----";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/* ✅ Parse: "Text (./img/xxx.gif)" -> { text, gif } */
function parseGifItem(raw) {
  const s = String(raw || "").trim();
  const m = s.match(/\(([^)]+\.(?:gif|png|jpe?g|webp))\)/i);
  const gif = m ? m[1].trim() : null;

  let text = s;
  if (m) {
    text = s.replace(m[0], "").trim();
    text = text.replace(/\s{2,}/g, " ");
  }
  return { text, gif };
}

/* ✅ Create inline content with optional gif */
function buildTextWithGif(raw, opts = { gifSize: 22 }) {
  const { text, gif } = parseGifItem(raw);

  const wrap = document.createElement("span");
  wrap.className = "item-wrap";

  const t = document.createElement("span");
  t.textContent = text || "—";
  wrap.appendChild(t);

  if (gif) {
    const img = document.createElement("img");
    img.className = "inline-gif";
    img.src = gif;
    img.alt = "gif";
    img.loading = "lazy";
    img.decoding = "async";
    if (opts.gifSize) {
      img.style.width = `${opts.gifSize}px`;
      img.style.height = `${opts.gifSize}px`;
    }
    wrap.appendChild(img);
  }

  return wrap;
}

const info = DEFAULT_INFO;

/* =========================
   Moah float (random start -> fly up)
   ========================= */
const MOAH_ANIM_MS = 5000; // khớp CSS .moah-float animation: 5s

function spawnMoahFloat() {
  const el = document.createElement("div");
  el.className = "moah-float";

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const x = Math.random() * (vw * 0.86) + vw * 0.07;  // 7% -> 93%
  const y = Math.random() * (vh * 0.70) + vh * 0.20;  // 20% -> 90%

  el.style.left = `${x}px`;
  el.style.top = `${y}px`;

  const drift = (Math.random() * 220) - 110;
  el.style.setProperty("--driftX", `${drift}px`);

  el.innerHTML = `
    <span class="moah-text">Anh yêu em</span>
    <img class="moah-gif" src="./img/moah.gif" alt="moah" />
  `;

  document.body.appendChild(el);
  setTimeout(() => el.remove(), MOAH_ANIM_MS + 300);
}

/* =========================
   Render
   ========================= */
function renderAll() {
  $("#fullName").textContent = info.fullName || "—";
  $("#nickname").textContent = info.nickname || "—";
  $("#zodiac").textContent = `${info.zodiac || "—"}`;

  $("#birthdayText").textContent = formatDateVN(info.birthday);
  $("#understandingText").textContent = formatDateVN(info.understandingDate);
  $("#relationshipText").textContent = formatDateVN(info.relationshipDate);

  // ✅ bỏ chữ trên avatar
  $("#avatar").textContent = "";

  // interests
  const interestsEl = $("#interests");
  interestsEl.innerHTML = "";
  (info.interests || []).forEach((it) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.appendChild(buildTextWithGif(it, { gifSize: 18 }));
    interestsEl.appendChild(chip);
  });

  // advantages
  const advEl = $("#advantages");
  advEl.innerHTML = "";
  (info.advantages || []).forEach((h) => {
    const li = document.createElement("li");
    const bullet = document.createElement("span");
    bullet.className = "bullet";
    li.appendChild(bullet);
    li.appendChild(buildTextWithGif(h, { gifSize: 22 }));
    advEl.appendChild(li);
  });

  // disadvantages
  const disEl = $("#disadvantages");
  disEl.innerHTML = "";
  (info.disadvantages || []).forEach((h) => {
    const li = document.createElement("li");
    const bullet = document.createElement("span");
    bullet.className = "bullet";
    li.appendChild(bullet);
    li.appendChild(buildTextWithGif(h, { gifSize: 22 }));
    disEl.appendChild(li);
  });

  // letter init (JS sẽ typewriter khi mở)
  $("#letterContent").textContent = "";
}

/* =========================
   Letter: typewriter + gate
   ========================= */
const LETTER_TYPE_MS = 10000;   // ✅ thời gian gõ chữ (5s)
let letterTypingRaf = null;

function cancelLetterTyping() {
  if (letterTypingRaf) cancelAnimationFrame(letterTypingRaf);
  letterTypingRaf = null;
}

function typewriter(el, text, durationMs, onDone) {
  cancelLetterTyping();

  const chars = Array.from(String(text || ""));
  const total = chars.length;

  el.textContent = "";
  el.classList.add("typing");

  if (total === 0) {
    el.classList.remove("typing");
    onDone?.();
    return;
  }

  const start = performance.now();
  let lastIndex = 0;

  function frame(now) {
    const t = Math.min(1, (now - start) / durationMs);
    const idx = Math.floor(t * total);

    if (idx !== lastIndex) {
      el.textContent = chars.slice(0, idx).join("");
      lastIndex = idx;
    }

    if (t < 1) {
      letterTypingRaf = requestAnimationFrame(frame);
    } else {
      el.textContent = chars.join("");
      el.classList.remove("typing");
      letterTypingRaf = null;
      onDone?.();
    }
  }

  letterTypingRaf = requestAnimationFrame(frame);
}

/* =========================
   Memories modal (arc + swipe)
   ========================= */
function initMemories() {
  const modal = $("#memoryModal");
  const arc = $("#memoryArc");
  const preview = $("#memoryPreview");
  const titleEl = $("#memoryTitle");
  const descEl = $("#memoryDesc");
  const btnClose = $("#btnCloseMemory");

  let selectedIndex = 0;
  let activeIndex = 0;

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  function renderDetail(idx) {
    const item = MEMORIES[idx];
    if (!item) return;
    preview.style.backgroundImage = `url("${item.img}")`;
    titleEl.textContent = item.title || "—";
    descEl.textContent = item.desc || "—";
  }

  function layoutArc() {
    const r = 220;
    const step = 0.38;
    const lift = 58;
    const baseY = 18;

    [...arc.querySelectorAll(".memory-item")].forEach((node, i) => {
      const d = i - activeIndex;
      const theta = d * step;

      const x = Math.sin(theta) * r;
      const y = (1 - Math.cos(theta)) * lift + baseY;

      const scale = (i === activeIndex) ? 1.08 : 0.92;
      const rot = d * -6;

      const opacity = Math.max(0.20, 1 - Math.abs(d) * 0.18);
      const blur = Math.min(1.8, Math.abs(d) * 0.55);

      node.style.opacity = opacity.toFixed(2);
      node.style.filter = `blur(${blur}px)`;
      node.style.transform =
        `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`;

      node.style.zIndex = String(1000 - Math.abs(d));
      node.setAttribute("aria-current", i === selectedIndex ? "true" : "false");
    });
  }

  function goTo(idx) {
    const next = clamp(idx, 0, MEMORIES.length - 1);
    selectedIndex = next;
    activeIndex = next;
    renderDetail(next);
    layoutArc();
  }

  function buildArc() {
    arc.innerHTML = "";
    const canHover = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

    MEMORIES.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "memory-item";
      btn.setAttribute("aria-label", m.title || `Kỉ niệm ${idx + 1}`);

      const thumb = document.createElement("div");
      thumb.className = "memory-thumb";
      thumb.style.backgroundImage = `url("${m.img}")`;

      const label = document.createElement("div");
      label.className = "memory-label";
      label.textContent = m.title || `Kỉ niệm ${idx + 1}`;

      btn.appendChild(thumb);
      btn.appendChild(label);

      // ✅ PC: hover tới đâu xem detail tới đó
      if (canHover) {
        btn.addEventListener("mouseenter", () => {
          activeIndex = idx;
          renderDetail(idx);
          layoutArc();
        });
      }

      // ✅ click luôn phải chạy trên PC
      btn.addEventListener("click", () => goTo(idx));

      arc.appendChild(btn);
    });

    // ✅ khi rời khỏi arc, quay lại selectedIndex
    arc.addEventListener("mouseleave", () => {
      activeIndex = selectedIndex;
      renderDetail(selectedIndex);
      layoutArc();
    });

    renderDetail(selectedIndex);
    layoutArc();
  }

  /* ✅ Swipe/drag: CHỈ DÀNH CHO TOUCH (để không phá click trên laptop) */
  let pid = null;
  let startX = 0, startY = 0;
  let dragX = 0;
  let dragging = false;
  const STEP_PX = 58;

  function onPointerDown(e) {
    // ✅ bỏ qua chuột -> click hoạt động bình thường
    if (e.pointerType === "mouse") return;

    pid = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    dragX = 0;
    dragging = false;

    // (touch) capture ok
    try { arc.setPointerCapture(pid); } catch {}
  }

  function onPointerMove(e) {
    if (pid !== e.pointerId) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!dragging) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) dragging = true;
      else return;
    }

    // ✅ cần non-passive để preventDefault có tác dụng
    e.preventDefault();

    const delta = dx - dragX;
    if (Math.abs(delta) >= STEP_PX) {
      const steps = Math.trunc(delta / STEP_PX);
      dragX += steps * STEP_PX;

      const nextIdx = activeIndex - steps;
      goTo(nextIdx);
    }
  }

  function onPointerUp(e) {
    if (pid !== e.pointerId) return;
    pid = null;
    dragging = false;
  }

  arc.addEventListener("pointerdown", onPointerDown);
  arc.addEventListener("pointermove", onPointerMove, { passive: false });
  arc.addEventListener("pointerup", onPointerUp);
  arc.addEventListener("pointercancel", onPointerUp);

  /* ✅ Trackpad: wheel ngang để chuyển ảnh (deltaX) */
  arc.addEventListener("wheel", (e) => {
    const ax = Math.abs(e.deltaX);
    const ay = Math.abs(e.deltaY);
    if (ax > ay && ax > 2) {
      e.preventDefault();
      const dir = e.deltaX > 0 ? 1 : -1;
      goTo(selectedIndex + dir);
    }
  }, { passive: false });

  function open() {
    buildArc();
    modal.showModal();
    requestAnimationFrame(layoutArc);
  }

  function close() { modal.close(); }

  btnClose.addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });

  return { open };
}


/* =========================
   Setup
   ========================= */
function setup() {
  // reveal
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));

  // 😘 click -> moah
  $("#btnKiss").addEventListener("click", () => {
    spawnMoahFloat();
    setTimeout(spawnMoahFloat, 120);
    setTimeout(spawnMoahFloat, 240);
  });

  // ✅ Letter open + pop-up animation + typewriter + scroll gate
  const letterModal = $("#letterModal");
  const letterScroll = $("#letterScroll");
  const btnCloseLetter = $("#btnCloseLetter");
  const letterContentEl = $("#letterContent");

  let typingDone = false;

  function resetLetterGate() {
    typingDone = false;
    btnCloseLetter.disabled = true;
    if (letterScroll) letterScroll.scrollTop = 0;
  }

  function updateLetterGate() {
    if (!letterScroll) return;
    const atBottom =
      Math.ceil(letterScroll.scrollTop + letterScroll.clientHeight) >=
      (letterScroll.scrollHeight - 2);

    // ✅ chỉ cho đóng khi: gõ xong + kéo xuống cuối
    btnCloseLetter.disabled = !(typingDone && atBottom);
  }

  function openLetter() {
    // reset animation state
    letterModal.classList.remove("is-open");
    cancelLetterTyping();
    letterContentEl.classList.remove("typing");
    letterContentEl.textContent = "";

    letterModal.showModal();
    resetLetterGate();

    // pop-up bay lên trong 1s
    requestAnimationFrame(() => {
      letterModal.classList.add("is-open");
    });

    // typewriter 5s
    typewriter(letterContentEl, info.letter || "", LETTER_TYPE_MS, () => {
      typingDone = true;
      updateLetterGate();
    });

    // update gate khi scroll height thay đổi trong lúc gõ
    requestAnimationFrame(updateLetterGate);
  }

  $("#envelopeBtn").addEventListener("click", openLetter);

  // chặn ESC (chỉ đóng bằng nút)
  letterModal.addEventListener("cancel", (e) => e.preventDefault());

  if (letterScroll) {
    letterScroll.addEventListener("scroll", updateLetterGate, { passive: true });
  }

  btnCloseLetter.addEventListener("click", () => {
    if (btnCloseLetter.disabled) return;
    letterModal.close();
  });

  letterModal.addEventListener("close", () => {
    letterModal.classList.remove("is-open");
    cancelLetterTyping();
  });

  // Memories
  const memories = initMemories();
  $("#avatar").addEventListener("click", () => memories.open());
}

renderAll();
setup();
