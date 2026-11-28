// ============ PROGRESS TRACKING ============
const openedTools = new Set();

function trackTool(toolName) {
  openedTools.add(toolName);
  updateProgress();
  updateToolCard(toolName);
}

function updateProgress() {
  const total = 13;
  const pct = Math.round((openedTools.size / total) * 100);
  const fill = document.getElementById('progressFill');
  const label = document.getElementById('progressLabel');
  if (fill) fill.style.width = pct + '%';
  if (label) label.textContent = openedTools.size + '/' + total;
}

function updateToolCard(toolName) {
  const card = document.querySelector(`[data-tool="${toolName}"]`);
  if (card) card.classList.add('opened');
}

// ============ MODAL SYSTEM ============
function openModal(content, title, icon) {
  const overlay = document.getElementById('modalOverlay');
  const titleEl = document.getElementById('modalTitle');
  const iconEl = document.getElementById('modalIcon');
  const body = document.getElementById('modalBody');
  titleEl.textContent = title;
  iconEl.textContent = icon;
  body.innerHTML = content;
  overlay.classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

function copyNote(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✓ تم النسخ';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = '📋 نسخ ملاحظة';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// ============ TOOL: CASE MANAGER ============
function openCaseManager() {
  trackTool('case-manager');
  const d = CASE_DATA;
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">
      📌 هذه القضية رقم <strong>${d.caseInfo.caseNumber}</strong> — اقرأ الملخص بعناية قبل البدء بتحليل الأدلة.
    </div>
    <div class="info-grid">
      <div class="info-block"><div class="info-block-label">رقم القضية</div><div class="info-block-value" style="color:var(--accent-cyan);font-family:var(--font-mono)">${d.caseInfo.caseNumber}</div></div>
      <div class="info-block"><div class="info-block-label">نوع القضية</div><div class="info-block-value">${d.caseInfo.caseType}</div></div>
      <div class="info-block"><div class="info-block-label">تاريخ الشكوى</div><div class="info-block-value">${d.caseInfo.filingDate}</div></div>
      <div class="info-block"><div class="info-block-label">مهلة التحقيق</div><div class="info-block-value" style="color:var(--accent-orange)">${d.caseInfo.deadline}</div></div>
    </div>
    <div class="card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:1.5rem;margin-bottom:1rem">
      <div class="card-title">📋 ملخص القضية</div>
      <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.8">
        تقدمت <strong style="color:var(--text-primary)">${d.caseInfo.complainant}</strong> بشكوى رسمية بتاريخ ${d.caseInfo.filingDate} ضد موظف سابق يدعى 
        <strong style="color:var(--accent-orange)">${d.caseInfo.suspect.name}</strong>، كان يعمل لديها في وظيفة ${d.caseInfo.suspect.job}.
        تدعي الشركة أن الموظف قام قبل استقالته بنسخ ملفات عملاء وتقارير مالية سرية، ثم حذف بعض الملفات من جهازه.
        بعد أيام ظهر جزء من هذه البيانات لدى <strong style="color:var(--accent-red)">${d.caseInfo.competitor}</strong>.
        تم ضبط جهاز الحاسوب المحمول الخاص بالموظف، وذاكرة USB، وهاتف محمول.
      </p>
      <div class="alert-box info" style="margin-top:1rem;margin-bottom:1rem">
        📌 <strong>ملاحظة إجرائية حول التكليف الزمني:</strong> وقعت أحداث الشكوى وضبط الأحراز في الفترة (أواخر نيسان وأيار 2026). وقد أُحيلت أحراز القضية وملفاتها الفنية إليك كخبير أدلة رقمية مستقل بموجب تكليف رسمي بتاريخ <strong>${d.caseInfo.reportStartDate}</strong> لإجراء الفحص الفني وإعداد التقرير النهائي للتسليم في موعد أقصاه <strong>${d.caseInfo.reportDueDate}</strong>.
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
      <div class="card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:1.25rem">
        <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.75rem;font-family:var(--font-mono)">أطراف القضية</div>
        <div style="margin-bottom:0.5rem"><span style="font-size:0.7rem;color:var(--text-muted)">المشتكية:</span><br><strong>${d.caseInfo.complainant}</strong></div>
        <div style="margin-bottom:0.5rem"><span style="font-size:0.7rem;color:var(--text-muted)">المشتبه به:</span><br><strong style="color:var(--accent-orange)">${d.caseInfo.suspect.name}</strong><br><span style="font-size:0.75rem;color:var(--text-muted)">${d.caseInfo.suspect.job} — استقال: ${d.caseInfo.suspect.resignDate}</span></div>
        <div><span style="font-size:0.7rem;color:var(--text-muted)">الجهة المنافسة:</span><br><strong style="color:var(--accent-red)">${d.caseInfo.competitor}</strong></div>
      </div>
      <div class="card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:1.25rem">
        <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.75rem;font-family:var(--font-mono)">الأجهزة المضبوطة</div>
        ${d.caseInfo.devices.map(dev => `
          <div style="padding:6px 0;border-bottom:1px solid rgba(30,50,86,0.4);font-size:0.82rem">
            🔸 <strong>${dev.type}</strong> ${dev.serial ? `<span style="color:var(--text-muted);font-family:var(--font-mono);font-size:0.7rem">${dev.serial}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
    <div style="text-align:left">
      <button class="btn-copy" onclick="copyNote('القضية: ${d.caseInfo.caseNumber}\\nنوع: ${d.caseInfo.caseType}\\nمشتكي: ${d.caseInfo.complainant}\\nمشتبه به: ${d.caseInfo.suspect.name}\\nتاريخ الاستقالة: ${d.caseInfo.suspect.resignDate}', this)">📋 نسخ ملاحظة</button>
    </div>
  `;
  openModal(html, 'Case Manager — معلومات القضية', '📂');
}

// ============ TOOL: EVIDENCE VIEWER ============
function openEvidenceViewer() {
  trackTool('evidence-viewer');
  const rows = CASE_DATA.evidence.map(e => `
    <tr onclick="showEvidenceDetail('${e.id}')" style="cursor:pointer">
      <td><span class="badge badge-info" style="font-family:var(--font-mono)">${e.id}</span></td>
      <td>${e.icon} ${e.type}</td>
      <td style="color:var(--text-secondary)">${e.description}</td>
      <td><span class="badge ${e.integrity === 'مطابق' ? 'badge-match' : 'badge-warn'}">${e.integrity}</span></td>
    </tr>
  `).join('');
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">💡 انقر على أي دليل لعرض تفاصيله وقيم الهاش.</div>
    <table class="evidence-table">
      <thead><tr><th>رقم الدليل</th><th>النوع</th><th>الوصف</th><th>سلامة الدليل</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div id="evidenceDetail" style="margin-top:1.5rem"></div>
  `;
  openModal(html, 'Evidence Viewer — قائمة الأدلة', '🗄️');
}

function showEvidenceDetail(id) {
  const e = CASE_DATA.evidence.find(x => x.id === id);
  if (!e) return;
  const container = document.getElementById('evidenceDetail');
  container.innerHTML = `
    <div style="background:var(--bg-card);border:1px solid var(--border-light);border-radius:var(--radius);padding:1.5rem">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:1rem">
        <span style="font-size:1.5rem">${e.icon}</span>
        <div>
          <div style="font-weight:600">${e.type}</div>
          <div style="font-size:0.7rem;color:var(--text-muted);font-family:var(--font-mono)">${e.id}</div>
        </div>
      </div>
      <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1rem">${e.details}</p>
      <div style="background:var(--bg-primary);border:1px solid var(--border);border-radius:var(--radius);padding:1rem;font-family:var(--font-mono);font-size:0.78rem">
        <div style="margin-bottom:6px"><span style="color:var(--text-muted)">MD5 Original: </span><span style="color:var(--accent-cyan)">${e.hash.md5_original}</span></div>
        <div style="margin-bottom:6px"><span style="color:var(--text-muted)">MD5 Image: &nbsp;&nbsp;</span><span style="color:var(--accent-cyan)">${e.hash.md5_image}</span></div>
        <div><span style="color:var(--text-muted)">النتيجة: </span><span style="color:var(--accent-green);font-weight:600">${e.integrity === 'مطابق' ? '✓ الهاشات متطابقة — الدليل سليم ولم يتم التعديل عليه' : '⚠ تحذير: الهاشات غير متطابقة'}</span></div>
      </div>
      <div style="margin-top:1rem;text-align:left">
        <button class="btn-copy" onclick="copyNote('الدليل ${e.id} - ${e.type}\\nMD5: ${e.hash.md5_original}\\nالحالة: ${e.integrity}\\nالتفاصيل: ${e.details}', this)">📋 نسخ ملاحظة</button>
      </div>
    </div>
  `;
}

// ============ TOOL: DISK IMAGE EXPLORER ============
function openDiskExplorer() {
  trackTool('disk-explorer');
  const folders = CASE_DATA.diskImage.folders;
  const folderList = folders.map((f, i) => `
    <div class="folder-item ${i === 0 ? 'active' : ''}" onclick="selectFolder(${i})" id="folder-${i}">
      ${f.icon} ${f.name}
    </div>
  `).join('');
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">
      💡 انقر على مجلد لعرض محتوياته. الملفات ذات النقطة البرتقالية تستحق الانتباه.
    </div>
    <div class="file-browser">
      <div class="folder-tree">${folderList}</div>
      <div style="flex:1;display:flex;flex-direction:column;gap:1rem">
        <div class="file-list" id="fileList">${renderFiles(0)}</div>
        <div id="fileContent"></div>
      </div>
    </div>
  `;
  openModal(html, 'Disk Image Explorer — فحص القرص', '💾');
}

function renderFiles(folderIdx) {
  const folder = CASE_DATA.diskImage.folders[folderIdx];
  if (!folder || !folder.files.length) return '<div style="padding:2rem;text-align:center;color:var(--text-muted);font-size:0.85rem">المجلد فارغ</div>';
  return folder.files.map((f, fi) => {
    const icons = { xlsx: '📊', docx: '📄', pdf: '📋', zip: '🗜️', exe: '⚙️', text: '📝', txt: '📝', log: '📋', lnk: '🔗', image: '🖼️' };
    const icon = icons[f.type] || '📄';
    return `
      <div class="file-item" onclick="openFile(${folderIdx}, ${fi})">
        <span class="file-item-icon">${icon}</span>
        <div class="file-item-info">
          <div class="file-item-name">${f.name}</div>
          <div class="file-item-type">${f.type.toUpperCase()}</div>
        </div>
        ${f.important ? '<div class="file-important-dot" title="ملف مهم"></div>' : ''}
      </div>
    `;
  }).join('');
}

function selectFolder(idx) {
  document.querySelectorAll('.folder-item').forEach(el => el.classList.remove('active'));
  const item = document.getElementById('folder-' + idx);
  if (item) item.classList.add('active');
  const fileList = document.getElementById('fileList');
  if (fileList) fileList.innerHTML = renderFiles(idx);
  const fc = document.getElementById('fileContent');
  if (fc) fc.innerHTML = '';
}

function openFile(folderIdx, fileIdx) {
  const file = CASE_DATA.diskImage.folders[folderIdx].files[fileIdx];
  const fc = document.getElementById('fileContent');
  if (!fc) return;
  let metaHtml = '';
  if (file.metadata) {
    const m = file.metadata;
    metaHtml = `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:0.5rem;margin-bottom:0.75rem">
        ${m.author ? `<div style="background:rgba(30,50,86,0.4);border-radius:4px;padding:6px 8px;font-size:0.72rem"><span style="color:var(--text-muted)">Author: </span><span style="color:var(--accent-cyan)">${m.author}</span></div>` : ''}
        ${m.created ? `<div style="background:rgba(30,50,86,0.4);border-radius:4px;padding:6px 8px;font-size:0.72rem"><span style="color:var(--text-muted)">Created: </span>${m.created}</div>` : ''}
        ${m.modified ? `<div style="background:rgba(30,50,86,0.4);border-radius:4px;padding:6px 8px;font-size:0.72rem"><span style="color:var(--text-muted)">Modified: </span><span style="color:var(--accent-orange)">${m.modified}</span></div>` : ''}
        ${m.size ? `<div style="background:rgba(30,50,86,0.4);border-radius:4px;padding:6px 8px;font-size:0.72rem"><span style="color:var(--text-muted)">Size: </span>${m.size}</div>` : ''}
      </div>
    `;
  }
  const importantBanner = file.important ? `<div style="background:rgba(255,152,0,0.1);border:1px solid rgba(255,152,0,0.3);border-radius:4px;padding:8px 12px;margin-bottom:0.75rem;font-size:0.8rem;color:var(--accent-orange)">⚠ هذا الملف قد يكون ذا صلة بالقضية</div>` : '';
  fc.innerHTML = `
    <div class="file-viewer">
      <div class="file-viewer-header">
        <span class="file-viewer-title">📄 ${file.name}</span>
        <button class="btn-copy" onclick="copyNote('الملف: ${file.name}\\n${file.content ? file.content.replace(/\n/g, '\\n') : ''}', this)">📋 نسخ ملاحظة</button>
      </div>
      ${importantBanner}${metaHtml}
      <div style="color:var(--text-mono);white-space:pre-wrap">${file.content || 'الملف لا يحتوي على نص قابل للقراءة.'}</div>
    </div>
  `;
}

// ============ TOOL: HASH CALCULATOR ============
function openHashCalculator() {
  trackTool('hash-calculator');
  const rows = CASE_DATA.evidence.map(e => `
    <tr>
      <td style="font-weight:500">${e.icon} ${e.type}</td>
      <td style="font-family:var(--font-mono);color:var(--accent-cyan)">${e.hash.md5_original}</td>
      <td style="font-family:var(--font-mono);color:var(--accent-cyan)">${e.hash.md5_image}</td>
      <td><span class="badge ${e.hash.md5_original === e.hash.md5_image ? 'badge-match' : 'badge-warn'}">${e.hash.md5_original === e.hash.md5_image ? '✓ مطابق' : '✗ غير مطابق'}</span></td>
    </tr>
  `).join('');
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">
      🔐 <strong>مبدأ سلامة الدليل:</strong> قيمة MD5 Hash تُستخدم للتحقق من أن الدليل الرقمي لم يُعدَّل منذ جمعه. تطابق الهاش يعني سلامة الدليل.
    </div>
    <table class="evidence-table">
      <thead><tr><th>الدليل</th><th>MD5 Original</th><th>MD5 Image</th><th>النتيجة</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="alert-box" style="margin-top:1.5rem">
      📌 <strong>ملاحظة مهمة للتقرير:</strong> يجب ذكر قيم الهاش في تقرير التحقيق للإثبات أن الأدلة لم تتعرض للتعديل أثناء جمعها أو نقلها.
    </div>
  `;
  openModal(html, 'Hash Calculator — التحقق من سلامة الأدلة', '🔐');
}

// ============ TOOL: METADATA ANALYZER ============
function openMetadataAnalyzer() {
  trackTool('metadata-analyzer');
  const allFiles = CASE_DATA.diskImage.folders.flatMap(f => f.files).filter(f => f.metadata);
  const buttons = allFiles.map((f, i) => `
    <button onclick="showMetadata(${i})" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:10px 16px;cursor:pointer;color:var(--text-primary);font-family:var(--font-main);font-size:0.85rem;transition:all 0.2s;text-align:right" 
      onmouseover="this.style.borderColor='var(--accent-blue)'" onmouseout="this.style.borderColor='var(--border)'">
      ${f.important ? '⚠' : '📄'} ${f.name}
    </button>
  `).join('');
  window._metaFiles = allFiles;
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">
      🔍 تحليل البيانات الوصفية (Metadata) يكشف عن تواريخ إنشاء وتعديل الملفات، والمستخدم الذي أنشأها.
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-bottom:1.5rem">${buttons}</div>
    <div id="metaDetail"></div>
  `;
  openModal(html, 'Metadata Analyzer — تحليل البيانات الوصفية', '🔍');
}

function showMetadata(idx) {
  const f = window._metaFiles[idx];
  const m = f.metadata;
  const detail = document.getElementById('metaDetail');
  const fields = [
    ['File Name', f.name, false],
    ['Author / Created By', m.author, true],
    ['Created', m.created, false],
    ['Last Modified', m.modified, true],
    ['Last Accessed', m.accessed, false],
    ['File Size', m.size, false],
    ['Deleted Date', m.deleted, true],
    ['Original Path', m.original_path, false],
  ].filter(([, v]) => v);
  detail.innerHTML = `
    <div style="background:var(--bg-card);border:1px solid var(--border-light);border-radius:var(--radius);overflow:hidden">
      <div style="background:rgba(30,111,217,0.15);padding:1rem 1.5rem;font-family:var(--font-mono);font-size:0.8rem;color:var(--accent-cyan)">
        METADATA — ${f.name}
      </div>
      <div style="padding:1.25rem">
        ${fields.map(([k, v, highlight]) => `
          <div style="display:grid;grid-template-columns:160px 1fr;gap:1rem;padding:8px 0;border-bottom:1px solid rgba(30,50,86,0.4);font-size:0.85rem">
            <span style="color:var(--text-muted);font-family:var(--font-mono);font-size:0.75rem">${k}</span>
            <span style="${highlight ? 'color:var(--accent-orange);font-weight:500' : ''}">${v}</span>
          </div>
        `).join('')}
      </div>
    </div>
    ${f.important ? `<div class="alert-box warning" style="margin-top:1rem">⚠ <strong>ملاحظة:</strong> تواريخ التعديل تتزامن مع أوقات النشاط المشبوه. يُنصح بتوثيق هذا في التقرير.</div>` : ''}
    <div style="margin-top:1rem;text-align:left">
      <button class="btn-copy" onclick="copyNote('Metadata: ${f.name}\\n${fields.map(([k,v]) => k+': '+v).join('\\n')}', this)">📋 نسخ ملاحظة</button>
    </div>
  `;
}

// ============ TOOL: EMAIL ANALYZER ============
function openEmailAnalyzer() {
  trackTool('email-analyzer');
  const sent = CASE_DATA.emails.filter(e => e.folder === 'Sent');
  const inbox = CASE_DATA.emails.filter(e => e.folder === 'Inbox');
  function emailCard(e) {
    return `
      <div class="email-item ${e.important ? 'important' : ''}" onclick="showEmailFull('${e.id}')">
        <div class="email-subject">${e.subject} ${e.important ? '<span class="badge badge-important" style="font-size:0.65rem;margin-right:6px">مهم</span>' : ''}</div>
        <div class="email-meta">من: ${e.from} → إلى: ${e.to} &nbsp;|&nbsp; ${e.date}</div>
        ${e.attachments.length ? `<div class="email-attachment">📎 ${e.attachments.join(', ')}</div>` : ''}
      </div>
    `;
  }
  const html = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem">
      <div>
        <div style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);margin-bottom:0.75rem">📤 الرسائل المُرسَلة</div>
        <div class="email-list">${sent.map(emailCard).join('')}</div>
      </div>
      <div>
        <div style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);margin-bottom:0.75rem">📥 البريد الوارد</div>
        <div class="email-list">${inbox.map(emailCard).join('')}</div>
      </div>
    </div>
    <div id="emailFull" style="margin-top:1.5rem"></div>
  `;
  openModal(html, 'Email Analyzer — تحليل البريد الإلكتروني', '📧');
}

function showEmailFull(id) {
  const e = CASE_DATA.emails.find(x => x.id === id);
  const container = document.getElementById('emailFull');
  container.innerHTML = `
    <div class="email-full">
      <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-cyan);margin-bottom:1rem">FULL EMAIL VIEW</div>
      ${[['من', e.from], ['إلى', e.to], ['التاريخ', e.date], ['الموضوع', e.subject]].map(([k, v]) => `
        <div class="email-field"><span class="email-field-label">${k}:</span><span>${v}</span></div>
      `).join('')}
      ${e.attachments.length ? `<div class="email-field"><span class="email-field-label">مرفق:</span><span style="color:var(--accent-orange)">📎 ${e.attachments.join(', ')}</span></div>` : ''}
      <div class="email-body-text">${e.body}</div>
      ${e.important ? `<div class="alert-box warning" style="margin-top:1rem">⚠ هذه الرسالة تحتوي على مؤشرات مهمة للقضية. وثّق محتواها في تقريرك.</div>` : ''}
      <div style="margin-top:1rem;text-align:left">
        <button class="btn-copy" onclick="copyNote('Email من: ${e.from}\\nإلى: ${e.to}\\nتاريخ: ${e.date}\\nموضوع: ${e.subject}\\nمرفقات: ${e.attachments.join(', ') || 'لا يوجد'}\\nالنص: ${e.body.replace(/\n/g, ' ')}', this)">📋 نسخ ملاحظة</button>
      </div>
    </div>
  `;
}

// ============ TOOL: BROWSER HISTORY ============
function openBrowserHistory() {
  trackTool('browser-history');
  const important = CASE_DATA.browserHistory.filter(h => h.important);
  const normal = CASE_DATA.browserHistory.filter(h => !h.important);
  function entry(h, highlight) {
    return `
      <div class="history-entry" style="${highlight ? 'background:rgba(255,152,0,0.05);padding:10px;border-radius:4px;border-right:2px solid var(--accent-orange)' : ''}">
        <span class="history-time">${h.date} ${h.time}</span>
        <div>
          <div class="history-url">${h.url}</div>
          <div class="history-note">${h.note}</div>
        </div>
        ${highlight ? '<span class="badge badge-important" style="font-size:0.65rem;flex-shrink:0">مهم</span>' : ''}
      </div>
    `;
  }
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">🌐 سجل تصفح المتصفح يُظهر المواقع التي زارها المستخدم مع التوقيت الدقيق.</div>
    <div style="margin-bottom:1.5rem">
      <div style="font-size:0.75rem;color:var(--accent-orange);font-family:var(--font-mono);margin-bottom:0.75rem">⚠ الإدخالات المشبوهة</div>
      ${important.map(h => entry(h, true)).join('')}
    </div>
    <div>
      <div style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);margin-bottom:0.75rem">عادية — نشاط عادي</div>
      ${normal.map(h => entry(h, false)).join('')}
    </div>
    <div style="margin-top:1rem;text-align:left">
      <button class="btn-copy" onclick="copyNote('Browser History الإدخالات المشبوهة:\\n${important.map(h => h.date+' '+h.time+' - '+h.url).join('\\n')}', this)">📋 نسخ الإدخالات المشبوهة</button>
    </div>
  `;
  openModal(html, 'Browser History Viewer — سجل التصفح', '🌐');
}

// ============ TOOL: USB LOG ============
function openUSBLog() {
  trackTool('usb-log');
  const u = CASE_DATA.usbLog;
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">🔌 سجل USB يُظهر متى وُصِّل الجهاز وأي الملفات تم نسخها عليه.</div>
    <div class="usb-device-card">
      <span class="usb-icon">🔌</span>
      <div>
        <div style="font-weight:600;margin-bottom:4px">${u.device.name}</div>
        <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted)">Serial: ${u.device.serial} | Drive: ${u.device.driveLetter} | User: ${u.device.user}</div>
        <div style="margin-top:8px;display:flex;gap:1rem;font-size:0.82rem">
          <span>🟢 متصل: <strong style="color:var(--accent-green)">${u.device.connected}</strong></span>
          <span>🔴 مفصول: <strong style="color:var(--accent-red)">${u.device.disconnected}</strong></span>
        </div>
      </div>
    </div>
    <div style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);margin-bottom:0.75rem">الملفات المنسوخة</div>
    <table class="evidence-table">
      <thead><tr><th>اسم الملف</th><th>وقت النسخ</th><th>الحجم</th><th>الأهمية</th></tr></thead>
      <tbody>
        ${u.copiedFiles.map(f => `
          <tr>
            <td style="font-family:var(--font-mono);color:var(--accent-cyan)">${f.name}</td>
            <td style="color:var(--accent-orange)">${f.time}</td>
            <td>${f.size}</td>
            <td><span class="badge ${f.important ? 'badge-important' : 'badge-normal'}">${f.important ? 'مهم جداً' : 'عادي'}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
    <div class="alert-box warning" style="margin-top:1.5rem">⚠ توقيت نسخ الملفات على USB يتزامن مع وقت إنشاء الأرشيف المضغوط. هذا مؤشر مهم.</div>
    <div style="margin-top:1rem;text-align:left">
      <button class="btn-copy" onclick="copyNote('USB Log:\\nالجهاز: ${u.device.name}\\nالسيريال: ${u.device.serial}\\nوقت الاتصال: ${u.device.connected}\\nوقت الفصل: ${u.device.disconnected}\\nالملف المنسوخ: ${u.copiedFiles[0].name} في ${u.copiedFiles[0].time}', this)">📋 نسخ ملاحظة</button>
    </div>
  `;
  openModal(html, 'USB Log Viewer — سجل الأجهزة الخارجية', '🔌');
}

// ============ TOOL: NETWORK ANALYZER ============
function openNetworkAnalyzer() {
  trackTool('network-analyzer');
  const nets = CASE_DATA.networkLogs;
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">
      🔗 سجلات الشبكة تُظهر الاتصالات النشطة على الجهاز. نتائج <code style="font-family:var(--font-mono);color:var(--accent-cyan)">netstat -ano</code>
    </div>
    <div style="background:var(--bg-primary);border:1px solid var(--border);border-radius:var(--radius);padding:1rem;margin-bottom:1.5rem;overflow-x:auto">
      <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);margin-bottom:0.5rem;border-bottom:1px solid var(--border);padding-bottom:0.5rem">
        Proto &nbsp;&nbsp;&nbsp; Local Address &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Remote Address &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; State &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Process
      </div>
      ${nets.map(n => `
        <div class="network-entry" style="${n.important ? 'background:rgba(255,152,0,0.05);border-right:2px solid var(--accent-orange)' : ''}">
          <span class="net-proto">${n.protocol}</span>
          <span class="net-local">${n.local}</span>
          <span class="net-remote">${n.remote}</span>
          <span class="net-state">${n.state}</span>
          <span class="net-proc">${n.process}</span>
        </div>
      `).join('')}
    </div>
    <div class="alert-box warning">
      ⚠ <strong>ملاحظة:</strong> رُصد اتصال نشط مع Dropbox.exe في الوقت الذي كانت فيه الملفات تُعدَّل وتُضغط. يشير هذا إلى محاولة رفع الملفات على خدمة تخزين سحابي.
    </div>
    <div style="margin-top:1rem;text-align:left">
      <button class="btn-copy" onclick="copyNote('Network Logs - اتصالات مشبوهة:\\n${nets.filter(n=>n.important).map(n => n.protocol+' '+n.local+' → '+n.remote+' ('+n.process+')').join('\\n')}', this)">📋 نسخ الاتصالات المشبوهة</button>
    </div>
  `;
  openModal(html, 'Network Analyzer — تحليل الشبكة', '🌐');
}

// ============ TOOL: RECOVERED FILES ============
function openRecoveredFiles() {
  trackTool('recovered-files');
  const files = CASE_DATA.recoveredFiles;
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">
      🗂️ هذه الملفات تم استرجاعها من سلة المحذوفات ومناطق الفضاء الحر على القرص الصلب.
    </div>
    ${files.map((f, i) => `
      <div style="background:var(--bg-card);border:1px solid ${f.important ? 'rgba(255,152,0,0.4)' : 'var(--border)'};border-radius:var(--radius);padding:1.25rem;margin-bottom:1rem;cursor:pointer" onclick="this.querySelector('.rec-content').style.display=this.querySelector('.rec-content').style.display==='none'?'block':'none'">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="font-size:1.2rem">🗃️</span>
            <div>
              <div style="font-weight:600;font-family:var(--font-mono);font-size:0.85rem;color:var(--accent-cyan)">${f.name}</div>
              <div style="font-size:0.7rem;color:var(--text-muted)">محذوف: ${f.deletedDate} | المسار: ${f.originalPath}</div>
            </div>
          </div>
          <span class="badge ${f.status.includes('Successfully') ? 'badge-recovered' : 'badge-warn'}">${f.status}</span>
        </div>
        <div class="rec-content" style="display:none;margin-top:1rem">
          <div style="background:var(--bg-primary);border-radius:4px;padding:1rem;font-family:var(--font-mono);font-size:0.78rem;color:var(--text-mono);white-space:pre-wrap">${f.content}</div>
          ${f.important ? `<div style="margin-top:0.75rem;text-align:left"><button class="btn-copy" onclick="event.stopPropagation();copyNote('Recovered File: ${f.name}\\nحُذف: ${f.deletedDate}\\nالمسار: ${f.originalPath}\\nالمحتوى: ${f.content.replace(/\n/g, ' ')}', this)">📋 نسخ ملاحظة</button></div>` : ''}
        </div>
      </div>
    `).join('')}
    <div class="alert-box warning">⚠ الملفات المحذوفة تُثبت أن المستخدم حاول إخفاء الأثر بعد نسخ البيانات.</div>
  `;
  openModal(html, 'Recovered Files Tool — الملفات المسترجعة', '🗂️');
}

// ============ TOOL: MOBILE EVIDENCE ============
function openMobileEvidence() {
  trackTool('mobile-evidence');
  const mob = CASE_DATA.mobileEvidence;
  const messages = mob.messages.map(m => {
    const isOut = m.sender === 'Mohammad';
    return `
      <div style="display:flex;flex-direction:column;align-items:${isOut ? 'flex-start' : 'flex-end'}">
        ${!isOut ? `<span style="font-size:0.65rem;color:var(--accent-cyan);margin-bottom:2px;font-family:var(--font-mono)">${m.sender}</span>` : ''}
        <div class="msg-bubble ${isOut ? 'msg-in' : 'msg-out'} ${m.important ? (isOut ? 'msg-important-in' : 'msg-important-out') : ''}">
          ${m.text}
          <div class="msg-time">${m.time}</div>
        </div>
      </div>
    `;
  }).join('');
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">📱 محادثة نصية مستخرجة من الهاتف المحمول المضبوط.</div>
    <div style="display:flex;justify-content:center">
      <div class="phone-frame">
        <div class="phone-header">
          <div style="font-weight:600">${mob.contact}</div>
          <div style="font-size:0.7rem;color:#9ca3af">${mob.date}</div>
        </div>
        <div class="phone-messages">${messages}</div>
      </div>
    </div>
    <div class="alert-box warning" style="margin-top:1.5rem">
      ⚠ المحادثة تُشير إلى تنسيق مسبق لنقل البيانات. الرسائل المحاطة بإطار برتقالي/ذهبي ذات أهمية خاصة.
    </div>
    <div style="margin-top:1rem;text-align:left">
      <button class="btn-copy" onclick="copyNote('Mobile Evidence - محادثة مع ${mob.contact} بتاريخ ${mob.date}:\\n${mob.messages.map(m => m.sender+' ('+m.time+'): '+m.text).join('\\n')}', this)">📋 نسخ المحادثة</button>
    </div>
  `;
  openModal(html, 'Mobile Evidence Viewer — أدلة الهاتف', '📱');
}

// ============ TOOL: TIMELINE ============
function openTimeline() {
  trackTool('timeline');
  const items = CASE_DATA.timeline.map(t => `
    <div class="timeline-item">
      <div class="timeline-dot dot-${t.type}"></div>
      <div class="timeline-content">
        <div class="timeline-date">${t.date}</div>
        <div class="timeline-event">${t.event}</div>
      </div>
    </div>
  `).join('');
  const html = `
    <div class="alert-box info" style="margin-bottom:1.5rem">
      🕐 التسلسل الزمني للأحداث — الدوائر البرتقالية تشير لأحداث مشبوهة، الرمادية عادية، الزرقاء إجراءات رسمية.
    </div>
    <div class="timeline-view" style="padding-right:1rem">${items}</div>
    <div style="margin-top:1.5rem;text-align:left">
      <button class="btn-copy" onclick="copyNote('التسلسل الزمني:\\n${CASE_DATA.timeline.map(t => t.date+': '+t.event).join('\\n')}', this)">📋 نسخ التسلسل الزمني</button>
    </div>
  `;
  openModal(html, 'Timeline — التسلسل الزمني للأحداث', '🕐');
}

// ============ KEYBOARD SHORTCUTS ============
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

document.addEventListener('DOMContentLoaded', () => {
  updateProgress();
});


