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
const PlusIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);


const CloSelect = ({ value }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 11, color: "#005AE0", cursor: "pointer" }}>
    {value} <ChevronDown size={10} />
  </span>
);

export default function NoiDungChiTiet() {
  const [activeTab, setActiveTab] = useState("monhoc");
  const [activeMenu, setActiveMenu] = useState(4);
  const [navSearch, setNavSearch] = useState("");

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; }
      body { overflow-x: hidden; }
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
      <div style={{ display: "flex", padding: "0 28px 28px", alignItems: "flex-start" }}>
        <SidebarUnified />

        {/* Main */}
        <div style={{ flex: 1, background: "#fff", borderRadius: 8, border: "1px solid #e0e0e0", padding: "20px 24px" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <span style={{ fontWeight: 700, fontSize: 14, color: "#111" }}>5. Nội dung chi tiết của học phần, phương pháp giảng dạy, phương pháp đánh giá, tiến độ và hoạt động dạy – học</span>
            <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "1px solid #005AE0", color: "#005AE0", fontSize: 12, padding: "4px 12px", borderRadius: 5, cursor: "pointer", flexShrink: 0, marginLeft: 12 }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* Table */}
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", fontSize: 11, width: "100%" }}>
              <thead>
                <tr>
                  <th style={thS} rowSpan={2}>Tuần/Buổi</th>
                  <th style={thS} rowSpan={2}>Nội dung</th>
                  <th style={{ ...thS, textAlign: "center" }} colSpan={5}>Số giờ thiết kế</th>
                  <th style={thS} rowSpan={2}>Số giờ tự học</th>
                  <th style={thS} rowSpan={2}>Đóng góp cho CLOs</th>
                </tr>
                <tr>
                  {["Tổng", "LT", "TH/BA", "TT", "eLearning"].map((h, i) => (
                    <th key={i} style={{ ...thS, textAlign: "center", fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Chương 1 group header */}
                <tr style={{ background: "#f9f9f9" }}>
                  <td rowSpan={8} style={{ ...tdS, fontWeight: 600, verticalAlign: "top", paddingTop: 8 }}>
                    Tuần 1<br />(Buổi 1 – 2)
                  </td>
                  <td style={{ ...tdS, fontWeight: 600 }}>
                    Chương 1. Tổng quan Hệ thống thông tin quản lý và tư duy dữ liệu
                  </td>
                  <td style={{ ...tdS, textAlign: "center" }}>18</td>
                  <td style={{ ...tdS, textAlign: "center" }}>5</td>
                  <td style={{ ...tdS, textAlign: "center" }}>1</td>
                  <td style={{ ...tdS, textAlign: "center" }}></td>
                  <td style={{ ...tdS, textAlign: "center" }}>15</td>
                  <td style={{ ...tdS, textAlign: "center" }}></td>
                  <td style={{ ...tdS, textAlign: "center" }}></td>
                </tr>
                <tr>
                  <td style={{ ...tdS, paddingLeft: 16 }}>
                    <div style={{ marginBottom: 4 }}>1.1. Định hướng – Tổng tin – Tri thức – Trí tuệ (DIKW)</div>
                  </td>
                  <td style={{ ...tdS, textAlign: "center" }}>6</td>
                  <td style={{ ...tdS, textAlign: "center" }}>5</td>
                  <td style={{ ...tdS, textAlign: "center" }}>1</td>
                  <td style={{ ...tdS, textAlign: "center" }}></td>
                  <td style={{ ...tdS, textAlign: "center" }}></td>
                  <td style={{ ...tdS, textAlign: "center" }}></td>
                  <td style={{ ...tdS, textAlign: "center" }}></td>
                </tr>
                <tr>
                  <td style={{ ...tdS, paddingLeft: 16 }}>1.2. Hệ thống thông tin quản lý trong tổ chức doanh nghiệp</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td><td style={tdS}></td>
                </tr>
                <tr>
                  <td style={{ ...tdS, fontWeight: 500 }}>A. Nội dung sinh viên tự học: 1 – 2 tuần [1]</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={{ ...tdS, textAlign: "center" }}>12</td>
                  <td style={{ ...tdS, textAlign: "center" }}>12</td>
                  <td style={{ ...tdS }}>
                    <CloSelect value="CLO1" />
                  </td>
                </tr>
                <tr>
                  <td style={{ ...tdS, paddingLeft: 16 }}>C. Phương pháp giảng dạy:</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td><td style={tdS}></td>
                </tr>
                <tr>
                  <td style={{ ...tdS, paddingLeft: 24, color: "#444" }}>– Thuyết giảng, trình chiếu, viết bảng</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td><td style={tdS}></td>
                </tr>
                <tr>
                  <td style={{ ...tdS, fontWeight: 500 }}>D. Đánh giá kết quả học tập:</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td><td style={tdS}></td>
                </tr>
                <tr>
                  <td style={{ ...tdS, paddingLeft: 24, color: "#444" }}>– Nắm được các khái niệm và nội hàm về IS</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td><td style={tdS}></td>
                </tr>

                {/* Chương … row */}
                <tr style={{ background: "#f9f9f9" }}>
                  <td rowSpan={4} style={{ ...tdS, fontWeight: 600, verticalAlign: "top", paddingTop: 8 }}>
                    Tuần ...(Buổi ...)
                  </td>
                  <td style={{ ...tdS, fontWeight: 600 }}>Chương ...</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td><td style={tdS}></td>
                </tr>
                <tr>
                  <td style={{ ...tdS, fontWeight: 500 }}>B. Nội dung sinh viên tự học:</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td><td style={tdS}></td>
                </tr>
                <tr>
                  <td style={{ ...tdS, paddingLeft: 16 }}>C. Phương pháp giảng dạy:</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td>
                  <td style={{ ...tdS }}>
                    <CloSelect value="CLO" />
                  </td>
                </tr>
                <tr>
                  <td style={{ ...tdS, paddingLeft: 16 }}>D. Đánh giá kết quả học tập:</td>
                  <td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td><td style={tdS}></td>
                  <td style={tdS}></td><td style={tdS}></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ marginBottom: 24 }}>
            <button style={addBtnStyle}><PlusIcon /> Thêm nội dung</button>
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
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
  border: "1px solid #ddd", padding: "6px 8px", background: "#f5f5f5",
  fontWeight: 600, fontSize: 11, textAlign: "left", whiteSpace: "nowrap",
};
const tdS = {
  border: "1px solid #eee", padding: "5px 8px", fontSize: 11, verticalAlign: "middle",
};
const addBtnStyle = {
  display: "inline-flex", alignItems: "center", gap: 5,
  background: "#005AE0", color: "#fff", border: "none",
  borderRadius: 5, padding: "5px 14px", fontSize: 12, cursor: "pointer", fontWeight: 500,
};
