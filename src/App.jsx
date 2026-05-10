import { BrowserRouter, Routes, Route } from "react-router-dom";

// ĐCCT
import DanhSachMonHoc from "./DanhSachMonHoc";
import ThongTinChung from "./ThongTinChung";
import MucTieuCDR from "./MucTieuCDR";
import DanhGiaChoDiem from "./DanhGiaChoDiem";
import GiaoTrinh from "./GiaoTrinh";
import NoiDungChiTiet from "./NoiDungChiTiet";
import Khac from "./Khac";

// CTĐT
import CTDT_ThongTinChung from "./ctdt/CTDT_ThongTinChung";
import CTDT_MucTieuCDR from "./ctdt/CTDT_MucTieuCDR";
import CTDT_CauTrucChuongTrinh from "./ctdt/CTDT_CauTrucChuongTrinh";
import CTDT_PhuongPhapDanhGia from "./ctdt/CTDT_PhuongPhapDanhGia";
import CTDT_DeCuongChiTiet from "./ctdt/CTDT_DeCuongChiTiet";
import CTDT_HuongDan from "./ctdt/CTDT_HuongDan";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DanhSachMonHoc />} />
        <Route path="/danh_sach_mon_hoc" element={<DanhSachMonHoc />} />

        {/* Đề cương chi tiết */}
        <Route path="/thong_tin_chung" element={<ThongTinChung />} />
        <Route path="/muc_tieu_cdn" element={<MucTieuCDR />} />
        <Route path="/danh_gia_cho_diem" element={<DanhGiaChoDiem />} />
        <Route path="/giao_trinh" element={<GiaoTrinh />} />
        <Route path="/noi_dung_chi_tiet" element={<NoiDungChiTiet />} />
        <Route path="/khac" element={<Khac />} />

        {/* Chương trình đào tạo */}
        <Route path="/ctdt/thong_tin_chung" element={<CTDT_ThongTinChung />} />
        <Route path="/ctdt/muc_tieu_cdn" element={<CTDT_MucTieuCDR />} />
        <Route path="/ctdt/cau_truc_chuong_trinh" element={<CTDT_CauTrucChuongTrinh />} />
        <Route path="/ctdt/phuong_phap_danh_gia" element={<CTDT_PhuongPhapDanhGia />} />
        <Route path="/ctdt/de_cuong_chi_tiet" element={<CTDT_DeCuongChiTiet />} />
        <Route path="/ctdt/huong_dan" element={<CTDT_HuongDan />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;