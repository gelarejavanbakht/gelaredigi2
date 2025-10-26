const API = "http://localhost:3000/menu";

const $ = (q, ctx = document) => ctx.querySelector(q);
const $$ = (q, ctx = document) => Array.from(ctx.querySelectorAll(q));

function chunkToN(arr = [], n = 4) {
  const out = Array.from({ length: n }, () => []);
  arr.forEach((item, i) => out[i % n].push(item));
  return out;
}
function lockBody(lock) {
  document.documentElement.style.overflow = lock ? "hidden" : "";
  document.body.style.overflow = lock ? "hidden" : "";
}

/************************** menu ds*********************/
async function buildDesktopMenu(data) {
  const container = document.querySelector(".api");
  if (!container) return;

  const html = data
    .map((item) => {
      if (item.dropdown && item.dropdown.length > 0) {
        return `
        <div class="menu-item">
          <a href="${item.link || "#"}" class="menu-link">
            <img src="${item.img}" class="menu-icon" alt="${item.name}" />
            <span class="font-[iran] text-[12px] font-bold">${item.name}</span>
          </a>
          <div class="dropdown">
            <!-- نکته‌ی کلیدی: direction:ltr روی خود گرید -->
            <div class="mega" style="direction:ltr;">
              <!-- محتوای چپ -->
              <div class="mega-content" style="direction:rtl;">
                ${item.dropdown
                  .map(
                    (sub, idx) => `
                    <div class="mega-panel ${
                      idx === 0 ? "active" : ""
                    }" data-index="${idx}">
                      <div class="columns">
                        ${(() => {
                          const list = Array.isArray(sub.dropdown2)
                            ? sub.dropdown2
                            : [];
                          if (!list.length)
                            return `<div class="col"><span class="muted">موردی نیست</span></div>`;
                          const chunks = chunkToN(list, 4);
                          return chunks
                            .map(
                              (chunk, cIdx) => `
                            <div class="col">
                              <div class="col-title text-[16px] font-bold">${
                                cIdx === 0 ? "انتخاب موبایل" : " براساس برند"
                              }</div>
                              ${chunk
                                .map(
                                  (d2) => `
                                <a href="${
                                  d2.link || "#"
                                }" class="dropdown-item text-[12px]">${
                                    d2.name || ""
                                  }</a>
                              `
                                )
                                .join("")}
                            </div>
                          `
                            )
                            .join("");
                        })()}
                      </div>
                    </div>
                  `
                  )
                  .join("")}
              </div>

              <!-- سایدبار راست -->
              <div class="mega-sidebar" style="direction:rtl;">
                ${item.dropdown
                  .map(
                    (sub, idx) => `
                  <div class="cat-item ${
                    idx === 0 ? "active" : ""
                  }" data-index="${idx}">
                    ${
                      sub.img
                        ? `<img src="${sub.img}" alt="${sub.name}" />`
                        : ""
                    }
                    <span class="text-[12px]">${sub.name || ""}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `;
      }

      return `
      <div class="menu-item">
        <a href="${item.link || "#"}" class="menu-link ">
          <img src="${item.img}" class="menu-icon" alt="${item.name}" />
          <span class="font-[iran] text-[12px] pl-[12px]">${item.name}</span>
        </a>
      </div>
    `;
    })
    .join("");

  container.innerHTML = html;

  document.querySelectorAll(".menu-item").forEach((menuItem) => {
    const sidebarCats = menuItem.querySelectorAll(".cat-item");
    const panels = menuItem.querySelectorAll(".mega-panel");
    if (!sidebarCats.length) return;

    sidebarCats.forEach((cat) => {
      cat.addEventListener("mouseenter", () => {
        const index = cat.dataset.index;
        sidebarCats.forEach((c) => c.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));
        cat.classList.add("active");
        const panel = menuItem.querySelector(
          `.mega-panel[data-index="${index}"]`
        );
        if (panel) panel.classList.add("active");
      });
    });
  });
}

/**************************mb menu**********************/
function ensureMobileSheetDOM() {
  if ($("#catSheet")) return;
  const tpl = document.createElement("div");
  tpl.id = "catSheet";
  tpl.className = "sheet";
  tpl.innerHTML = `
    <div class="sheet-backdrop " data-close></div>
    <div class="sheet-panel" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">
      <div class="sheet-header">
        
        <div class="sheet-title"><span id="sheetTitle">همه محصولات</span></div>
        
      </div>
      <!-- نکته‌ی کلیدی: direction:ltr روی گرید موبایل -->
      <div class="sheet-body" style="direction:ltr;">
        <div id="sheetContent" class="sheet-content " style="direction:rtl;"></div>
        <div id="sheetSidebar " class="sheet-sidebar " style="direction:rtl;"></div>
      </div>
    </div>
  `;
  document.body.appendChild(tpl);
}
function openSheet() {
  $("#catSheet")?.classList.add("open");
  lockBody(true);
}
function closeSheet() {
  $("#catSheet")?.classList.remove("open");
  lockBody(false);
}

function buildMobileSidebar(categories, activeIdx) {
  const sidebarEl = $("#sheetSidebar");
  if (!sidebarEl) return;
  sidebarEl.innerHTML = categories
    .map(
      (c, i) => `
    <div class="catm-item  ${
      i === activeIdx ? "active" : ""
    }" data-index="${i}">
      ${c.img ? `<img class="m-auto" src="${c.img}" alt="">` : ""}
      <p class="text-center font-[iran] text-[10px] mt-[9px]">${
        c.name || ""
      }</p>
    </div>
  `
    )
    .join("");
}
function chunkToSections(list, size = 8) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}
function renderMobileContent(categories, idx) {
  const titleEl = $("#sheetTitle");
  const contentEl = $("#sheetContent");
  const cat = categories[idx];
  if (titleEl) titleEl.textContent = ` محصولات ${cat?.name || ""}`;
  const list = Array.isArray(cat?.dropdown2) ? cat.dropdown2 : [];
  if (!contentEl) return;
  if (!list.length) {
    contentEl.innerHTML = `<div class="sc-section font-[iran]"><div class="sc-title">موردی برای نمایش نیست</div></div>`;
    return;
  }
  const sections = chunkToSections(list, 8);
  contentEl.innerHTML = sections
    .map(
      (sec, sidx) => `
    <div class="sc-section">
      <div class="sc-title text-[14px] font-[iran]">${
        sidx === 0 ? "موبایل" : "براساس برند "
      }</div>
      ${sec
        .map(
          (it) =>
            `<a class="sc-link text-[12px] font-[iran]" href="${
              it.link || "#"
            }">${it.name || ""}</a>`
        )
        .join("")}
    </div>
  `
    )
    .join("");
}
function wireMobileSheet(categories) {
  const sheet = $("#catSheet");
  const sheetBackdrop = $(".sheet-backdrop", sheet);
  const sheetPanel = $(".sheet-panel", sheet);
  const sidebarEl = $("#sheetSidebar");

  const openBtn = $("#tab-categories");
  if (openBtn) openBtn.addEventListener("click", openSheet);

  sheetBackdrop && sheetBackdrop.addEventListener("click", closeSheet);
  sheet &&
    sheet.addEventListener("click", (e) => {
      if (e.target.matches("[data-close]")) closeSheet();
    });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheet?.classList.contains("open")) closeSheet();
  });

  if (sidebarEl) {
    sidebarEl.addEventListener("click", (e) => {
      const el = e.target.closest(".catm-item");
      if (!el) return;
      const idx = +el.dataset.index;
      $$(".catm-item", sidebarEl).forEach((c) => c.classList.remove("active"));
      el.classList.add("active");
      renderMobileContent(categories, idx);
    });
  }

  // درگ برای بستن
  let startY = null,
    currentY = null;
  sheetPanel &&
    sheetPanel.addEventListener(
      "touchstart",
      (e) => {
        startY = e.touches[0].clientY;
        currentY = startY;
      },
      { passive: true }
    );
  sheetPanel &&
    sheetPanel.addEventListener(
      "touchmove",
      (e) => {
        if (startY === null) return;
        currentY = e.touches[0].clientY;
        const dy = currentY - startY;
        if (dy > 0) {
          sheetPanel.style.transform = `translateY(${Math.min(
            dy,
            window.innerHeight
          )}px)`;
        }
      },
      { passive: true }
    );
  sheetPanel &&
    sheetPanel.addEventListener("touchend", () => {
      if (startY === null) return;
      const dy = currentY - startY;
      sheetPanel.style.transform = "";
      startY = currentY = null;
      if (dy > 120) closeSheet();
    });
}
async function buildMobileSheet(data) {
  const root = data.find(
    (it) => Array.isArray(it.dropdown) && it.dropdown.length
  );
  if (!root) return;
  ensureMobileSheetDOM();
  const categories = root.dropdown;
  buildMobileSidebar(categories, 0);
  renderMobileContent(categories, 0);
  wireMobileSheet(categories);
}

const menu = async () => {
  try {
    const r = await fetch(API);
    const data = await r.json();
    await buildDesktopMenu(data);
    await buildMobileSheet(data);
  } catch (error) {
    console.log("❌ خطا در بارگذاری منو:", error.message);
  }
};

export default menu;
