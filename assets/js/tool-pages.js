(function () {
  const data = CASE_DATA;
  const toolKey = document.body.dataset.toolPage;
  const app = document.getElementById("toolApp");
  const title = document.getElementById("toolTitle");
  const intro = document.getElementById("toolIntro");
  const badge = document.getElementById("toolBadge");
  const storageKey = "df-opened-tool-pages";
  const notebookKey = "df-evidence-notebook";

  const meta = {
    "case-manager": ["📂", "Case Manager", "مراجعة بيانات القضية والأطراف والأجهزة المضبوطة قبل بدء التحليل."],
    "evidence-viewer": ["🗄️", "Evidence Viewer", "انقر على كل دليل لعرض تفاصيله وقيم الهاش المرتبطة به."],
    "hash-calculator": ["🔐", "Hash Calculator", "اختر دليلاً ثم شغّل حساب الهاش للتحقق من سلامة نسخة الفحص."],
    "timeline": ["🕐", "Timeline", "رتب الأحداث وافحص علاقتها الزمنية بالأدلة الرقمية."],
    "disk-explorer": ["💾", "Disk Image Explorer", "تصفح المجلدات، افتح الملفات، واستخرج الملاحظات ذات الصلة."],
    "metadata-analyzer": ["🔍", "Metadata Analyzer", "اختر ملفاً أو اسحبه إلى منطقة التحليل لاستخراج البيانات الوصفية."],
    "recovered-files": ["🗂️", "Recovered Files Tool", "شغّل فحص الاسترجاع وانتظر ظهور الملفات المحذوفة تدريجياً."],
    "email-analyzer": ["📧", "Email Analyzer", "تصفح صندوق البريد، افتح الرسائل، وافحص المرفقات والتواريخ."],
    "browser-history": ["🌐", "Browser History Viewer", "ابحث وفلتر سجل التصفح لاكتشاف النشاط المهم زمنياً."],
    "usb-log": ["🔌", "USB Log Viewer", "ابدأ فحص جهاز USB ثم راقب النتائج وهي تظهر كسجل تحقيق."],
    "network-analyzer": ["🔗", "Network Analyzer", "اكتب أمر netstat وشغّله لعرض الاتصالات النشطة."],
    "mobile-evidence": ["📱", "Mobile Evidence Viewer", "راجع شاشة الهاتف والمحادثات المرتبطة بالقضية."],
    "evidence-notebook": ["🧾", "Evidence Notebook", "راجع قراراتك: ما الذي اعتمدته كدليل، وما الذي صنفته كتشتت، ولماذا؟"]
  };

  function markOpened() {
    let opened;
    try {
      opened = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
    } catch {
      opened = new Set();
    }
    opened.add(toolKey);
    localStorage.setItem(storageKey, JSON.stringify(Array.from(opened)));
  }

  function init() {
    const info = meta[toolKey] || ["🔎", "أداة تحليل", "محاكاة تفاعلية"];
    badge.textContent = `${info[0]} ${data.caseInfo.caseNumber}`;
    title.textContent = info[1];
    intro.textContent = info[2];
    intro.insertAdjacentHTML("afterend", studentPrivacyNotice());
    document.title = `${info[1]} — ${data.caseInfo.caseNumber}`;
    markOpened();

    const renderers = {
      "case-manager": renderCaseManager,
      "evidence-viewer": renderEvidenceViewer,
      "hash-calculator": renderHashCalculator,
      "timeline": renderTimeline,
      "disk-explorer": renderDiskExplorer,
      "metadata-analyzer": renderMetadataAnalyzer,
      "recovered-files": renderRecoveredFiles,
      "email-analyzer": renderEmailAnalyzer,
      "browser-history": renderBrowserHistory,
      "usb-log": renderUsbLog,
      "network-analyzer": renderNetworkAnalyzer,
      "mobile-evidence": renderMobileEvidence,
      "evidence-notebook": renderEvidenceNotebook
    };

    if (renderers[toolKey]) renderers[toolKey]();
  }

  function card(content) {
    return `<section class="tool-work-card">${content}</section>`;
  }

  function studentPrivacyNotice() {
    return `
      <div class="alert-box warning" style="margin-bottom:1.5rem">
        <strong>تنبيه مهم للطلبة:</strong> هذه الأداة جزء من محاكاة تعليمية فقط. لا يستقبل الموقع ولا يرسل ولا يحفظ أي بيانات أو إجابات على خادم خارجي. ما تسجله أو تصنفه هنا يبقى للاستخدام الشخصي فقط لمساعدتك على إعداد التقرير النهائي باستخدام Microsoft Word، ثم تحويله إلى PDF وإرساله إلى المشرف عبر البوابة الأكاديمية.
      </div>
    `;
  }

  function infoBlock(label, value) {
    return `<div class="info-block"><div class="info-block-label">${label}</div><div class="info-block-value">${value || "-"}</div></div>`;
  }

  function copyButton(text) {
    return `<button class="btn-copy" type="button" data-copy="${escapeAttr(text)}">📋 نسخ ملاحظة</button>`;
  }

  function evidenceActions(id, source, title, summary) {
    return `
      <div class="evidence-decision" data-evidence-box="${escapeAttr(id)}">
        <label>سبب قرارك</label>
        <textarea data-reason rows="2" placeholder="اكتب لماذا ستعتمد هذا العنصر أو تستبعده..."></textarea>
        <div class="decision-buttons">
          <button class="btn-copy" type="button" data-notebook-action="keep" data-evidence-id="${escapeAttr(id)}" data-source="${escapeAttr(source)}" data-title="${escapeAttr(title)}" data-summary="${escapeAttr(summary)}">اعتماد كدليل</button>
          <button class="btn-copy reject" type="button" data-notebook-action="discard" data-evidence-id="${escapeAttr(id)}" data-source="${escapeAttr(source)}" data-title="${escapeAttr(title)}" data-summary="${escapeAttr(summary)}">تصنيف كتشتيت</button>
        </div>
      </div>
    `;
  }

  function bindCopyButtons() {
    app.querySelectorAll("[data-copy]").forEach((button) => {
      button.addEventListener("click", () => copyText(button.dataset.copy, button));
    });
    app.querySelectorAll("[data-notebook-action]").forEach((button) => {
      button.addEventListener("click", () => saveNotebookDecision(button));
    });
  }

  function getNotebook() {
    try {
      return JSON.parse(localStorage.getItem(notebookKey) || "[]");
    } catch {
      return [];
    }
  }

  function saveNotebook(items) {
    localStorage.setItem(notebookKey, JSON.stringify(items));
  }

  function saveNotebookDecision(button) {
    const box = button.closest("[data-evidence-box]");
    const reason = box?.querySelector("[data-reason]")?.value.trim() || "";
    const item = {
      id: button.dataset.evidenceId,
      source: button.dataset.source,
      title: button.dataset.title,
      summary: button.dataset.summary,
      decision: button.dataset.notebookAction,
      reason,
      savedAt: new Date().toLocaleString("ar")
    };
    const items = getNotebook().filter((entry) => entry.id !== item.id);
    items.push(item);
    saveNotebook(items);
    button.textContent = item.decision === "keep" ? "✓ تم اعتماد الدليل" : "✓ تم تصنيفه كتشتيت";
    button.classList.add("copied");
  }

  function copyText(text, button) {
    const done = () => {
      const original = button.textContent;
      button.textContent = "✓ تم النسخ";
      button.classList.add("copied");
      setTimeout(() => {
        button.textContent = original;
        button.classList.remove("copied");
      }, 1600);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    done();
  }

  function escapeAttr(value) {
    return String(value).replaceAll("&", "&amp;").replaceAll("\"", "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }

  function flattenFiles() {
    return data.diskImage.folders.flatMap((folder) => folder.files.map((file) => ({ ...file, folder: folder.name })));
  }

  function renderCaseManager() {
    const c = data.caseInfo;
    app.innerHTML = card(`
      <div class="tool-actions">
        <button class="btn-primary btn-sm" id="showCaseSummary">عرض ملخص القضية</button>
        <button class="btn-sm btn-ghost" id="showParties">الأطراف</button>
        <button class="btn-sm btn-ghost" id="showDevices">الأجهزة المضبوطة</button>
      </div>
      <div id="caseOutput" class="analysis-output"></div>
    `);

    const output = document.getElementById("caseOutput");
    function summary() {
      output.innerHTML = `
        <div class="info-grid">
          ${infoBlock("رقم القضية", c.caseNumber)}
          ${infoBlock("نوع القضية", c.caseType)}
          ${infoBlock("تاريخ الشكوى", c.filingDate)}
          ${infoBlock("بدء العمل في التقرير", c.reportStartDate)}
          ${infoBlock("تاريخ التسليم", c.reportDueDate)}
        </div>
        <p class="tool-paragraph">تقدمت ${c.complainant} بشكوى ضد موظف سابق يدعى ${c.suspect.name}. تدعي الشركة نسخ ملفات عملاء وتقارير مالية قبل الاستقالة، ثم حذف بعض الملفات من الجهاز. مهمة الطالب هي تحليل الأدلة وربطها زمنياً دون إصدار حكم نهائي.</p>
        <div class="alert-box info" style="margin-top:1rem;margin-bottom:1rem">
          📌 <strong>ملاحظة إجرائية حول التكليف الزمني:</strong> وقعت أحداث الشكوى وضبط الأحراز في الفترة (أواخر نيسان وأيار 2026). وقد أُحيلت أحراز القضية وملفاتها الفنية إليك كخبير أدلة رقمية مستقل بموجب تكليف رسمي بتاريخ <strong>${c.reportStartDate}</strong> لإجراء الفحص الفني وإعداد التقرير النهائي للتسليم في موعد أقصاه <strong>${c.reportDueDate}</strong>.
        </div>
        ${copyButton(`القضية ${c.caseNumber}: ${c.caseType}. المشتكية: ${c.complainant}. المشتبه به: ${c.suspect.name}. تاريخ الاستقالة: ${c.suspect.resignDate}.`)}
        ${evidenceActions("case-summary", "Case Manager", "ملخص القضية", `شكوى ${c.complainant} ضد ${c.suspect.name} في قضية ${c.caseType}`)}
      `;
      bindCopyButtons();
    }
    function parties() {
      output.innerHTML = `
        <div class="info-grid">
          ${infoBlock("الجهة المشتكية", c.complainant)}
          ${infoBlock("المشتبه به", c.suspect.name)}
          ${infoBlock("الوظيفة السابقة", c.suspect.job)}
          ${infoBlock("تاريخ الاستقالة", c.suspect.resignDate)}
          ${infoBlock("الجهة المنافسة", c.competitor)}
        </div>
      `;
    }
    function devices() {
      output.innerHTML = `<div class="info-grid">${c.devices.map((d) => infoBlock(d.type, [d.os, d.serial, d.user, d.owner, d.notes].filter(Boolean).join(" | "))).join("")}</div>`;
    }
    document.getElementById("showCaseSummary").addEventListener("click", summary);
    document.getElementById("showParties").addEventListener("click", parties);
    document.getElementById("showDevices").addEventListener("click", devices);
    summary();
  }

  function renderEvidenceViewer() {
    app.innerHTML = card(`
      <div class="split-workspace">
        <div class="list-panel">
          ${data.evidence.map((e) => `
            <button class="row-button" data-evidence="${e.id}" type="button">
              <strong>${e.icon} ${e.id}</strong>
              <span>${e.type}</span>
            </button>
          `).join("")}
        </div>
        <div class="analysis-output" id="evidenceDetail">اختر دليلاً من القائمة لعرض تفاصيله.</div>
      </div>
    `);

    app.querySelectorAll("[data-evidence]").forEach((button) => {
      button.addEventListener("click", () => {
        const e = data.evidence.find((item) => item.id === button.dataset.evidence);
        document.getElementById("evidenceDetail").innerHTML = `
          <div class="info-grid">
            ${infoBlock("رقم الدليل", e.id)}
            ${infoBlock("النوع", e.type)}
            ${infoBlock("MD5 Original", e.hash.md5_original)}
            ${infoBlock("MD5 Image", e.hash.md5_image)}
            ${infoBlock("سلامة الدليل", e.integrity)}
          </div>
          <p class="tool-paragraph">${e.details}</p>
          ${copyButton(`${e.id} - ${e.type}: ${e.description}. MD5: ${e.hash.md5_original}. النتيجة: ${e.integrity}.`)}
          ${evidenceActions(`evidence-${e.id}`, "Evidence Viewer", `${e.id} - ${e.type}`, `${e.description}. حالة السلامة: ${e.integrity}`)}
        `;
        bindCopyButtons();
      });
    });
  }

  function renderHashCalculator() {
    app.innerHTML = card(`
      <label class="field-label" for="hashEvidence">اختر الدليل</label>
      <div class="command-row">
        <select id="hashEvidence" class="tool-input">
          ${data.evidence.map((e) => `<option value="${e.id}">${e.id} - ${e.type}</option>`).join("")}
        </select>
        <button class="btn-primary btn-sm" id="calculateHash">احسب الهاش</button>
      </div>
      <div class="analysis-output terminal-like" id="hashOutput">لم يتم تشغيل الحساب بعد.</div>
    `);
    document.getElementById("calculateHash").addEventListener("click", () => {
      const e = data.evidence.find((item) => item.id === document.getElementById("hashEvidence").value);
      const output = document.getElementById("hashOutput");
      output.innerHTML = "Calculating MD5...";
      setTimeout(() => {
        output.innerHTML = `
          <div>Evidence: ${e.id} - ${e.type}</div>
          <div>MD5 Original: ${e.hash.md5_original}</div>
          <div>MD5 Image:    ${e.hash.md5_image}</div>
          <div class="success-line">Result: ${e.hash.md5_original === e.hash.md5_image ? "MATCH / الدليل مطابق" : "MISMATCH"}</div>
          ${copyButton(`Hash ${e.id}: Original ${e.hash.md5_original}, Image ${e.hash.md5_image}, Result ${e.integrity}`)}
          ${evidenceActions(`hash-${e.id}`, "Hash Calculator", `Hash ${e.id}`, `Original ${e.hash.md5_original} / Image ${e.hash.md5_image} / ${e.integrity}`)}
        `;
        bindCopyButtons();
      }, 700);
    });
  }

  function renderTimeline() {
    app.innerHTML = card(`
      <div class="tool-actions">
        <button class="btn-sm btn-primary" data-timeline-filter="all">كل الأحداث</button>
        <button class="btn-sm btn-ghost" data-timeline-filter="suspicious">الأحداث المهمة</button>
        <button class="btn-sm btn-ghost" data-timeline-filter="normal">الأحداث العادية</button>
        <button class="btn-sm btn-ghost" data-timeline-filter="action">إجراءات رسمية</button>
      </div>
      <div class="timeline-view" id="timelineOutput"></div>
    `);
    const output = document.getElementById("timelineOutput");
    function draw(filter) {
      const items = data.timeline.filter((item) => filter === "all" || item.type === filter);
      output.innerHTML = items.map((item) => `
        <div class="timeline-item">
          <div class="timeline-dot dot-${item.type}"></div>
          <div class="timeline-content">
            <div class="timeline-date">${item.date}</div>
            <div class="timeline-event">${item.event}</div>
            ${evidenceActions(`timeline-${item.date}-${item.event}`, "Timeline", item.date, item.event)}
          </div>
        </div>
      `).join("");
      bindCopyButtons();
    }
    app.querySelectorAll("[data-timeline-filter]").forEach((button) => button.addEventListener("click", () => draw(button.dataset.timelineFilter)));
    draw("all");
  }

  function renderDiskExplorer() {
    app.innerHTML = card(`
      <div class="file-browser page-file-browser">
        <div class="folder-tree" id="folderTree"></div>
        <div class="file-list" id="fileList"></div>
      </div>
      <div id="fileContent" class="file-viewer">اختر مجلداً ثم افتح ملفاً لعرض محتواه.</div>
    `);
    const folderTree = document.getElementById("folderTree");
    const fileList = document.getElementById("fileList");
    const fileContent = document.getElementById("fileContent");

    function drawFolders(active = 0) {
      folderTree.innerHTML = data.diskImage.folders.map((folder, index) => `
        <button class="folder-item ${index === active ? "active" : ""}" data-folder="${index}" type="button">${folder.icon} ${folder.name}</button>
      `).join("");
      folderTree.querySelectorAll("[data-folder]").forEach((button) => button.addEventListener("click", () => drawFiles(Number(button.dataset.folder))));
    }
    function drawFiles(index) {
      drawFolders(index);
      const folder = data.diskImage.folders[index];
      fileList.innerHTML = folder.files.map((file, fileIndex) => `
        <button class="file-item" data-file="${fileIndex}" type="button">
          <span class="file-item-icon">${file.important ? "⚠" : "📄"}</span>
          <span class="file-item-info">
            <span class="file-item-name">${file.name}</span>
            <span class="file-item-type">${file.type}</span>
          </span>
        </button>
      `).join("");
      fileList.querySelectorAll("[data-file]").forEach((button) => button.addEventListener("click", () => openFile(folder, Number(button.dataset.file))));
    }
    function openFile(folder, index) {
      const file = folder.files[index];
      fileContent.innerHTML = `
        <div class="file-viewer-header">
          <span class="file-viewer-title">${folder.name} / ${file.name}</span>
          ${copyButton(`${folder.name}/${file.name}: ${file.content}`)}
        </div>
        ${file.important ? `<div class="alert-box warning">هذا الملف يستحق الفحص وربطه بالأدلة الأخرى.</div>` : ""}
        <div>${file.content}</div>
        ${evidenceActions(`file-${folder.name}-${file.name}`, "Disk Image Explorer", file.name, `${folder.name}: ${file.content.slice(0, 160)}`)}
      `;
      bindCopyButtons();
    }
    drawFiles(0);
  }

  function renderMetadataAnalyzer() {
    const files = flattenFiles().filter((file) => file.metadata);
    app.innerHTML = card(`
      <div class="drop-zone" id="dropZone">اسحب ملفاً هنا أو اختره من القائمة</div>
      <div class="draggable-files">
        ${files.map((file, index) => `<button class="file-chip" draggable="true" data-drag-file="${index}" type="button">${file.important ? "⚠" : "📄"} ${file.name}</button>`).join("")}
      </div>
      <label class="field-label" for="metadataFile">الملف</label>
      <div class="command-row">
        <select id="metadataFile" class="tool-input">${files.map((file, index) => `<option value="${index}">${file.name}</option>`).join("")}</select>
        <button class="btn-primary btn-sm" id="analyzeMetadata">تحليل</button>
      </div>
      <div id="metadataOutput" class="analysis-output">لم يتم تحليل أي ملف بعد.</div>
    `);
    const zone = document.getElementById("dropZone");
    zone.addEventListener("dragover", (event) => {
      event.preventDefault();
      zone.classList.add("dragging");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("dragging"));
    zone.addEventListener("drop", (event) => {
      event.preventDefault();
      zone.classList.remove("dragging");
      const droppedName = event.dataTransfer.files[0]?.name;
      const draggedIndex = event.dataTransfer.getData("text/plain");
      const index = draggedIndex ? Number(draggedIndex) : files.findIndex((file) => file.name === droppedName);
      if (index >= 0) document.getElementById("metadataFile").value = String(index);
      analyze();
    });
    app.querySelectorAll("[data-drag-file]").forEach((chip) => {
      chip.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("text/plain", chip.dataset.dragFile);
      });
      chip.addEventListener("click", () => {
        document.getElementById("metadataFile").value = chip.dataset.dragFile;
        analyze();
      });
    });
    document.getElementById("analyzeMetadata").addEventListener("click", analyze);
    function analyze() {
      const file = files[Number(document.getElementById("metadataFile").value)];
      const rows = Object.entries(file.metadata).map(([key, value]) => infoBlock(key, Array.isArray(value) ? value.join(", ") : value)).join("");
      document.getElementById("metadataOutput").innerHTML = `
        <h3>${file.name}</h3>
        <div class="info-grid">${infoBlock("Path", file.folder)}${rows}</div>
        ${copyButton(`Metadata ${file.name}: ${Object.entries(file.metadata).map(([k, v]) => `${k}: ${v}`).join(" | ")}`)}
        ${evidenceActions(`metadata-${file.name}`, "Metadata Analyzer", file.name, Object.entries(file.metadata).map(([k, v]) => `${k}: ${v}`).join(" | "))}
      `;
      bindCopyButtons();
    }
  }

  function renderRecoveredFiles() {
    app.innerHTML = card(`
      <button class="btn-primary btn-sm" id="startRecovery">تشغيل scan</button>
      <div class="scan-progress"><span id="scanFill"></span></div>
      <div id="scanLog" class="terminal-like analysis-output">جاهز لبدء الفحص.</div>
      <div id="recoveredOutput" class="recovered-grid"></div>
    `);
    document.getElementById("startRecovery").addEventListener("click", () => {
      const log = document.getElementById("scanLog");
      const fill = document.getElementById("scanFill");
      const output = document.getElementById("recoveredOutput");
      output.innerHTML = "";
      log.innerHTML = "Scanning unallocated space...";
      let index = 0;
      const timer = setInterval(() => {
        const file = data.recoveredFiles[index];
        fill.style.width = `${((index + 1) / data.recoveredFiles.length) * 100}%`;
        log.innerHTML += `<div>Recovered: ${file.name} (${file.status})</div>`;
        output.innerHTML += `
          <article class="tool-mini-card">
            <strong>${file.name}</strong>
            <span>${file.deletedDate}</span>
            <p>${file.content}</p>
            ${copyButton(`Recovered File: ${file.name}. Deleted: ${file.deletedDate}. Path: ${file.originalPath}. Status: ${file.status}`)}
            ${evidenceActions(`recovered-${file.name}`, "Recovered Files Tool", file.name, `Deleted ${file.deletedDate}. Status ${file.status}. Path ${file.originalPath}`)}
          </article>
        `;
        bindCopyButtons();
        index += 1;
        if (index >= data.recoveredFiles.length) clearInterval(timer);
      }, 700);
    });
  }

  function renderEmailAnalyzer() {
    app.innerHTML = card(`
      <div class="mail-layout">
        <aside class="mail-folders">
          <button class="row-button" data-folder="all" type="button">كل الرسائل</button>
          <button class="row-button" data-folder="Sent" type="button">Sent Mail</button>
          <button class="row-button" data-folder="Inbox" type="button">Inbox</button>
        </aside>
        <section class="email-list" id="messageList"></section>
        <section class="email-full" id="messageView">اختر رسالة لفتحها.</section>
      </div>
    `);
    function draw(folder = "all") {
      const list = data.emails.filter((email) => folder === "all" || email.folder === folder);
      document.getElementById("messageList").innerHTML = list.map((email) => `
        <button class="email-item ${email.important ? "important" : ""}" data-email="${email.id}" type="button">
          <div class="email-subject">${email.subject}</div>
          <div class="email-meta">${email.from} → ${email.to}</div>
          <div class="email-meta">${email.date}</div>
          ${email.attachments.length ? `<div class="email-attachment">📎 ${email.attachments.join(", ")}</div>` : ""}
        </button>
      `).join("");
      app.querySelectorAll("[data-email]").forEach((button) => button.addEventListener("click", () => openMessage(button.dataset.email)));
    }
    function openMessage(id) {
      const email = data.emails.find((item) => item.id === id);
      document.getElementById("messageView").innerHTML = `
        ${["from", "to", "date", "subject"].map((key) => `<div class="email-field"><span class="email-field-label">${key}</span><span>${email[key]}</span></div>`).join("")}
        <div class="email-field"><span class="email-field-label">attachments</span><span>${email.attachments.join(", ") || "لا يوجد"}</span></div>
        <div class="email-body-text">${email.body}</div>
        ${copyButton(`Email ${email.date}: ${email.subject}. From ${email.from} To ${email.to}. Attachments: ${email.attachments.join(", ") || "لا يوجد"}`)}
        ${evidenceActions(`email-${email.id}`, "Email Analyzer", email.subject, `${email.date} / ${email.from} -> ${email.to} / ${email.attachments.join(", ") || "لا يوجد مرفقات"}`)}
      `;
      bindCopyButtons();
    }
    app.querySelectorAll("[data-folder]").forEach((button) => button.addEventListener("click", () => draw(button.dataset.folder)));
    draw();
  }

  function renderBrowserHistory() {
    app.innerHTML = card(`
      <div class="command-row">
        <input class="tool-input" id="historySearch" placeholder="ابحث عن mail, dropbox, delete...">
        <select class="tool-input compact-input" id="historyFilter">
          <option value="all">كل السجل</option>
          <option value="important">المهم فقط</option>
          <option value="normal">العادي فقط</option>
        </select>
      </div>
      <div class="table-scroll"><table class="evidence-table"><thead><tr><th>التاريخ</th><th>الوقت</th><th>الرابط</th><th>ملاحظة</th><th>قرار الطالب</th></tr></thead><tbody id="historyRows"></tbody></table></div>
    `);
    const search = document.getElementById("historySearch");
    const filter = document.getElementById("historyFilter");
    function draw() {
      const q = search.value.trim().toLowerCase();
      const f = filter.value;
      const rows = data.browserHistory.filter((row) => {
        const matchesQuery = `${row.url} ${row.note} ${row.date} ${row.time}`.toLowerCase().includes(q);
        const matchesFilter = f === "all" || (f === "important" ? row.important : !row.important);
        return matchesQuery && matchesFilter;
      });
      document.getElementById("historyRows").innerHTML = rows.map((row) => `
        <tr class="${row.important ? "important-row" : ""}">
          <td>${row.date}</td><td>${row.time}</td><td dir="ltr">${row.url}</td><td>${row.note}</td>
          <td>${evidenceActions(`history-${row.date}-${row.time}-${row.url}`, "Browser History", row.url, `${row.date} ${row.time}: ${row.note}`)}</td>
        </tr>
      `).join("");
      bindCopyButtons();
    }
    search.addEventListener("input", draw);
    filter.addEventListener("change", draw);
    draw();
  }

  function renderUsbLog() {
    app.innerHTML = card(`
      <div class="alert-box info" style="margin-top:0">
        افحص سجلات USB خطوة بخطوة. المطلوب أن تميز بين وحدة التخزين المرتبطة بالقضية والأجهزة الأخرى غير المرتبطة.
      </div>
      <div class="tool-actions">
        <button class="btn-primary btn-sm" id="inspectUsb">فحص الجهاز المضبوط</button>
        <button class="btn-sm btn-ghost" id="showUsbHistory">عرض الأجهزة السابقة</button>
        <button class="btn-sm btn-ghost" id="clearUsbOutput">مسح الشاشة</button>
      </div>
      <div id="usbOutput" class="terminal-like analysis-output">USB forensic module waiting...</div>
    `);
    const u = data.usbLog;
    const output = document.getElementById("usbOutput");

    document.getElementById("clearUsbOutput").addEventListener("click", () => {
      output.innerHTML = "USB forensic module waiting...";
    });

    document.getElementById("inspectUsb").addEventListener("click", () => {
      const output = document.getElementById("usbOutput");
      const lines = [
        "Scanning USBSTOR registry keys...",
        "Parsing mount timestamps...",
        `Device detected: ${u.device.name}`,
        `Serial Number: ${u.device.serial}`,
        `Drive Letter: ${u.device.driveLetter}`,
        `Connected: ${u.device.connected}`,
        `Disconnected: ${u.device.disconnected}`,
        `User: ${u.device.user}`,
        "Searching copied files...",
        ...u.copiedFiles.map((file) => `Copied File: ${file.name} | Time: ${file.time} | Size: ${file.size}`),
        "Scan complete."
      ];
      output.innerHTML = "";
      lines.forEach((line, index) => setTimeout(() => {
        output.innerHTML += `<div>${line}</div>`;
        if (index === lines.length - 1) {
          output.innerHTML += copyButton(`USB ${u.device.name}, Serial ${u.device.serial}, Connected ${u.device.connected}, Copied ${u.copiedFiles[0].name} at ${u.copiedFiles[0].time}`);
          output.innerHTML += evidenceActions("usb-primary-device", "USB Log Viewer", u.device.name, `Serial ${u.device.serial}. Connected ${u.device.connected}. Copied ${u.copiedFiles[0].name}`);
          bindCopyButtons();
        }
      }, index * 550));
    });

    document.getElementById("showUsbHistory").addEventListener("click", () => {
      output.innerHTML = `<div>Previous USB-like devices:</div>`;
      (u.previousDevices || []).forEach((device) => {
        output.innerHTML += `
          <div>${device.name} / ${device.serial} / Connected: ${device.connected} / ${device.note}</div>
          ${evidenceActions(`usb-${device.serial}`, "USB Log Viewer", device.name, `${device.connected}. ${device.note}`)}
        `;
      });
      bindCopyButtons();
    });
  }

  function renderNetworkAnalyzer() {
    const commandLabels = ["help", "ipconfig", "ipconfig /all", "ping 162.125.6.1", "tracert 162.125.6.1", "netstat -ano", "netstat -a", "netstat -o", "netstat -r", "netstat -a -o", "netstat -p tcp", "net session", ...Object.keys(data.networkCommands || {}).filter((cmd) => !["help", "ipconfig", "ipconfig /all", "ping 162.125.6.1", "tracert 162.125.6.1", "netstat -a", "netstat -o", "netstat -r", "netstat -a -o", "netstat -p tcp", "net session"].includes(cmd))];
    app.innerHTML = card(`
      <div class="alert-box info" style="margin-top:0">
        وفق الكتاب، يبدأ فحص الشبكة بأوامر مثل ipconfig وping وtracert وnetstat لتوثيق حالة الجهاز والاتصالات النشطة قبل فقدان الأدلة المتطايرة. اكتب أمراً أو اختر أحد الأوامر المقترحة.
      </div>
      <div class="draggable-files network-command-list">
        ${commandLabels.map((cmd) => `<button class="file-chip" type="button" data-command="${escapeAttr(cmd)}">${cmd}</button>`).join("")}
      </div>
      <label class="field-label" for="networkCommand">اكتب الأمر</label>
      <div class="command-row" dir="ltr">
        <input class="tool-input terminal-input" id="networkCommand" value="netstat -ano">
        <button class="btn-primary btn-sm" id="runCommand">Run</button>
      </div>
      <div id="networkOutput" class="terminal-like analysis-output">C:\\Users\\Mohammad&gt;</div>
    `);
    const input = document.getElementById("networkCommand");
    app.querySelectorAll("[data-command]").forEach((button) => {
      button.addEventListener("click", () => {
        input.value = button.dataset.command;
        runNetworkCommand();
      });
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") runNetworkCommand();
    });
    document.getElementById("runCommand").addEventListener("click", runNetworkCommand);

    function runNetworkCommand() {
      let cmd = document.getElementById("networkCommand").value.trim().toLowerCase().replace(/\s+/g, " ");
      const aliases = {
        "ipconfig/all": "ipconfig /all",
        "netstat -ao": "netstat -a -o",
        "netstat -an": "netstat -a",
        "netstat -ano": "netstat -ano",
        "traceroute 162.125.6.1": "tracert 162.125.6.1",
        "ping dropbox.com": "ping 162.125.6.1"
      };
      cmd = aliases[cmd] || cmd;
      const output = document.getElementById("networkOutput");
      output.innerHTML = `C:\\Users\\Mohammad&gt; ${cmd}<br><br>`;

      if (cmd === "netstat -ano" || cmd === "netstat") {
        output.innerHTML += `<div>Proto Local Address           Foreign Address         State         Process</div>`;
        data.networkLogs.forEach((row) => {
          output.innerHTML += `<div class="${row.important ? "success-line" : ""}">${row.protocol} ${row.local.padEnd(22, " ")} ${row.remote.padEnd(22, " ")} ${row.state.padEnd(13, " ")} ${row.process}</div>`;
        });
        output.innerHTML += `<br>${copyButton(`Network netstat: ${data.networkLogs.filter((row) => row.important).map((row) => `${row.protocol} ${row.local} -> ${row.remote} ${row.process}`).join(" | ")}`)}`;
        output.innerHTML += data.networkLogs.map((row) => evidenceActions(`network-${row.local}-${row.remote}`, "Network Analyzer", row.process, `${row.protocol} ${row.local} -> ${row.remote} ${row.state}`)).join("");
        bindCopyButtons();
        return;
      }

      const command = data.networkCommands?.[cmd];
      if (command) {
        output.innerHTML += command.output.map((line) => `<div>${line}</div>`).join("");
        output.innerHTML += `<br>${copyButton(`Network command ${cmd}: ${command.output.join(" | ")}`)}`;
        output.innerHTML += evidenceActions(`network-command-${cmd}`, "Network Analyzer", cmd, `${command.description}: ${command.output.join(" | ")}`);
        bindCopyButtons();
        return;
      }

      output.innerHTML += `Command not recognized in this simulation.<br>Type help to see available commands.`;
      bindCopyButtons();
    }
  }

  function renderMobileEvidence() {
    const m = data.mobileEvidence;
    app.innerHTML = card(`
      <div class="phone-frame interactive-phone">
        <div class="phone-header"><strong>${m.contact}</strong><div>${m.date}</div></div>
        <div class="phone-messages">
          ${m.messages.map((msg) => {
            const out = msg.sender === "Mohammad";
            return `
              <div class="msg-bubble ${out ? "msg-in" : "msg-out"} ${msg.important ? "msg-important-out" : ""}">
                <div class="msg-sender">${msg.sender}</div>
                ${msg.text}
                <div class="msg-time">${msg.time}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
      <div class="analysis-output">
        ${copyButton(`Mobile Evidence ${m.contact} ${m.date}: ${m.messages.map((msg) => `${msg.sender}: ${msg.text}`).join(" | ")}`)}
        ${evidenceActions("mobile-conversation-rami", "Mobile Evidence Viewer", `محادثة ${m.contact}`, `${m.date}: ${m.messages.map((msg) => `${msg.sender}: ${msg.text}`).join(" | ")}`)}
      </div>
    `);
    bindCopyButtons();
  }

  function renderEvidenceNotebook() {
    app.innerHTML = card(`
      <div class="tool-actions">
        <button class="btn-sm btn-primary" data-notebook-filter="all">كل القرارات</button>
        <button class="btn-sm btn-ghost" data-notebook-filter="keep">الأدلة المعتمدة</button>
        <button class="btn-sm btn-ghost" data-notebook-filter="discard">التشتيت المستبعد</button>
        <button class="btn-sm btn-ghost" id="exportNotebook">تحميل الدفتر</button>
        <button class="btn-sm btn-ghost" id="clearNotebook">مسح الدفتر</button>
      </div>
      <div class="notebook-stats" id="notebookStats"></div>
      <div class="notebook-list" id="notebookList"></div>
    `);

    const list = document.getElementById("notebookList");
    const stats = document.getElementById("notebookStats");

    function draw(filter = "all") {
      const items = getNotebook();
      const visible = items.filter((item) => filter === "all" || item.decision === filter);
      const kept = items.filter((item) => item.decision === "keep").length;
      const discarded = items.filter((item) => item.decision === "discard").length;
      stats.innerHTML = `
        ${infoBlock("إجمالي القرارات", items.length)}
        ${infoBlock("أدلة اعتمدها الطالب", kept)}
        ${infoBlock("عناصر صنفها كتشتيت", discarded)}
      `;
      if (!visible.length) {
        list.innerHTML = `<div class="analysis-output">لا توجد قرارات بعد. ارجع إلى الأدوات وافتح الملفات والرسائل والسجلات ثم صنّفها.</div>`;
        return;
      }
      list.innerHTML = visible.map((item) => `
        <article class="notebook-entry ${item.decision}">
          <header>
            <strong>${item.title}</strong>
            <span>${item.decision === "keep" ? "معتمد كدليل" : "مصنف كتشتيت"}</span>
          </header>
          <div class="email-meta">${item.source} | ${item.savedAt}</div>
          <p>${item.summary}</p>
          <div class="notebook-reason"><strong>سبب الطالب:</strong> ${item.reason || "لم يكتب سبباً بعد."}</div>
        </article>
      `).join("");
    }

    app.querySelectorAll("[data-notebook-filter]").forEach((button) => {
      button.addEventListener("click", () => draw(button.dataset.notebookFilter));
    });
    document.getElementById("clearNotebook").addEventListener("click", () => {
      localStorage.removeItem(notebookKey);
      draw();
    });
    document.getElementById("exportNotebook").addEventListener("click", () => {
      const items = getNotebook();
      const text = items.map((item, index) => `${index + 1}. ${item.title}
المصدر: ${item.source}
القرار: ${item.decision === "keep" ? "اعتماد كدليل" : "تصنيف كتشتيت"}
الملخص: ${item.summary}
سبب الطالب: ${item.reason || ""}
وقت الحفظ: ${item.savedAt}`).join("\n\n");
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "evidence-notebook.txt";
      link.click();
      URL.revokeObjectURL(link.href);
    });
    draw();
  }

  document.addEventListener("DOMContentLoaded", init);
})();


