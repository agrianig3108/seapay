const STORAGE_KEYS = {
  BALANCE: "seapay_balance",
  HISTORY: "seapay_history",
  THEME: "seapay_theme",
  SPP_PAID: "seapay_spp_paid"
};

function formatRupiah(num) {
  return "Rp" + Number(num || 0).toLocaleString("id-ID");
}

function getBalance() {
  const val = localStorage.getItem(STORAGE_KEYS.BALANCE);
  if (val === null) {
    localStorage.setItem(STORAGE_KEYS.BALANCE, "5000000");
    return 5000000;
  }
  return Number(val);
}

function setBalance(amount) {
  localStorage.setItem(STORAGE_KEYS.BALANCE, String(amount));
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY)) || [];
  } catch {
    return [];
  }
}

function addHistory(tx) {
  const list = getHistory();
  list.unshift(tx);
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(list));
}

function getPaidSppCodes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SPP_PAID)) || [];
  } catch {
    return [];
  }
}

function markSppPaid(codes) {
  const current = new Set(getPaidSppCodes());
  codes.forEach(c => current.add(c));
  localStorage.setItem(STORAGE_KEYS.SPP_PAID, JSON.stringify([...current]));
}

// Theme
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  document.documentElement.setAttribute("data-theme", saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEYS.THEME, next);
}

