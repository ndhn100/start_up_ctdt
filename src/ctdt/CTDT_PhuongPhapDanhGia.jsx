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

const tabs = [
  { key: "trangchu", label: "Trang chủ" },
  { key: "monhoc", label: "Môn học" },
  { key: "thanhvien", label: "Thành viên" },
];

const thS = {
  border: "1px solid #ddd", padding: "6px 8px", background: "#f5f5f5",
  fontWeight: 600, fontSize: 11, textAlign: "left", whiteSpace: "nowrap",
};
const tdS = {
  border: "1px solid #eee", padding: "5px 8px", fontSize: 11, verticalAlign: "middle",
};

// Table data from image 4
const matrixData = [
  {
    stt: 1, ma: "71POLE10013", ten: "Triết học Mác Lênin",
    soTC: 3, dongGop: "PLO1, PLO2, PLO5", phuongPhapGiangDay: "Thuyết giảng",
    boiThi: "X", baiThi: "", haiThi: "", thuatHanh: "", thuyetTrinh: "", doAn: "", tieuKiem: "", thiCuoiKy: "X", kienThuc: ""
  },
  {
    stt: 2, ma: "71POLE10022", ten: "Kinh tế chính trị Mác Lênin",
    soTC: 3, dongGop: "PLO1, PLO4, PLO5", phuongPhapGiangDay: "Thảo luận",
    boiThi: "X", baiThi: "", haiThi: "X", thuatHanh: "", thuyetTrinh: "", doAn: "", tieuKiem: "", thiCuoiKy: "", kienThuc: ""
  },
];

const ppDanhGiaCols = [
  "Bộ đề thi", "Bài thi", "Hải thảo", "Thực hành", "Thuyết trình", "Đồ án / tiểu luận", "Thi cuối kỳ", "Khác"
];

export default function CTDT_PhuongPhapDanhGia() {
  const [activeTab, setActiveTab] = useState("trangchu");
  const [activeMenu, setActiveMenu] = useState(3);
  const [navSearch, setNavSearch] = useState("");
  const [moTa, setMoTa] = useState("");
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
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>4. Phương pháp đánh giá</span>
            <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "1px solid #005AE0", color: "#005AE0", fontSize: 12, padding: "4px 12px", borderRadius: 5, cursor: "pointer" }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* 1. Mô tả các phương pháp đánh giá */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>1. Mô tả các phương pháp đánh giá chương trình đào tạo áp dụng</div>
            <textarea
              value={moTa}
              onChange={e => setMoTa(e.target.value)}
              style={{ width: "100%", height: 80, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 12, resize: "vertical", fontFamily: "'Segoe UI', sans-serif", color: "#222" }}
            />
          </div>

          {/* 2. Ma trận tương quan */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>2. Ma trận tương quan giữa học phần, phương pháp giảng dạy và đánh giá của các học phần trong CTĐT</div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ borderCollapse: "collapse", fontSize: 11, minWidth: 700 }}>
                <thead>
                  <tr>
                    <th style={thS} rowSpan={2}>TT</th>
                    <th style={thS} rowSpan={2}>Mã học phần</th>
                    <th style={thS} rowSpan={2}>Tên học phần</th>
                    <th style={thS} rowSpan={2}>Số tín chỉ</th>
                    <th style={thS} rowSpan={2}>Đóng góp cho PLO</th>
                    <th style={thS} rowSpan={2}>Phương pháp giảng dạy</th>
                    <th style={{ ...thS, textAlign: "center" }} colSpan={ppDanhGiaCols.length}>Phương pháp đánh giá</th>
                  </tr>
                  <tr>
                    {ppDanhGiaCols.map((col, i) => (
                      <th key={i} style={{ ...thS, fontWeight: 500, color: "#555", textAlign: "center", fontSize: 10 }}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrixData.map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.stt}</td>
                      <td style={tdS}>{row.ma}</td>
                      <td style={tdS}>{row.ten}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.soTC}</td>
                      <td style={tdS}>{row.dongGop}</td>
                      <td style={tdS}>{row.phuongPhapGiangDay}</td>
                      {/* PP đánh giá checkboxes */}
                      <td style={{ ...tdS, textAlign: "center" }}>{row.boiThi}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.baiThi}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.haiThi}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.thuatHanh}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.thuyetTrinh}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.doAn}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.thiCuoiKy}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.kienThuc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button onClick={() => navigate("/ctdt/de_cuong_chi_tiet")} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: "#005AE0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Tiếp theo <ChevronRightCircle />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
