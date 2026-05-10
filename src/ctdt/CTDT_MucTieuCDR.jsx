import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SidebarUnified from "../SidebarUnified";

const GRADIENT = "linear-gradient(90deg, #005AE0 0%, #00317A 100%)";

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const GridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
  </svg>
);
const ChevronDown = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const ChevronRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const ChevronRightCircle = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005AE0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="10 8 14 12 10 16"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const addBtnStyle = {
  display: "inline-flex", alignItems: "center", gap: 5,
  background: "#005AE0", color: "#fff", border: "none",
  borderRadius: 5, padding: "5px 14px", fontSize: 12, cursor: "pointer", fontWeight: 500,
};

// POS rows: Mục tiêu cụ thể (POs)
const initPORows = [
  { kyHieu: "PO1", noiDung: "Xây dựng các hệ thống thông tin hiện đại ..." },
  { kyHieu: "PO2", noiDung: "Quản lý tốt hệ thống thông tin ..." },
];

// PLO rows
const initPLOKienThuc = [
  { kyHieu: "PLO1", pis: ["PI 1.2"], noiDung: "Xây dựng các hệ thống thông tin hiện đại ..." },
];
const initPLOKyNang = [
  { kyHieu: "PLO1", pis: ["PI 1.2"], noiDung: "Quản lý tốt hệ thống thông tin ..." },
];
const initPLONangLuc = [
  { kyHieu: "PLO1", pis: ["PI 1.2"], noiDung: "Xây dựng các hệ thống thông tin hiện đại ..." },
];

const PLOTable = ({ rows, onAddPLO, onAddPI }) => (
  <div style={{ marginBottom: 12 }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
      <thead>
        <tr style={{ borderBottom: "1.5px solid #ccc" }}>
          <th style={thS}>Chuẩn đầu ra (PLOs)</th>
          <th style={thS}>PIs</th>
          <th style={thS}>Nội dung</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ ...tdS, color: "#005AE0", fontWeight: 500 }}>{row.kyHieu}</td>
            <td style={{ ...tdS }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center" }}>
                {row.pis.map((pi, j) => (
                  <span key={j} style={{ fontSize: 11, color: "#444" }}>{pi}</span>
                ))}
                <button onClick={onAddPI} style={{ ...addBtnStyle, padding: "3px 10px", fontSize: 11 }}>
                  <PlusIcon /> Thêm PI
                </button>
              </div>
            </td>
            <td style={{ ...tdS, color: "#444" }}>{row.noiDung}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <div style={{ marginTop: 8 }}>
      <button onClick={onAddPLO} style={addBtnStyle}><PlusIcon /> Thêm PLO</button>
    </div>
  </div>
);

const thS = {
  border: "1px solid #ddd", padding: "6px 8px", background: "#f5f5f5",
  fontWeight: 600, fontSize: 11, textAlign: "left", whiteSpace: "nowrap",
};
const tdS = {
  border: "1px solid #eee", padding: "5px 8px", fontSize: 11, verticalAlign: "middle",
};

const tabs = [
  { key: "trangchu", label: "Trang chủ" },
  { key: "monhoc", label: "Môn học" },
  { key: "thanhvien", label: "Thành viên" },
];

