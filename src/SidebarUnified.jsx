// SidebarUnified.jsx
import { useNavigate, useLocation } from "react-router-dom";

const menuItems = [
  // === ĐỀ CƯƠNG CHI TIẾT ===
  { group: "Đề cương chi tiết", label: "1. Thông tin chung", path: "/thong_tin_chung" },
  { group: "Đề cương chi tiết", label: "2. Mục tiêu và Chuẩn đầu ra", path: "/muc_tieu_cdn" },
  { group: "Đề cương chi tiết", label: "3. Đánh giá và cho điểm", path: "/danh_gia_cho_diem" },
  { group: "Đề cương chi tiết", label: "4. Giáo trình và tài liệu", path: "/giao_trinh" },
  { group: "Đề cương chi tiết", label: "5. Nội dung chi tiết", path: "/noi_dung_chi_tiet" },
  { group: "Đề cương chi tiết", label: "6. Khác", path: "/khac" },

  // === CHƯƠNG TRÌNH ĐÀO TẠO ===
  { group: "Chương trình đào tạo", label: "1. Thông tin chung", path: "/ctdt/thong_tin_chung" },
  { group: "Chương trình đào tạo", label: "2. Mục tiêu & Chuẩn đầu ra", path: "/ctdt/muc_tieu_cdn" },
  { group: "Chương trình đào tạo", label: "3. Cấu trúc chương trình", path: "/ctdt/cau_truc_chuong_trinh" },
  { group: "Chương trình đào tạo", label: "4. Phương pháp đánh giá", path: "/ctdt/phuong_phap_danh_gia" },
  { group: "Chương trình đào tạo", label: "5. Đề cương chi tiết HP", path: "/ctdt/de_cuong_chi_tiet" },
  { group: "Chương trình đào tạo", label: "6. Hướng dẫn thực hiện", path: "/ctdt/huong_dan" },
];

export default function SidebarUnified() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{
      width: 240,
      background: "#fff",
      borderRadius: 8,
      border: "1px solid #e0e0e0",
      padding: "16px 0",
      flexShrink: 0,
      marginRight: 16,
      fontSize: 13,
    }}>
      <div style={{ fontWeight: 700, fontSize: 15, color: "#111", padding: "0 16px 12px" }}>
        Nội dung
      </div>

      {["Đề cương chi tiết", "Chương trình đào tạo"].map(group => (
        <div key={group}>
          <div style={{
            padding: "8px 16px 4px",
            fontWeight: 600,
            fontSize: 12.5,
            color: "#005AE0",
            borderTop: "1px solid #eee",
            marginTop: group === "Chương trình đào tạo" ? 12 : 0
          }}>
            {group}
          </div>
          {menuItems
            .filter(item => item.group === group)
            .map((item, i) => {
              const isActive = location.pathname === item.path;
              return (
                <div
                  key={i}
                  onClick={() => navigate(item.path)}
                  style={{
                    padding: "9px 16px",
                    color: isActive ? "#005AE0" : "#333",
                    background: isActive ? "#CFE5F9" : "transparent",
                    borderLeft: isActive ? "3px solid #005AE0" : "3px solid transparent",
                    cursor: "pointer",
                    lineHeight: 1.5,
                  }}
                >
                  {item.label}
                </div>
              );
            })}
        </div>
      ))}
    </div>
  );
}