// Toast
function showToast(message, type = "info") {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  const icon = type === "success" ? "fa-check-circle" : type === "error" ? "fa-exclamation-circle" : "fa-info-circle";
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// Payment Modal Flow
let currentPaymentPayload = null;
let selectedMethod = null;
let qrisTimer = null;

function openPaymentModal(payload) {
  currentPaymentPayload = payload;
  selectedMethod = null;
  if (qrisTimer) clearInterval(qrisTimer);

  let modal = document.getElementById("paymentModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "paymentModal";
    modal.className = "modal-backdrop";
    document.body.appendChild(modal);
  }

  const vaNumber = "8808" + String(Math.floor(1000000000 + Math.random() * 9000000000));
  const tellerCode = "SP-" + String(Math.floor(100000 + Math.random() * 900000));

  modal.innerHTML = `
    <div class="modal-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="font-size:18px;font-weight:800;">Pilih Metode Pembayaran</h3>
        <button class="btn btn-outline btn-sm" onclick="closePaymentModal()"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div style="background:var(--sb-bg);padding:14px;border-radius:12px;margin-bottom:14px;">
        <div style="font-size:12px;color:var(--sb-text-muted);">${payload.category}</div>
        <div style="font-weight:700;font-size:15px;margin:2px 0;">${payload.title}</div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;font-weight:800;color:var(--sb-primary);font-size:18px;">
          <span>Total Bayar</span>
          <span>${formatRupiah(payload.amount)}</span>
        </div>
      </div>

      <div class="method-grid">
        <div class="method-card" data-method="Virtual Account" onclick="selectPayMethod('Virtual Account', '${vaNumber}', '${tellerCode}')">
          <i class="fa-solid fa-building-columns" style="font-size:20px;margin-bottom:6px;display:block;"></i>Virtual Account
        </div>
        <div class="method-card" data-method="QRIS" onclick="selectPayMethod('QRIS', '${vaNumber}', '${tellerCode}')">
          <i class="fa-solid fa-qrcode" style="font-size:20px;margin-bottom:6px;display:block;"></i>QRIS
        </div>
        <div class="method-card" data-method="Teller / Kasir" onclick="selectPayMethod('Teller / Kasir', '${vaNumber}', '${tellerCode}')">
          <i class="fa-solid fa-store" style="font-size:20px;margin-bottom:6px;display:block;"></i>Teller / Kasir
        </div>
      </div>

      <div id="methodDetail" style="margin-bottom:16px;font-size:13px;"></div>

      <button id="confirmPayBtn" class="btn btn-primary" style="width:100%;" onclick="processPayment()">
        <i class="fa-solid fa-lock"></i> Bayar Sekarang
      </button>
    </div>
  `;
  modal.classList.add("open");
}

function selectPayMethod(method, vaNumber, tellerCode) {
  selectedMethod = method;
  document.querySelectorAll(".method-card").forEach(el => {
    el.classList.toggle("selected", el.dataset.method === method);
  });
  if (qrisTimer) clearInterval(qrisTimer);

  const detail = document.getElementById("methodDetail");
  if (method === "Virtual Account") {
    detail.innerHTML = `
      <div style="border:1px solid var(--sb-border);border-radius:12px;padding:14px;">
        <div style="font-weight:700;margin-bottom:6px;">SeaPay Virtual Account (BCA / BNI / Mandiri)</div>
        <div style="display:flex;justify-content:space-between;align-items:center;background:var(--sb-bg);padding:10px 12px;border-radius:8px;font-family:monospace;font-size:16px;font-weight:700;">
          <span>${vaNumber}</span>
          <button class="btn btn-outline btn-sm" onclick="navigator.clipboard.writeText('${vaNumber}');showToast('Nomor VA disalin','success')">Salin</button>
        </div>
        <div style="font-size:12px;color:var(--sb-text-muted);margin-top:8px;">Transfer melalui Mobile Banking atau ATM ke nomor VA di atas.</div>
      </div>`;
  } else if (method === "QRIS") {
    detail.innerHTML = `
      <div style="border:1px solid var(--sb-border);border-radius:12px;padding:14px;text-align:center;">
        <div id="qrisBox" style="display:inline-block;padding:10px;background:#fff;border-radius:10px;margin-bottom:8px;"></div>
        <div style="font-weight:700;">Scan QRIS menggunakan Mobile Banking / E-Wallet</div>
        <div style="font-size:12px;color:var(--sb-danger);font-weight:700;margin-top:4px;">Berlaku dalam: <span id="qrisCountdown">05:00</span></div>
      </div>`;
    if (window.QRCode) {
      new QRCode(document.getElementById("qrisBox"), { text: `SEAPAY-QRIS-${currentPaymentPayload.ref}-${currentPaymentPayload.amount}`, width: 130, height: 130 });
    }
    let sec = 300;
    qrisTimer = setInterval(() => {
      sec--;
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      const el = document.getElementById("qrisCountdown");
      if (el) el.textContent = `${m}:${s}`;
      if (sec <= 0) clearInterval(qrisTimer);
    }, 1000);
  } else {
    detail.innerHTML = `
      <div style="border:1px solid var(--sb-border);border-radius:12px;padding:14px;">
        <div style="font-weight:700;margin-bottom:6px;">Kode Pembayaran Teller / Kasir</div>
        <div style="background:var(--sb-bg);padding:10px 12px;border-radius:8px;font-family:monospace;font-size:18px;font-weight:800;text-align:center;letter-spacing:2px;">${tellerCode}</div>
        <div style="font-size:12px;color:var(--sb-text-muted);margin-top:8px;">Tunjukkan kode ini di Alfamart, Indomaret, atau Kantor Cabang terdekat.</div>
      </div>`;
  }
}

function processPayment() {
  if (!selectedMethod) {
    showToast("Pilih metode pembayaran terlebih dahulu!", "error");
    return;
  }
  const balance = getBalance();
  if (balance < currentPaymentPayload.amount) {
    showToast("Saldo simulasi tidak mencukupi!", "error");
    return;
  }

  const btn = document.getElementById("confirmPayBtn");
  btn.disabled = true;
  btn.innerHTML = `<div class="spinner"></div> Memproses pembayaran...`;

  setTimeout(() => {
    const newBal = balance - currentPaymentPayload.amount;
    setBalance(newBal);

    const tx = {
      id: "SP" + Date.now(),
      date: new Date().toLocaleString("id-ID"),
      category: currentPaymentPayload.category,
      title: currentPaymentPayload.title,
      ref: currentPaymentPayload.ref,
      method: selectedMethod,
      amount: currentPaymentPayload.amount,
      status: "Berhasil"
    };
    addHistory(tx);

    if (currentPaymentPayload.sppCodes && currentPaymentPayload.sppCodes.length) {
      markSppPaid(currentPaymentPayload.sppCodes);
    }

    if (qrisTimer) clearInterval(qrisTimer);
    showToast("Pembayaran berhasil!", "success");
    openReceiptModal(tx);

    if (typeof window.onPaymentSuccess === "function") {
      window.onPaymentSuccess(tx);
    }
  }, 1100);
}

function closePaymentModal() {
  if (qrisTimer) clearInterval(qrisTimer);
  const modal = document.getElementById("paymentModal");
  if (modal) modal.classList.remove("open");
}

function openReceiptModal(tx) {
  let modal = document.getElementById("paymentModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "paymentModal";
    modal.className = "modal-backdrop";
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-box" id="receiptPrintArea">
      <div style="text-align:center;margin-bottom:18px;">
        <div style="width:54px;height:54px;border-radius:50%;background:rgba(5,150,105,0.15);color:var(--sb-success);display:inline-flex;align-items:center;justify-content:center;font-size:26px;margin-bottom:10px;">
          <i class="fa-solid fa-check"></i>
        </div>
        <h3 style="font-size:20px;font-weight:800;">Pembayaran Berhasil</h3>
        <div style="font-size:12px;color:var(--sb-text-muted);">${tx.date}</div>
      </div>
      <div style="border-top:1px dashed var(--sb-border);border-bottom:1px dashed var(--sb-border);padding:14px 0;font-size:13.5px;display:flex;flex-direction:column;gap:10px;margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--sb-text-muted);">No. Transaksi</span><strong>${tx.id}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--sb-text-muted);">Layanan</span><strong>${tx.category}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--sb-text-muted);">Detail</span><strong>${tx.title}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--sb-text-muted);">Ref / ID</span><strong>${tx.ref}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:var(--sb-text-muted);">Metode</span><strong>${tx.method}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:16px;color:var(--sb-primary);"><span>Total Bayar</span><strong>${formatRupiah(tx.amount)}</strong></div>
      </div>
      <div class="no-print" style="display:flex;gap:10px;">
        <button class="btn btn-outline" style="flex:1;" onclick="window.print()"><i class="fa-solid fa-print"></i> Cetak</button>
        <button class="btn btn-primary" style="flex:1;" onclick='downloadReceiptPDF(${JSON.stringify(tx)})'><i class="fa-solid fa-file-pdf"></i> PDF</button>
        <button class="btn btn-outline" onclick="closePaymentModal()">Tutup</button>
      </div>
    </div>
  `;
  modal.classList.add("open");
}

function downloadReceiptPDF(tx) {
  if (!window.jspdf) {
    showToast("Library jsPDF belum termuat", "error");
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFillColor(13, 148, 136); // Teal #0D9488
  doc.rect(0, 0, 210, 32, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text("SeaPay - Bukti Transaksi Resmi", 14, 20);
  doc.setTextColor(30, 30, 30);
  doc.setFontSize(12);
  let y = 50;
  [
    ["No. Transaksi", tx.id],
    ["Tanggal", tx.date],
    ["Kategori", tx.category],
    ["Detail", tx.title],
    ["ID / Referensi", tx.ref],
    ["Metode Bayar", tx.method],
    ["Status", tx.status],
    ["Total Bayar", formatRupiah(tx.amount)]
  ].forEach(([k, v]) => {
    doc.text(`${k}:`, 14, y);
    doc.text(String(v), 70, y);
    y += 10;
  });
  doc.save(`Struk-${tx.id}.pdf`);
}

document.addEventListener("DOMContentLoaded", initTheme);