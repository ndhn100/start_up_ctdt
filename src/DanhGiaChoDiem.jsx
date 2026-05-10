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



const CloTag = ({ label }) => (
  <span style={{ background: "#E3F0FF", color: "#005AE0", borderRadius: 10, padding: "1px 8px", fontSize: 10, fontWeight: 500, marginRight: 3, display: "inline-block" }}>{label}</span>
);

const phuongPhapRows = [
  { stt: 1, phuongPhap: "Thảo luận nhóm", tyTrong: "20%", cloPhanHoi: ["CLO1", "CLO2", "CLO3"] },
  { stt: 2, phuongPhap: "Bài thực hành", tyTrong: "30%", cloPhanHoi: ["CLO2", "CLO4", "CLO5"] },
];

const trongSoCLO = [
  { phuongPhap: "Thảo luận", tyTrong: "20%", hinhThuc: "Trình bày, phân tích tình huống", congCu: "", rows: [
    { clo: "CLO1", trongSo: "50%", layDu: "PI1.1" },
    { clo: "CLO2", trongSo: "30%", layDu: "PI1.2" },
    { clo: "CLO3", trongSo: "20%", layDu: "PI1.3" },
    { clo: "CLO7", trongSo: "20%", layDu: "PI9.1" },
  ]},
  { phuongPhap: "Bài thực hành", tyTrong: "30%", hinhThuc: "Bài tập thực hành cá nhân/nhóm", congCu: "Rubric", rows: [
    { clo: "CLO2", trongSo: "20%", layDu: "PI1.2" },
    { clo: "CLO4", trongSo: "40%", layDu: "PI6.1" },
    { clo: "CLO5", trongSo: "30%", layDu: "PI6.2" },
    { clo: "CLO7", trongSo: "10%", layDu: "PI9.1" },
    { clo: "CLO2", trongSo: "15%", layDu: "PI1.2" },
  ]},
  { phuongPhap: "Tiểu luận/Đồ án", tyTrong: "50 %", hinhThuc: "Tiểu luận/Đồ án", congCu: "Rubric", rows: [
    { clo: "CLO3", trongSo: "15%", layDu: "PI1.3" },
    { clo: "CLO5", trongSo: "30%", layDu: "PI6.2" },
    { clo: "CLO6", trongSo: "30%", layDu: "PI6.3" },
    { clo: "CLO7", trongSo: "10%", layDu: "PI9.1" },
  ]},
];

