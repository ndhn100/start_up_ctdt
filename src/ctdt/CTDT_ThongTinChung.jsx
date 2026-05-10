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

const inputSt = {
  border: "1px solid #ccc", borderRadius: 4, padding: "4px 8px",
  fontSize: 12, outline: "none", color: "#222", background: "#fff",
  height: 26, width: 220,
};
const selectSt = {
  border: "1px solid #ccc", borderRadius: 4, padding: "4px 24px 4px 8px",
  fontSize: 12, outline: "none", color: "#222", background: "#fff",
  appearance: "none", height: 26, width: 220,
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat", backgroundPosition: "right 6px center",
};
const rowSt = { display: "flex", alignItems: "center", gap: 10, marginBottom: 10 };
const labelSt = { fontSize: 12, color: "#222", minWidth: 210 };

export default function CTDT_ThongTinChung() {
  const [activeTab, setActiveTab] = useState("trangchu");
  const [activeMenu, setActiveMenu] = useState(0);
  const [navSearch, setNavSearch] = useState("");
  const [chuyenNganh, setChuyenNganh] = useState("");
  const [chuyenNganhList, setChuyenNganhList] = useState([]);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    maCTDT: "", tenViet: "", tenAnh: "",
    trinhDo: "", donVi: "", nganhDaoTao: "",
    maNganh: "", khoiNganh: "", loaiHinh: "",
    thoiGian: "", ngonNgu: "", vanBang: "",
    khoaQuanLy: "",
  });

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

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const addChuyenNganh = () => {
    if (chuyenNganh.trim()) {
      setChuyenNganhList(l => [...l, chuyenNganh.trim()]);
      setChuyenNganh("");
    }
  };

  const tabs = [
    { key: "trangchu", label: "Trang chủ" },
    { key: "monhoc", label: "Môn học" },
    { key: "thanhvien", label: "Thành viên" },
  ];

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
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>1. Thông tin chung</span>
            <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "1px solid #005AE0", color: "#005AE0", fontSize: 12, padding: "4px 12px", borderRadius: 5, cursor: "pointer" }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* Fields */}
          {[
            { label: "• Mã chương trình đào tạo:", key: "maCTDT", type: "input" },
            { label: "• Tên chương trình đào tạo (tiếng Việt):", key: "tenViet", type: "input" },
            { label: "• Tên chương trình đào tạo (tiếng Anh):", key: "tenAnh", type: "input" },
          ].map(({ label, key }) => (
            <div key={key} style={rowSt}>
              <span style={labelSt}>{label}</span>
              <input value={form[key]} onChange={set(key)} style={inputSt} />
            </div>
          ))}

          {/* Trình độ đào tạo - select */}
          <div style={rowSt}>
            <span style={labelSt}>• Trình độ đào tạo:</span>
            <select value={form.trinhDo} onChange={set("trinhDo")} style={selectSt}>
              <option value=""></option>
              <option>Đại học</option>
              <option>Thạc sĩ</option>
              <option>Tiến sĩ</option>
            </select>
          </div>

          {/* Đơn vị đào tạo */}
          <div style={rowSt}>
            <span style={labelSt}>• Đơn vị đào tạo:</span>
            <input value={form.donVi} onChange={set("donVi")} style={inputSt} />
          </div>

          {/* Ngành đào tạo */}
          <div style={rowSt}>
            <span style={labelSt}>• Ngành đào tạo:</span>
            <input value={form.nganhDaoTao} onChange={set("nganhDaoTao")} style={inputSt} />
          </div>

          {/* Mã ngành đào tạo - select */}
          <div style={rowSt}>
            <span style={labelSt}>• Mã ngành đào tạo:</span>
            <select value={form.maNganh} onChange={set("maNganh")} style={selectSt}>
              <option value=""></option>
              <option>7480201</option>
              <option>7480202</option>
            </select>
          </div>

          {/* Khối ngành - select */}
          <div style={rowSt}>
            <span style={labelSt}>• Khối ngành:</span>
            <select value={form.khoiNganh} onChange={set("khoiNganh")} style={selectSt}>
              <option value=""></option>
              <option>Kỹ thuật – Công nghệ</option>
              <option>Kinh tế – Quản trị</option>
            </select>
          </div>

          {/* Loại hình đào tạo - select */}
          <div style={rowSt}>
            <span style={labelSt}>• Loại hình đào tạo:</span>
            <select value={form.loaiHinh} onChange={set("loaiHinh")} style={selectSt}>
              <option value=""></option>
              <option>Chính quy</option>
              <option>Vừa học vừa làm</option>
            </select>
          </div>

          {/* Thời gian đào tạo */}
          <div style={rowSt}>
            <span style={labelSt}>• Thời gian đào tạo:</span>
            <input value={form.thoiGian} onChange={set("thoiGian")} style={inputSt} />
          </div>

          {/* Ngôn ngữ đào tạo */}
          <div style={rowSt}>
            <span style={labelSt}>• Ngôn ngữ đào tạo:</span>
            <input value={form.ngonNgu} onChange={set("ngonNgu")} style={inputSt} />
          </div>

          {/* Văn bằng tốt nghiệp */}
          <div style={rowSt}>
            <span style={labelSt}>• Văn bằng tốt nghiệp:</span>
            <input value={form.vanBang} onChange={set("vanBang")} style={inputSt} />
          </div>

          {/* Khoa quản lý */}
          <div style={rowSt}>
            <span style={labelSt}>• Khoa quản lý:</span>
            <input value={form.khoaQuanLy} onChange={set("khoaQuanLy")} style={inputSt} />
          </div>

          {/* Các chuyên ngành */}
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, color: "#222", marginBottom: 6 }}>• Các chuyên ngành:</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <input
                value={chuyenNganh}
                onChange={e => setChuyenNganh(e.target.value)}
                placeholder="Nhập chuyên ngành mới"
                style={{ ...inputSt, width: 200 }}
                onKeyDown={e => e.key === "Enter" && addChuyenNganh()}
              />
              <button
                onClick={addChuyenNganh}
                style={{ background: "#005AE0", color: "#fff", border: "none", borderRadius: 5, padding: "5px 14px", fontSize: 12, cursor: "pointer", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 5 }}
              >
                <PlusIcon /> Thêm mới
              </button>
            </div>
            <div style={{ border: "1px solid #ccc", borderRadius: 4, minHeight: 80, padding: "8px 10px", fontSize: 12, color: "#222", background: "#fff", width: "100%", maxWidth: 420 }}>
              {chuyenNganhList.map((cn, i) => (
                <div key={i} style={{ marginBottom: 4 }}>• {cn}</div>
              ))}
            </div>
          </div>

          {/* Vị trí làm việc */}
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, color: "#222", marginBottom: 6 }}>• Vị trí làm việc sau khi tốt nghiệp:</div>
            <textarea style={{ width: "100%", height: 60, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 12, resize: "vertical", fontFamily: "'Segoe UI', sans-serif", color: "#222" }} />
          </div>

          {/* Đối tượng tuyển sinh */}
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, color: "#222", marginBottom: 6 }}>• Đối tượng tuyển sinh:</div>
            <textarea style={{ width: "100%", height: 60, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 12, resize: "vertical", fontFamily: "'Segoe UI', sans-serif", color: "#222" }} />
          </div>

          {/* Quy trình đào tạo */}
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, color: "#222", marginBottom: 6 }}>• Quy trình đào tạo:</div>
            <textarea style={{ width: "100%", height: 60, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 12, resize: "vertical", fontFamily: "'Segoe UI', sans-serif", color: "#222" }} />
          </div>

          {/* Điều kiện tốt nghiệp */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: "#222", marginBottom: 6 }}>• Điều kiện tốt nghiệp:</div>
            <textarea style={{ width: "100%", height: 60, border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 12, resize: "vertical", fontFamily: "'Segoe UI', sans-serif", color: "#222" }} />
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button onClick={() => navigate("/ctdt/muc_tieu_cdn")} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: "#005AE0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Tiếp theo <ChevronRightCircle />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
