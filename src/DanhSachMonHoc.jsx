import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const GRADIENT = "linear-gradient(90deg, #005AE0 0%, #00317A 100%)";

const mockData = [
  { stt: "01", ma: "CS101", ten: "Lập trình cơ bản", tinChi: 3, status: "done" },
  { stt: "02", ma: "CS102", ten: "Cấu trúc dữ liệu", tinChi: 4, status: "pending" },
  { stt: "03", ma: "CS103", ten: "Giải tích 1", tinChi: 3, status: "" },
  { stt: "04", ma: "CS104", ten: "Đại số tuyến tính", tinChi: 3, status: "" },
  { stt: "05", ma: "CS105", ten: "Vật lý đại cương", tinChi: 4, status: "" },
  { stt: "06", ma: "CS106", ten: "Lập trình hướng đối tượng", tinChi: 3, status: "" },
  { stt: "07", ma: "CS107", ten: "Cơ sở dữ liệu", tinChi: 3, status: "" },
  { stt: "08", ma: "CS108", ten: "Mạng máy tính", tinChi: 3, status: "" },
  { stt: "09", ma: "CS109", ten: "Trí tuệ nhân tạo", tinChi: 4, status: "" },
  { stt: "10", ma: "CS110", ten: "An toàn thông tin", tinChi: 3, status: "" },
];

const EditIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const SearchIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

