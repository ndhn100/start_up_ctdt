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


const inputStyle = {
  border: "1px solid #ccc",
  borderRadius: 4,
  padding: "5px 10px",
  fontSize: 13,
  outline: "none",
  width: 220,
  height: 30,
  color: "#222",
};

const selectStyle = {
  border: "1px solid #ccc",
  borderRadius: 4,
  padding: "5px 10px",
  fontSize: 13,
  outline: "none",
  width: 220,
  height: 30,
  color: "#222",
  background: "#fff",
  appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 8px center",
  paddingRight: 28,
};

const labelStyle = {
  fontSize: 13,
  color: "#222",
  minWidth: 220,
};

const rowStyle = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginBottom: 14,
};

export default function ThongTinChung() {
  const [activeTab, setActiveTab] = useState("monhoc");
  const [activeMenu, setActiveMenu] = useState(0);

  const [navSearch, setNavSearch] = useState("");
  const [form, setForm] = useState({
    maHocPhan: "", tenViet: "", tenAnh: "",
    soTinChi: "", soGio: "",
    khoiKienThuc: "", tienQuyet: "", hocTruoc: "",
    ngonNgu: "", donVi: "",
    khoa: "", boMon: "", nganh: "",
  });

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; }
      body { overflow-x: hidden; }
      input:focus, select:focus { border-color: #005AE0 !important; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  return (
    <div style={{ background: "#EDEDED", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>

      {/* Navbar */}
      <div style={{
        background: "#fff", borderBottom: "1px solid #e0e0e0",
        padding: "0 28px", height: 58,
        display: "flex", alignItems: "center", gap: 16,
      }}>
        <span style={{ fontWeight: 700, fontSize: 20, color: "#111", marginRight: 8, letterSpacing: -0.5 }}>Logo</span>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "#F4F4F4", border: "1px solid #E0E0E0",
          borderRadius: 20, padding: "6px 14px", flex: 1, maxWidth: 320,
        }}>
          <span style={{ color: "#999" }}><SearchIcon /></span>
          <input value={navSearch} onChange={e => setNavSearch(e.target.value)} placeholder="Tìm kiếm"
            style={{ border: "none", background: "transparent", fontSize: 13, outline: "none", color: "#222", width: "100%" }} />
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", display: "flex", alignItems: "center" }}><GridIcon /></button>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", display: "flex", alignItems: "center" }}><BellIcon /></button>
          <div style={{
            width: 34, height: 34, borderRadius: "50%", background: GRADIENT,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 600, fontSize: 13,
          }}>R</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#222", display: "flex", alignItems: "center", gap: 4 }}>
              Rahmah <ChevronDown />
            </div>
            <div style={{ fontSize: 11, color: "#999" }}>Biên soạn</div>
          </div>
        </div>
      </div>

      {/* Taskbar */}
      <div style={{
        background: GRADIENT,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "0 28px", height: 44, gap: 4,
      }}>
        {[{ key: "trangchu", label: "Trang chủ" }, { key: "monhoc", label: "Môn học" }].map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
            color: "#fff",
            fontWeight: activeTab === tab.key ? 700 : 400,
            fontSize: activeTab === tab.key ? 15 : 13,
            padding: "0 22px", height: 44,
            background: activeTab === tab.key ? GRADIENT : "none",
            border: "none", borderRadius: 0, cursor: "pointer",
            display: "flex", alignItems: "center",
            filter: activeTab === tab.key ? "brightness(1.3)" : "none",
          }}>{tab.label}</button>
        ))}
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: "12px 28px", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#999" }}>
        <span style={{ color: "#005AE0", cursor: "pointer" }}>Trang chủ</span>
        <ChevronRight />
        <span style={{ color: "#005AE0", cursor: "pointer" }}>Đề cương chi tiết môn ...</span>
      </div>

      {/* Body */}
      <div style={{ display: "flex", gap: 0, padding: "0 28px 28px", alignItems: "flex-start" }}>

      <SidebarUnified />


        {/* Main Form */}
        <div style={{ flex: 1, background: "#fff", borderRadius: 8, border: "1px solid #e0e0e0", padding: "20px 24px" }}>

          {/* Section header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>1. Thông tin chung</span>
            <button style={{
              display: "flex", alignItems: "center", gap: 5,
              background: "none", border: "1px solid #005AE0",
              color: "#005AE0", fontSize: 12, padding: "4px 12px",
              borderRadius: 5, cursor: "pointer",
            }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* Fields */}
          {[
            { label: "Mã học phần:", key: "maHocPhan" },
            { label: "Tên học phần (tiếng Việt):", key: "tenViet" },
            { label: "Tên học phần (tiếng Anh): ...", key: "tenAnh" },
            { label: "Số tín chỉ:", key: "soTinChi" },
            { label: "Số giờ đối với các hoạt động học tập:", key: "soGio" },
          ].map(({ label, key }) => (
            <div key={key} style={rowStyle}>
              <span style={labelStyle}>• {label}</span>
              <input value={form[key]} onChange={set(key)} style={inputStyle} />
            </div>
          ))}

          {/* Table phân bố giờ */}
          <div style={{ margin: "16px 0 20px", overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 12 }}>
              <thead>
                <tr>
                  <th rowSpan={2} style={thStyle}>Phân bố các loại giờ</th>
                  <th style={thStyle}>Lý thuyết</th>
                  <th style={thStyle}>Thực hành</th>
                  <th style={thStyle}>Đồ án</th>
                  <th style={thStyle}>Đi thực tế, trải nghiệm</th>
                  <th style={thStyle}>Tự học, tự nghiên cứu</th>
                  <th style={thStyle}>Thi, kiểm tra</th>
                  <th style={thStyle}>Tổng</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Số giờ giảng dạy trực tiếp và e-Learning (75 giờ)", rows: [
                    { sub: "Trực tiếp tại phòng học", lt: 45, th: 30, tong: 75 },
                    { sub: "Trực tuyến Ms Team" },
                    { sub: "e-Learning (có hướng dẫn)" },
                    { sub: "Đi thực tế, trải nghiệm" },
                  ]},
                  { label: "Số giờ tự học và khác (125 giờ)", rows: [
                    { sub: "Tự học, tự nghiên cứu", thnc: 120, tong: 120 },
                    { sub: "Ôn thi, dự thi, kiểm tra", tkt: 5, tong: 5 },
                  ]},
                ].map((group, gi) =>
                  group.rows.map((row, ri) => (
                    <tr key={`${gi}-${ri}`}>
                      {ri === 0 && <td rowSpan={group.rows.length} style={{ ...tdStyle, fontWeight: 500, fontSize: 11 }}>{group.label}</td>}
                      <td style={tdStyle}>{row.sub}</td>
                      <td style={{ ...tdStyle, textAlign: "center" }}>{row.lt || ""}</td>
                      <td style={{ ...tdStyle, textAlign: "center" }}>{row.th || ""}</td>
                      <td style={{ ...tdStyle, textAlign: "center" }}></td>
                      <td style={{ ...tdStyle, textAlign: "center" }}></td>
                      <td style={{ ...tdStyle, textAlign: "center" }}>{row.thnc || ""}</td>
                      <td style={{ ...tdStyle, textAlign: "center" }}>{row.tkt || ""}</td>
                      <td style={{ ...tdStyle, textAlign: "center", fontWeight: row.tong ? 600 : 400 }}>{row.tong || ""}</td>
                    </tr>
                  ))
                )}
                <tr style={{ background: "#f0f0f0" }}>
                  <td style={{ ...tdStyle, fontWeight: 700 }} colSpan={2}>Tổng</td>
                  <td style={{ ...tdStyle, textAlign: "center", fontWeight: 700 }}>45</td>
                  <td style={{ ...tdStyle, textAlign: "center", fontWeight: 700 }}>30</td>
                  <td style={{ ...tdStyle, textAlign: "center" }}></td>
                  <td style={{ ...tdStyle, textAlign: "center" }}></td>
                  <td style={{ ...tdStyle, textAlign: "center", fontWeight: 700 }}>120</td>
                  <td style={{ ...tdStyle, textAlign: "center", fontWeight: 700 }}>5</td>
                  <td style={{ ...tdStyle, textAlign: "center", fontWeight: 700 }}>200</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* More fields */}
          <div style={rowStyle}>
            <span style={labelStyle}>• Học phần thuộc khối kiến thức:</span>
            <div style={{ position: "relative", width: 220 }}>
              <select value={form.khoiKienThuc} onChange={set("khoiKienThuc")} style={selectStyle}>
                <option value=""></option>
                <option>Đại cương</option>
                <option>Chuyên ngành</option>
                <option>Tự chọn</option>
              </select>
            </div>
          </div>

          {[
            { label: "Học phần tiên quyết:", key: "tienQuyet" },
            { label: "Học phần học trước, song hành:", key: "hocTruoc" },
            { label: "Ngôn ngữ:", key: "ngonNgu" },
            { label: "Đơn vị phụ trách:", key: "donVi" },
          ].map(({ label, key }) => (
            <div key={key} style={rowStyle}>
              <span style={labelStyle}>• {label}</span>
              <input value={form[key]} onChange={set(key)} style={inputStyle} />
            </div>
          ))}

          {/* Khoa & Bộ môn */}
          <div style={{ ...rowStyle, paddingLeft: 16 }}>
            <span style={labelStyle}>• Khoa và Bộ môn phụ trách biên soạn:</span>
            <select value={form.khoa} onChange={set("khoa")} style={{ ...selectStyle, width: 130, marginRight: 8 }}>
              <option value=""></option>
              <option>Khoa CNTT</option>
            </select>
            <select value={form.boMon} onChange={set("boMon")} style={{ ...selectStyle, width: 130 }}>
              <option value=""></option>
              <option>Bộ môn HTTT</option>
            </select>
          </div>

          <div style={{ ...rowStyle, paddingLeft: 16 }}>
            <span style={labelStyle}>• Học phần giảng dạy cho ngành:</span>
            <select value={form.nganh} onChange={set("nganh")} style={selectStyle}>
              <option value=""></option>
              <option>Công nghệ thông tin</option>
            </select>
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 24 }}>
            <button style={{
              display: "flex", alignItems: "center", gap: 6,
              background: "none", border: "none",
              color: "#005AE0", fontSize: 13, fontWeight: 600, cursor: "pointer",
            }}>
              Tiếp theo <ChevronRightCircle />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const thStyle = {
  border: "1px solid #ccc",
  padding: "6px 8px",
  background: "#f5f5f5",
  fontWeight: 600,
  fontSize: 11,
  textAlign: "center",
  whiteSpace: "nowrap",
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: "5px 8px",
  fontSize: 11,
  verticalAlign: "middle",
};
