import { useState, useEffect } from "react";
import SidebarUnified from "./SidebarUnified";   // thay vì Sidebar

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
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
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



const cloData = [
  { nhom: "Kiến thức", nhomColor: "#E3F0FF", nhomTextColor: "#005AE0", kyHieu: "CLO1", noiDung: "Xây dựng các hệ thống thông tin hiện đại ..." },
  { nhom: "Kỹ năng", nhomColor: "#FFF3E0", nhomTextColor: "#C06000", kyHieu: "CLO2", noiDung: "Quản lý tốt hệ thống thông tin ..." },
];

const ploHeaders = [
  { main: "PLO2", subs: ["PI 2.3"] },
  { main: "PLO3", subs: ["PI 3.2", "PI 3.4"] },
  { main: "PLO5", subs: ["PI 5.1"] },
  { main: "PLO6", subs: ["PI 6.1", "PI 6.2"] },
  { main: "PLO7", subs: ["PI 7.1", "PI 7.2"] },
  { main: "PLO8", subs: ["PI 8.2"] },
  { main: "PLO9", subs: ["PI9.1"] },
];

// CLO x PI matrix values
const matrixData = {
  CLO1: { "PI 3.4": "I" },
  CLO2: { "PI 5.1": "M" },
  CLO3: { "PI 7.2": "I", "PI 8.2": "M" },
  CLO4: { "PI 6.1": "R", "PI 6.2": "M" },
  CLO5: { "PI 2.3": "I", "PI 5.1": "R" },
  CLO6: { "PI 8.2": "I", "PI9.1": "I" },
};

