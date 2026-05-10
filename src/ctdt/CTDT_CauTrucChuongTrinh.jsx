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

const hocPhanData = [
  { stt: 1, ma: "71POLI10013", tenViet: "Triết học Mác Lênin", tenAnh: "", soTC: 3, lt: 1, th: "", tong: "", plo2: "", plo3: "", plo4: "", plo5: "", plo6: "", plo7: "", plo8: "", plo9: "" },
  { stt: 2, ma: "71POLI10014", tenViet: "Kinh tế chính trị Mác Lênin", tenAnh: "", soTC: "", lt: "", th: "", tong: "", plo2: "", plo3: "", plo4: "", plo5: "", plo6: "", plo7: "", plo8: "", plo9: "" },
  { stt: 3, ma: "71POLS10001", tenViet: "Chủ nghĩa xã hội khoa học", tenAnh: "", soTC: "", lt: "", th: "", tong: "", plo2: "", plo3: "", plo4: "", plo5: "", plo6: "", plo7: "", plo8: "", plo9: "" },
  { stt: 4, ma: "71POLI10022", tenViet: "Tư tưởng Hồ Chí Minh", tenAnh: "", soTC: "", lt: "", th: "", tong: "", plo2: "", plo3: "", plo4: "", plo5: "", plo6: "", plo7: "", plo8: "", plo9: "" },
  { stt: 5, ma: "71POLI10036", tenViet: "Lịch sử Đảng Cộng sản Việt Nam", tenAnh: "", soTC: "", lt: "", th: "", tong: "", plo2: "", plo3: "", plo4: "", plo5: "", plo6: "", plo7: "", plo8: "", plo9: "" },
  { stt: 6, ma: "71ENG110011", tenViet: "Anh Văn 1", tenAnh: "", soTC: "", lt: "", th: "", tong: 1, plo2: "", plo3: "", plo4: "", plo5: "", plo6: "", plo7: "", plo8: "", plo9: "" },
];

const plos = ["PLO2", "PLO3", "PLO4", "PLO5", "PLO6", "PLO7", "PLO8", "PLO9"];

