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



const giangVienRows = [
  { stt: 1, hoVaTen: "Thảo luận nhóm", hocHam: "20%", diaChi: "20%", dienThoai: "...", email: "...", trangWeb: "...", cachLienLac: "..." },
  { stt: 2, hoVaTen: "Bài thực hành", hocHam: "30%", diaChi: "30%", dienThoai: "...", email: "...", trangWeb: "...", cachLienLac: "..." },
];

export default function Khac() {
  const [activeTab, setActiveTab] = useState("monhoc");
  const [activeMenu, setActiveMenu] = useState(5);
  const [navSearch, setNavSearch] = useState("");
  const [yeuCau, setYeuCau] = useState("");
  const [nhiemVu, setNhiemVu] = useState("");
  const [namHocBienSoan, setNamHocBienSoan] = useState("2025 – 2026");
  const [namHocChinhSua, setNamHocChinhSua] = useState("2025 – 2026");
  const [khongCo, setKhongCo] = useState("Không có");

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; }
      body { overflow-x: hidden; }
      textarea:focus, select:focus { border-color: #005AE0 !important; outline: none; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const GiangVienTable = ({ rows }) => (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
      <thead>
        <tr style={{ borderBottom: "1.5px solid #ccc" }}>
          {["STT","Họ và tên","Học hàm, học vị","Địa chỉ cơ quan","Điện thoại liên hệ","Email","Trang web","Cách liên lạc"].map((h,i) => (
            <th key={i} style={thS}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
            <td style={tdS}>{row.stt}</td>
            <td style={tdS}>{row.hoVaTen}</td>
            <td style={tdS}>{row.hocHam}</td>
            <td style={tdS}>{row.diaChi}</td>
            <td style={tdS}>{row.dienThoai}</td>
            <td style={tdS}>{row.email}</td>
            <td style={tdS}>{row.trangWeb}</td>
            <td style={tdS}>{row.cachLienLac}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const SelectDropdown = ({ value, onChange }) => (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        border: "1px solid #ccc", borderRadius: 4, padding: "3px 24px 3px 8px",
        fontSize: 12, outline: "none", color: "#222", background: "#fff",
        appearance: "none", cursor: "pointer",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat", backgroundPosition: "right 6px center",
      }}
    >
      <option>2025 – 2026</option>
      <option>2024 – 2025</option>
      <option>2023 – 2024</option>
    </select>
  );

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
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>6. Khác</span>
            <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "1px solid #005AE0", color: "#005AE0", fontSize: 12, padding: "4px 12px", borderRadius: 5, cursor: "pointer" }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* 1. Yêu cầu */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 8 }}>1. Yêu cầu của giảng viên đối với học phần</div>
            <textarea
              value={yeuCau}
              onChange={e => setYeuCau(e.target.value)}
              style={{ width: "100%", height: 80, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 13, resize: "vertical", fontFamily: "'Segoe UI', sans-serif" }}
            />
          </div>

          {/* 2. Nhiệm vụ */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 8 }}>2. Nhiệm vụ của sinh viên</div>
            <textarea
              value={nhiemVu}
              onChange={e => setNhiemVu(e.target.value)}
              style={{ width: "100%", height: 80, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 13, resize: "vertical", fontFamily: "'Segoe UI', sans-serif" }}
            />
          </div>

          {/* 3. Biên soạn */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 12 }}>3. Biên soạn và cập nhật đề cương chi tiết</div>

            <div style={{ fontSize: 12, color: "#333", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <span>• Đề cương được biên soạn lần đầu vào năm học:</span>
              <SelectDropdown value={namHocBienSoan} onChange={setNamHocBienSoan} />
            </div>

            <div style={{ fontSize: 12, color: "#333", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <span>• Số lần chỉnh sửa, cập nhật:</span>
              <span style={{ border: "1px solid #ccc", borderRadius: 4, padding: "2px 10px", fontSize: 12, color: "#222", background: "#f9f9f9" }}>0 lần</span>
            </div>

            <div style={{ fontSize: 12, color: "#333", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <span>• Đề cương được chỉnh sửa lần ... năm học:</span>
              <SelectDropdown value={namHocChinhSua} onChange={setNamHocChinhSua} />
            </div>

            <div style={{ fontSize: 12, color: "#333", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <span>• Nội dung được chỉnh sửa, cập nhật, thay đổi ở lần gần nhất:</span>
              <span style={{ border: "1px solid #ccc", borderRadius: 4, padding: "2px 10px", fontSize: 12, color: "#C06000", background: "#FFF8F0" }}>Không có</span>
            </div>

            {/* Table chỉnh sửa */}
            <table style={{ borderCollapse: "collapse", fontSize: 11, width: "60%" }}>
              <thead>
                <tr>
                  <th style={thS}>Chương/Mục</th>
                  <th style={thS}>Nội dung hiện tại</th>
                  <th style={thS}>Nội dung được cập nhật</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...tdS, height: 30 }}></td>
                  <td style={tdS}></td>
                  <td style={tdS}></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4. Thông tin giảng viên */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#111", marginBottom: 12 }}>4. Thông tin giảng viên, trợ giảng phụ trách học phần</div>

            {/* Giảng viên chính */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>• Giảng viên chính:</div>
              <GiangVienTable rows={giangVienRows} />
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button style={addBtnStyle}><PlusIcon /> Thêm mới</button>
              </div>
            </div>

            {/* Giảng viên dự phòng */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>• Giảng viên dự phòng (nếu có):</div>
              <GiangVienTable rows={giangVienRows} />
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button style={addBtnStyle}><PlusIcon /> Thêm mới</button>
              </div>
            </div>

            {/* Phụ giảng */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>• Phụ giảng/Trợ giảng (đối với giảng viên):</div>
              <GiangVienTable rows={giangVienRows} />
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button style={addBtnStyle}><PlusIcon /> Thêm mới</button>
              </div>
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