export default function MucTieuCDR() {
  const [activeTab, setActiveTab] = useState("monhoc");
  const [activeMenu, setActiveMenu] = useState(1);
  const [navSearch, setNavSearch] = useState("");
  const [mucTieu, setMucTieu] = useState("");
  const [moTa, setMoTa] = useState("");

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; }
      body { overflow-x: hidden; }
      input:focus, select:focus, textarea:focus { border-color: #005AE0 !important; outline: none; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const allPIs = ploHeaders.flatMap(p => p.subs);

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
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", display: "flex", alignItems: "center" }}><GridIcon /></button>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", display: "flex", alignItems: "center" }}><BellIcon /></button>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: GRADIENT, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: 13 }}>R</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#222", display: "flex", alignItems: "center", gap: 4 }}>Rahmah <ChevronDown /></div>
            <div style={{ fontSize: 11, color: "#999" }}>Biên soạn</div>
          </div>
        </div>
      </div>

      {/* Taskbar */}
      <div style={{ background: GRADIENT, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 28px", height: 44, gap: 4 }}>
        {[{ key: "trangchu", label: "Trang chủ" }, { key: "monhoc", label: "Môn học" }].map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
            color: "#fff", fontWeight: activeTab === tab.key ? 700 : 400, fontSize: activeTab === tab.key ? 15 : 13,
            padding: "0 22px", height: 44, background: activeTab === tab.key ? GRADIENT : "none",
            border: "none", borderRadius: 0, cursor: "pointer", display: "flex", alignItems: "center",
            filter: activeTab === tab.key ? "brightness(1.3)" : "none",
          }}>{tab.label}</button>
        ))}
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: "12px 28px", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#999" }}>
        <span style={{ color: "#005AE0", cursor: "pointer" }}>Trang chủ</span>
        <ChevronRight />
        <span style={{ color: "#444" }}>Đề cương chi tiết</span>
      </div>

      {/* Body */}
      <div style={{ display: "flex", gap: 0, padding: "0 28px 28px", alignItems: "flex-start" }}>
      <SidebarUnified />

        {/* Main */}
        <div style={{ flex: 1, background: "#fff", borderRadius: 8, border: "1px solid #e0e0e0", padding: "20px 24px" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>2. Mục tiêu và Chuẩn đầu ra</span>
            <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "1px solid #005AE0", color: "#005AE0", fontSize: 12, padding: "4px 12px", borderRadius: 5, cursor: "pointer" }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* 1. Mục tiêu */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 8 }}>1. Mục tiêu</div>
            <textarea
              value={mucTieu}
              onChange={e => setMucTieu(e.target.value)}
              style={{ width: "100%", height: 80, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 13, resize: "vertical", fontFamily: "'Segoe UI', sans-serif", color: "#222" }}
            />
          </div>

          {/* 2. Chuẩn đầu ra */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>2. Chuẩn đầu ra</div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid #ccc" }}>
                  <th style={thS}>Nhóm</th>
                  <th style={thS}>Ký hiệu (CLOs)</th>
                  <th style={thS}>Nội dung</th>
                </tr>
              </thead>
              <tbody>
                {cloData.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ ...tdS, padding: "8px 10px" }}>
                      <span style={{ background: row.nhomColor, color: row.nhomTextColor, borderRadius: 12, padding: "2px 10px", fontSize: 11, fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 4 }}>
                        {row.nhom} <ChevronDown size={10} />
                      </span>
                    </td>
                    <td style={{ ...tdS, fontWeight: 500, color: "#222" }}>{row.kyHieu}</td>
                    <td style={{ ...tdS, color: "#444" }}>{row.noiDung}</td>
                  </tr>
                ))}
                {/* Năng lực tự chủ row */}
                <tr>
                  <td style={{ ...tdS, padding: "8px 10px" }}>
                    <span style={{ background: "#E8F5E9", color: "#2E7D32", borderRadius: 12, padding: "2px 10px", fontSize: 11, fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 4 }}>
                      Năng lực tự chủ và trách nhiệm <ChevronDown size={10} />
                    </span>
                  </td>
                  <td style={tdS}></td>
                  <td style={tdS}></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3. Ma trận đóng góp */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>3. Ma trận đóng góp của CLO để đạt PLO/PI</div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ borderCollapse: "collapse", fontSize: 11, minWidth: 600 }}>
                <thead>
                  <tr>
                    <th rowSpan={2} style={{ ...thS, minWidth: 50 }}>CLO \ PLO</th>
                    {ploHeaders.map((p, i) => (
                      <th key={i} colSpan={p.subs.length} style={{ ...thS, textAlign: "center" }}>{p.main}</th>
                    ))}
                  </tr>
                  <tr>
                    {ploHeaders.flatMap((p, i) =>
                      p.subs.map((sub, j) => (
                        <th key={`${i}-${j}`} style={{ ...thS, fontWeight: 400, color: "#555" }}>{sub}</th>
                      ))
                    )}
                  </tr>
                </thead>
                <tbody>
                  {["CLO1","CLO2","CLO3","CLO4","CLO5","CLO6"].map((clo, ci) => (
                    <tr key={ci}>
                      <td style={{ ...tdS, fontWeight: 600, color: "#005AE0", textAlign: "center" }}>{clo}</td>
                      {allPIs.map((pi, pi_i) => (
                        <td key={pi_i} style={{ ...tdS, textAlign: "center", fontWeight: 600, color: "#222" }}>
                          {matrixData[clo]?.[pi] || ""}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Mô tả vắn tắt */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 8 }}>4. Mô tả vắn tắt học phần</div>
            <textarea
              value={moTa}
              onChange={e => setMoTa(e.target.value)}
              style={{ width: "100%", height: 80, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 13, resize: "vertical", fontFamily: "'Segoe UI', sans-serif", color: "#222" }}
            />
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
            <button style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: "#005AE0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Tiếp theo <ChevronRightCircle />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const thS = {
  border: "1px solid #ddd", padding: "6px 10px", background: "#f5f5f5",
  fontWeight: 600, fontSize: 11, textAlign: "left", whiteSpace: "nowrap",
};
const tdS = {
  border: "1px solid #eee", padding: "6px 10px", fontSize: 12, verticalAlign: "middle",
};