export default function DanhSachMonHoc() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [navSearch, setNavSearch] = useState("");
  const [activeTab, setActiveTab] = useState("monhoc");
  const [editingRow, setEditingRow] = useState(null);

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

  const filtered = mockData.filter((item) => {
    const matchSearch =
      item.ma.toLowerCase().includes(search.toLowerCase()) ||
      item.ten.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filterStatus === "all" ||
      (filterStatus === "done" && item.status === "done") ||
      (filterStatus === "pending" && item.status === "pending") ||
      (filterStatus === "none" && item.status === "");
    return matchSearch && matchFilter;
  });

  return (
    <div style={{ background: "#EDEDED", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif", margin: 0, padding: 0, boxSizing: "border-box" }}>
      {/* Navbar */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #e0e0e0",
        padding: "0 28px",
        height: 58,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}>
        <span style={{ fontWeight: 700, fontSize: 20, color: "#111", marginRight: 8, letterSpacing: -0.5 }}>
          Logo
        </span>

        {/* Nav Search */}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "#F4F4F4", border: "1px solid #E0E0E0",
          borderRadius: 20, padding: "6px 14px", flex: 1, maxWidth: 320,
        }}>
          <span style={{ color: "#999" }}><SearchIcon /></span>
          <input
            value={navSearch}
            onChange={e => setNavSearch(e.target.value)}
            placeholder="Tìm kiếm"
            style={{
              border: "none", background: "transparent", fontSize: 13,
              outline: "none", color: "#222", width: "100%",
            }}
          />
        </div>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", display: "flex", alignItems: "center" }}>
            <GridIcon />
          </button>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#555", display: "flex", alignItems: "center" }}>
            <BellIcon />
          </button>
          {/* Avatar */}
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: GRADIENT,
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
        padding: "0 28px", height: 44,
        gap: 4,
      }}>
        {[
          { key: "trangchu", label: "Trang chủ" },
          { key: "monhoc", label: "Môn học" },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              color: "#fff",
              fontWeight: activeTab === tab.key ? 700 : 400,
              fontSize: activeTab === tab.key ? 15 : 13,
              padding: "0 22px",
              height: 44,
              background: activeTab === tab.key ? "linear-gradient(90deg, #005AE0, #00317A)" : "none",
              border: "none",
              borderRadius: 0,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: "12px 28px", display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#999" }}>
        <span style={{ color: "#005AE0", cursor: "pointer" }}>Trang chủ</span>
        <ChevronRight />
        <span style={{ color: "#444" }}>Danh sách môn học</span>
      </div>

      {/* Main Content */}
      <div style={{ padding: "0 28px 28px" }}>
        <div style={{
          background: "#CFE5F9",
          borderRadius: 12,
          padding: 22,
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          {/* Card Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontWeight: 600, fontSize: 15, color: "#002d6e" }}>Danh sách môn học</span>

              {/* Filter buttons */}
              <button
                onClick={() => setFilterStatus("all")}
                style={{
                  background: filterStatus === "all" ? "#fff" : "transparent",
                  border: "1px solid #a3c6e8",
                  color: "#005AE0",
                  fontSize: 12, padding: "4px 14px",
                  borderRadius: 20, cursor: "pointer",
                  fontWeight: filterStatus === "all" ? 500 : 400,
                }}
              >Tất cả</button>

              <button
                onClick={() => setFilterStatus(prev => prev === "all" ? "done" : "all")}
                style={{
                  background: "#fff", border: "1px solid #a3c6e8",
                  color: "#444", fontSize: 12, padding: "4px 14px",
                  borderRadius: 20, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 5,
                }}
              >
                Tình trạng biên soạn <ChevronDown />
              </button>
            </div>

            {/* Table Search */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "#fff", border: "1px solid #a3c6e8",
              borderRadius: 20, padding: "5px 13px",
            }}>
              <span style={{ color: "#999" }}><SearchIcon /></span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Tìm kiếm"
                style={{
                  border: "none", background: "transparent",
                  fontSize: 12, outline: "none", color: "#222", width: 150,
                }}
              />
            </div>
          </div>

          {/* Table */}
          <div style={{ overflowY: "auto", maxHeight: 380 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid #9ac3e2" }}>
                  {["STT", "Mã môn học", "Tên môn học", "Tổng số tín chỉ", "Hoàn thành", "Hành động"].map((h, i) => (
                    <th key={i} style={{
                      textAlign: i === 5 ? "center" : "left",
                      padding: "8px 10px",
                      color: "#002d6e",
                      fontWeight: 600,
                      fontSize: 12,
                      whiteSpace: "nowrap",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row, idx) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: idx < filtered.length - 1 ? "0.5px solid #b8d8f0" : "none",
                      background: editingRow === idx ? "rgba(0,90,224,0.05)" : "transparent",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(0,90,224,0.05)"}
                    onMouseLeave={e => e.currentTarget.style.background = editingRow === idx ? "rgba(0,90,224,0.05)" : "transparent"}
                  >
                    <td style={{ padding: "9px 10px", color: "#005AE0", fontWeight: 600, fontSize: 12 }}>{row.stt}</td>
                    <td style={{ padding: "9px 10px", color: "#333", fontSize: 12 }}>{row.ma}</td>
                    <td style={{ padding: "9px 10px", color: "#222", fontSize: 12 }}>{row.ten}</td>
                    <td style={{ padding: "9px 10px", color: "#333", fontSize: 12 }}>{row.tinChi} tín chỉ</td>
                    <td style={{ padding: "9px 10px", fontSize: 12 }}>
                      {row.status === "done" && (
                        <span style={{ color: "#005AE0", fontWeight: 500 }}>Hoàn thành</span>
                      )}
                      {row.status === "pending" && (
                        <span style={{ color: "#c06000", fontWeight: 500 }}>Chưa hoàn thành</span>
                      )}
                    </td>
                    <td style={{ padding: "9px 10px", textAlign: "center" }}>
                      <button
                        onClick={() => navigate("/thong_tin_chung")}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "#005AE0",
                          padding: "4px 6px",
                          borderRadius: 5,
                          display: "inline-flex",
                          alignItems: "center",
                          transition: "all 0.15s",
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#e8f0fe"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
                        title="Xem đề cương chi tiết"
                      >
                        <EditIcon />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", padding: "24px", color: "#888", fontSize: 13 }}>
                      Không tìm thấy môn học nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer count */}
          <div style={{ marginTop: 12, fontSize: 11, color: "#6690b8", textAlign: "right" }}>
            Hiển thị {filtered.length} / {mockData.length} môn học
          </div>
        </div>
      </div>
    </div>
  );
}