export default function DanhGiaChoDiem() {
  const [activeTab, setActiveTab] = useState("monhoc");
  const [activeMenu, setActiveMenu] = useState(2);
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
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>3. Đánh giá và cho điểm</span>
            <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "1px solid #005AE0", color: "#005AE0", fontSize: 12, padding: "4px 12px", borderRadius: 5, cursor: "pointer" }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* 1. Thang điểm */}
          <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 14 }}>1. Thang điểm</div>

          {/* 2. Kế hoạch */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>2. Kế hoạch và phương pháp đánh giá</div>

            {/* Điểm quá trình */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>• Điểm quá trình:</div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: "1.5px solid #ccc" }}>
                    <th style={thS}>STT</th>
                    <th style={thS}>Phương pháp đánh giá</th>
                    <th style={thS}>Tỷ trọng</th>
                    <th style={thS}>Chuẩn đầu ra học phần</th>
                    <th style={thS}>Thời điểm đánh giá</th>
                  </tr>
                </thead>
                <tbody>
                  {phuongPhapRows.map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={tdS}>{row.stt}</td>
                      <td style={tdS}>{row.phuongPhap}</td>
                      <td style={tdS}>{row.tyTrong}</td>
                      <td style={tdS}>
                        {row.cloPhanHoi.map((c, ci) => <CloTag key={ci} label={c} />)}
                        <ChevronDown size={10} />
                      </td>
                      <td style={tdS}>...</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button style={addBtnStyle}><PlusIcon /> Thêm mới</button>
              </div>
            </div>

            {/* Điểm cuối kỳ */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>• Điểm cuối kỳ:</div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: "1.5px solid #ccc" }}>
                    <th style={thS}>STT</th>
                    <th style={thS}>Phương pháp đánh giá</th>
                    <th style={thS}>Tỷ trọng</th>
                    <th style={thS}>Chuẩn đầu ra học phần</th>
                    <th style={thS}>Thời điểm đánh giá</th>
                  </tr>
                </thead>
                <tbody>
                  {phuongPhapRows.map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={tdS}>{row.stt}</td>
                      <td style={tdS}>{row.phuongPhap}</td>
                      <td style={tdS}>{row.tyTrong}</td>
                      <td style={tdS}>
                        {row.cloPhanHoi.map((c, ci) => <CloTag key={ci} label={c} />)}
                        <ChevronDown size={10} />
                      </td>
                      <td style={tdS}>...</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button style={addBtnStyle}><PlusIcon /> Thêm mới</button>
              </div>
            </div>
          </div>

          {/* 3. Trọng số CLO */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>3. Trọng số CLO và xác định CLO để lấy dữ liệu đo mức độ đạt PI</div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ borderCollapse: "collapse", fontSize: 11, width: "100%" }}>
                <thead>
                  <tr>
                    <th style={thS2} rowSpan={2}>Phương pháp đánh giá</th>
                    <th style={thS2} rowSpan={2}>Tỷ trọng thành phần điểm (%)</th>
                    <th style={thS2} rowSpan={2}>Hình thức đánh giá</th>
                    <th style={thS2} rowSpan={2}>Công cụ đánh giá</th>
                    <th style={thS2} rowSpan={2}>CLO</th>
                    <th style={thS2} rowSpan={2}>Trọng số CLO trong thành phần đánh giá (%)</th>
                    <th style={thS2} rowSpan={2}>Lấy dữ liệu đo lường mức độ đạt PLO/PI</th>
                  </tr>
                  <tr></tr>
                  <tr style={{ background: "#f5f5f5" }}>
                    {["(1)", "(2)", "(3)", "(4)", "(5)", "(6)", "(7)"].map((h, i) => (
                      <td key={i} style={{ ...tdS2, textAlign: "center", fontWeight: 600, color: "#555" }}>{h}</td>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {trongSoCLO.map((group, gi) =>
                    group.rows.map((row, ri) => (
                      <tr key={`${gi}-${ri}`} style={{ borderBottom: "1px solid #eee" }}>
                        {ri === 0 && <td rowSpan={group.rows.length} style={{ ...tdS2, fontWeight: 500, verticalAlign: "middle" }}>{group.phuongPhap}</td>}
                        {ri === 0 && <td rowSpan={group.rows.length} style={{ ...tdS2, textAlign: "center", verticalAlign: "middle" }}>{group.tyTrong}</td>}
                        {ri === 0 && <td rowSpan={group.rows.length} style={{ ...tdS2, verticalAlign: "middle" }}>{group.hinhThuc}</td>}
                        {ri === 0 && <td rowSpan={group.rows.length} style={{ ...tdS2, textAlign: "center", verticalAlign: "middle" }}>{group.congCu}</td>}
                        <td style={{ ...tdS2, textAlign: "center" }}>{row.clo}</td>
                        <td style={{ ...tdS2, textAlign: "center" }}>{row.trongSo}</td>
                        <td style={{ ...tdS2, textAlign: "center" }}>{row.layDu}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Rubric */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 10 }}>4. Rubric đánh giá</div>
            <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>• Rubric 1: Đánh giá ...</div>
            <table style={{ width: "60%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid #ccc" }}>
                  <th style={thS}>Tiêu chí</th>
                  <th style={thS}>Trọng số</th>
                  <th style={thS}>Tốt</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={tdS}>1</td>
                  <td style={tdS}>Thảo luận nhóm</td>
                  <td style={tdS}>20%</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #eee" }}>
                  <td style={tdS}>2</td>
                  <td style={tdS}>Bài thực hành</td>
                  <td style={tdS}>30%</td>
                </tr>
              </tbody>
            </table>
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button style={{ ...addBtnStyle, marginRight: 0 }}><PlusIcon /> Thêm tiêu chí</button>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button style={addBtnStyle}><PlusIcon /> Thêm mức đánh giá</button>
            </div>
            <div style={{ marginTop: 10 }}>
              <button style={addBtnStyle}><PlusIcon /> Thêm Rubric</button>
            </div>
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
  border: "1px solid #ddd", padding: "6px 10px", background: "#f5f5f5",
  fontWeight: 600, fontSize: 11, textAlign: "left", whiteSpace: "nowrap",
};
const tdS = {
  border: "1px solid #eee", padding: "6px 10px", fontSize: 12, verticalAlign: "middle",
};
const thS2 = {
  border: "1px solid #ddd", padding: "6px 8px", background: "#f5f5f5",
  fontWeight: 600, fontSize: 11, textAlign: "center",
};
const tdS2 = {
  border: "1px solid #eee", padding: "5px 8px", fontSize: 11, verticalAlign: "middle",
};
const addBtnStyle = {
  display: "inline-flex", alignItems: "center", gap: 5,
  background: "#005AE0", color: "#fff", border: "none",
  borderRadius: 5, padding: "5px 14px", fontSize: 12, cursor: "pointer", fontWeight: 500,
};