export default function CTDT_MucTieuCDR() {
  const [activeTab, setActiveTab] = useState("trangchu");
  const [activeMenu, setActiveMenu] = useState(1);
  const [navSearch, setNavSearch] = useState("");
  const [mucTieuChung, setMucTieuChung] = useState("");
  const [poRows, setPORows] = useState(initPORows);
  const [ploKT, setPloKT] = useState(initPLOKienThuc);
  const [ploKN, setPloKN] = useState(initPLOKyNang);
  const [ploNL, setPloNL] = useState(initPLONangLuc);
  const navigate = useNavigate();

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; }
      body { overflow-x: hidden; }
      textarea:focus { border-color: #005AE0 !important; outline: none; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{ background: "#EDEDED", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Navbar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e0e0e0", padding: "0 28px", height: 58, display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontWeight: 700, fontSize: 20, color: "#111", marginRight: 8, letterSpacing: -0.5 }}>Logo</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#F4F4F4", border: "1px solid #E0E0E0", borderRadius: 20, padding: "6px 14px", flex: 1, maxWidth: 320 }}>
          <span style={{ color: "#999" }}><SearchIcon /></span>
          <input value={navSearch} onChange={e => setNavSearch(e.target.value)} placeholder="Tìm kiếm" style={{ border: "none", background: "transparent", fontSize: 13, outline: "none", color: "#222", width: "100%" }} />
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", display: "flex" }}><GridIcon /></button>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", display: "flex" }}><BellIcon /></button>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: GRADIENT, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: 13 }}>R</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#222", display: "flex", alignItems: "center", gap: 4 }}>Rahmah <ChevronDown /></div>
            <div style={{ fontSize: 11, color: "#999" }}>Quản lý</div>
          </div>
        </div>
      </div>

      {/* Taskbar */}
      <div style={{ background: GRADIENT, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 28px", height: 44, gap: 4 }}>
        {tabs.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
            color: "#fff", fontWeight: activeTab === tab.key ? 700 : 400, fontSize: activeTab === tab.key ? 15 : 13,
            padding: "0 22px", height: 44, background: activeTab === tab.key ? "rgba(255,255,255,0.18)" : "none",
            border: "none", borderRadius: 0, cursor: "pointer", display: "flex", alignItems: "center",
          }}>{tab.label}</button>
        ))}
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: "12px 28px", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#999" }}>
        <span style={{ color: "#005AE0", cursor: "pointer" }}>Trang chủ</span>
        <ChevronRight />
        <span style={{ color: "#444" }}>Chương trình đào tạo</span>
      </div>

      {/* Body */}
      <div style={{ display: "flex", padding: "0 28px 28px", alignItems: "flex-start" }}>
        <SidebarUnified />

        {/* Main */}
        <div style={{ flex: 1, background: "#fff", borderRadius: 8, border: "1px solid #e0e0e0", padding: "20px 24px" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>2. Mục tiêu & Chuẩn đầu ra</span>
            <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "1px solid #005AE0", color: "#005AE0", fontSize: 12, padding: "4px 12px", borderRadius: 5, cursor: "pointer" }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* 1. Mục tiêu */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>1. Mục tiêu</div>

            {/* a. Mục tiêu chung */}
            <div style={{ fontSize: 12, color: "#333", marginBottom: 6 }}>a. Mục tiêu chung</div>
            <textarea
              value={mucTieuChung}
              onChange={e => setMucTieuChung(e.target.value)}
              style={{ width: "100%", height: 70, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 12, resize: "vertical", fontFamily: "'Segoe UI', sans-serif", color: "#222", marginBottom: 14 }}
            />

            {/* b. Mục tiêu cụ thể */}
            <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>b. Mục tiêu cụ thể</div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid #ccc" }}>
                  <th style={thS}>Mục tiêu cụ thể (POs)</th>
                  <th style={thS}>Nội dung</th>
                </tr>
              </thead>
              <tbody>
                {poRows.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ ...tdS, color: "#005AE0", fontWeight: 500, whiteSpace: "nowrap" }}>{row.kyHieu}</td>
                    <td style={{ ...tdS, color: "#444" }}>{row.noiDung}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 8 }}>
              <button style={addBtnStyle} onClick={() => setPORows(r => [...r, { kyHieu: `PO${r.length + 1}`, noiDung: "" }])}>
                <PlusIcon /> Thêm PO
              </button>
            </div>
          </div>

          {/* 2. Chuẩn đầu ra */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>2. Chuẩn đầu ra</div>

            {/* a. Kiến thức */}
            <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>a. Kiến thức</div>
            <PLOTable
              rows={ploKT}
              onAddPLO={() => setPloKT(r => [...r, { kyHieu: `PLO${r.length + 1}`, pis: [], noiDung: "" }])}
              onAddPI={() => {}}
            />

            {/* b. Kỹ năng */}
            <div style={{ fontSize: 12, color: "#333", marginBottom: 8, marginTop: 10 }}>b. Kỹ năng</div>
            <PLOTable
              rows={ploKN}
              onAddPLO={() => setPloKN(r => [...r, { kyHieu: `PLO${r.length + 1}`, pis: [], noiDung: "" }])}
              onAddPI={() => {}}
            />

            {/* c. Năng lực tự chủ và trách nhiệm */}
            <div style={{ fontSize: 12, color: "#333", marginBottom: 8, marginTop: 10 }}>c. Năng lực tự chủ và trách nhiệm</div>
            <PLOTable
              rows={ploNL}
              onAddPLO={() => setPloNL(r => [...r, { kyHieu: `PLO${r.length + 1}`, pis: [], noiDung: "" }])}
              onAddPI={() => {}}
            />
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button onClick={() => navigate("/ctdt/cau_truc_chuong_trinh")} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: "#005AE0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Tiếp theo <ChevronRightCircle />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