export default function CTDT_CauTrucChuongTrinh() {
  const [activeTab, setActiveTab] = useState("trangchu");
  const [activeMenu, setActiveMenu] = useState(2);
  const [navSearch, setNavSearch] = useState("");
  const navigate = useNavigate();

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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>3. Cấu trúc chương trình</span>
            <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "1px solid #005AE0", color: "#005AE0", fontSize: 12, padding: "4px 12px", borderRadius: 5, cursor: "pointer" }}>
              Chỉnh sửa <EditIcon />
            </button>
          </div>

          {/* Khối lượng kiến thức toàn khóa */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: "#333", marginBottom: 8 }}>• Khối lượng kiến thức toàn khóa:</div>

            {/* Kiến thức giáo dục đại cương */}
            <div style={{ fontSize: 12, color: "#333", marginBottom: 4, paddingLeft: 12 }}>a. Kiến thức giáo dục đại cương:</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, paddingLeft: 24, marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: "#333", fontWeight: 500 }}>54 TC (30 LT, 24 TH) - 30%</span>
            </div>

            {/* Kiến thức giáo dục chuyên nghiệp */}
            <div style={{ fontSize: 12, color: "#333", marginBottom: 6, paddingLeft: 12 }}>b. Kiến thức giáo dục chuyên nghiệp:</div>
            <div style={{ paddingLeft: 24, marginBottom: 4 }}>
              {["• Cơ sở nhóm/ khối ngành:", "• Cơ sở ngành:", "• Ngành / chuyên ngành:"].map((label, i) => (
                <div key={i} style={{ fontSize: 12, color: "#333", marginBottom: 4 }}>{label}</div>
              ))}
            </div>
          </div>

          {/* 2. Nội dung chương trình */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: "#333", fontWeight: 500, marginBottom: 8 }}>2. Nội dung chương trình</div>
            <div style={{ overflowX: "auto", marginBottom: 8 }}>
              <table style={{ borderCollapse: "collapse", fontSize: 11, width: "100%" }}>
                <thead>
                  <tr>
                    <th style={thS} rowSpan={2}>STT</th>
                    <th style={thS} rowSpan={2}>Mã học phần</th>
                    <th style={thS} rowSpan={2}>Tên học phần (Tiếng Việt)</th>
                    <th style={thS} rowSpan={2}>Tên học phần (Tiếng Anh)</th>
                    <th style={thS} rowSpan={2}>Số TC</th>
                    <th style={{ ...thS, textAlign: "center" }} colSpan={2}>Số tiết/giờ</th>
                    <th style={thS} rowSpan={2}>Đóng TC</th>
                    <th style={thS} rowSpan={2}>Nhóm TC</th>
                    <th style={thS} rowSpan={2}>Số TC học trước</th>
                    <th style={thS} rowSpan={2}>BK tiên quyết</th>
                    <th style={thS} rowSpan={2}>Đề bảo</th>
                    <th style={thS} rowSpan={2}>Học kỳ</th>
                  </tr>
                  <tr>
                    <th style={{ ...thS, fontWeight: 500, color: "#555" }}>LT</th>
                    <th style={{ ...thS, fontWeight: 500, color: "#555" }}>TH</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ ...tdS, textAlign: "center" }}>1</td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                    <td style={tdS}></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Ma trận đóng góp */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: "#333", fontWeight: 500, marginBottom: 8 }}>3. Ma trận đóng góp của các học phần để đạt các PLOs</div>

            {/* Legend */}
            <div style={{ marginBottom: 8, fontSize: 11, lineHeight: 1.7 }}>
              <div><span style={{ color: "#005AE0", fontStyle: "italic", fontWeight: 500 }}>Mức I (Introduce)</span><span style={{ color: "#333" }}>: Học phần có trợ lý đạt PLO(PI) ở mức giới thiệu ban đầu</span></div>
              <div><span style={{ color: "#FF8C00", fontStyle: "italic", fontWeight: 500 }}>Mức R (Reinforce)</span><span style={{ color: "#333" }}>: Học phần có thể trợ lý đạt PLO ở mức vận dụng cao hơn như phân tích, tổng hợp, đánh giá. Ở các HP này, người học sẽ có nhiều cơ hội để rèn luyện, thực hành, luyện tập</span></div>
              <div><span style={{ color: "#005AE0", fontStyle: "italic", fontWeight: 500 }}>Mức M (Mastery)</span><span style={{ color: "#333" }}>: Học phần có thể trợ lý đạt PLO(PI) ở mức thành thục</span></div>
            </div>
            <div style={{ fontSize: 11, color: "#333", marginBottom: 8, fontStyle: "italic" }}>
              Học phần có chữ A (assessed) là học phần bắt buộc: có ít nhất 1 nghiên cứu tổng quan đổi mới để đo mức độ đạt PLO trong chương trình, cần thêm để đánh giá mức học phần có cơ hội được học thông qua học phần đó.
              Học phần CTĐT có ít nhất một học phần được chọn để đánh giá mức độ đạt PLO cho mỗi bậc I, M ở học phần CA ở bậc I hoặc bậc 14.
            </div>

            {/* Matrix table */}
            <div style={{ overflowX: "auto" }}>
              <table style={{ borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr>
                    <th style={thS}>Mã học phần</th>
                    <th style={thS}>Tên học phần (Tiếng Việt)</th>
                    <th style={{ ...thS, textAlign: "center" }}>Số TC</th>
                    {plos.map(p => (
                      <th key={p} style={{ ...thS, textAlign: "center" }}>{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hocPhanData.map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={tdS}>{row.ma}</td>
                      <td style={tdS}>{row.tenViet}</td>
                      <td style={{ ...tdS, textAlign: "center" }}>{row.soTC}</td>
                      {plos.map(p => (
                        <td key={p} style={{ ...tdS, textAlign: "center" }}>{row[p.toLowerCase()] || ""}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button onClick={() => navigate("/ctdt/phuong_phap_danh_gia")} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: "#005AE0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Tiếp theo <ChevronRightCircle />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
