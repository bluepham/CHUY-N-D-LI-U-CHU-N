// Bảng quy đổi bệnh viện, địa danh và các trường hợp cụ thể khác.
// Đây là bảng dùng riêng cho việc chuẩn hóa NƠI SINH.
// This map has been rebuilt from the user's latest list and enriched with common variations to be more robust.
export const BENH_VIEN_DIA_DANH_MAP: Map<string, string> = new Map([
    // == Canonical List (28 Items) + Variations ==

    // 1.
    ["Trạm y tế Hà Giang, Xã Hà Trung, Thanh Hoá", "Xã Hà Giang, Tỉnh Thanh Hóa"],
    // 2.
    ["Bệnh viện Đa Khoa tỉnh Hà Tĩnh", "Phường Thành Sen, Tỉnh Hà Tĩnh"],
    ["Bệnh viện Hà Tĩnh", "Phường Thành Sen, Tỉnh Hà Tĩnh"],
    // 3.
    ["Huyện Yên Khánh, Tỉnh Ninh Bình", "Xã Yên Khánh, Tỉnh Ninh Bình"],
    // 4.
    ["Thành phố Ninh Bình, Tỉnh Ninh Bình", "Phường Hoa Lư, Tỉnh Ninh Bình"],
    // 5.
    ["Bệnh viện đa khoa tỉnh Đồng Nai", "Phường Tam Hòa, Tỉnh Đồng Nai"],
    ["Bệnh viện ĐK tỉnh Đồng Nai", "Phường Tam Hòa, Tỉnh Đồng Nai"],
    ["Bệnh viện Đồng Nai", "Phường Tam Hòa, Tỉnh Đồng Nai"],
    // 6.
    ["Kim Thành - Hải Dương", "Phường Phú Thái, Thành phố Hải Phòng"],
    // 7.
    ["Trạm y tế xã Tam Lãnh, huyện Phú Ninh, tỉnh Quảng Nam", "Xã Tam Lãnh, Thành phố Đà Nẵng"],
    // 8.
    ["Huyện Long Thành, Tỉnh Đồng Nai", "Phường Long Thành, Tỉnh Đồng Nai"],
    // 9. & 17.
    ["Huyện Nghĩa Hưng, Tỉnh Nam Định", "Xã Nghĩa Trung, Tỉnh Ninh Bình"],
    // 10.
    ["Huyện Phú Quốc, Tỉnh Kiên Giang", "Phường Dương Đông, Tỉnh An Giang"],
    // 11.
    ["Gia Viễn - Ninh Bình", "Xã Gia Viễn, Tỉnh Ninh Bình"],
    // 12. & 20.
    ["Quận Bình Thạnh, TP. Hồ Chí Minh", "Phường 11, Thành phố Hồ Chí Minh"],
    // 14.
    ["Bệnh viện đa khoa khu vực Năm Căn, Cà Mau", "Xã Năm Căn, Tỉnh Cà Mau"],
    ["Bệnh viện Năm Căn", "Xã Năm Căn, Tỉnh Cà Mau"],
    // 15.
    ["Quận Hồng Bàng, TP. Hải Phòng", "Phường Hoàng Văn Thụ, Thành phố Hải Phòng"],
    // 16.
    ["Bệnh viện đa khoa Nghĩa Bình, Nghĩa Hưng, Nam Định", "Xã Nghĩa Bình, Tỉnh Ninh Bình"],
    ["Bệnh viện Nghĩa Bình", "Xã Nghĩa Bình, Tỉnh Ninh Bình"],
    // 18.
    ["Khoa sản bệnh viện 175", "Phường 3, Thành phố Hồ Chí Minh"],
    ["Bệnh viện 175", "Phường 3, Thành phố Hồ Chí Minh"],
    // 19.
    ["Huyện Quỳnh Nhai, Tỉnh Sơn La", "Xã Mường Giàng, Tỉnh Sơn La"],
    // 21.
    ["Uông Bí - Quảng Ninh", "Phường Uông Bí, Tỉnh Quảng Ninh"],
    // 22.
    ["Bệnh viện phụ sản Trung ương", "Phường Cửa Nam, Thành phố Hà Nội"],
    ["Bệnh viện phụ sản TW", "Phường Cửa Nam, Thành phố Hà Nội"],
    // 23.
    ["Trạm y tế xã Tân Lập, Huyện Yên Mỹ, Hưng Yên", "Xã Tân Lập, Tỉnh Hưng Yên"],
    // 24.
    ["Đồng Xoài, tỉnh Bình Phước", "Phường Tân Xuân, Tỉnh Đồng Nai"],
    // 25.
    ["Giồng Trôm - Bến Tre", "Phường Giồng Trôm, Tỉnh Vĩnh Long"],
    
    // 26. *** FIX for Bạc Liêu ***
    ["Bệnh viện đa khoa tỉnh Bạc Liêu", "Phường Bạc Liêu, Tỉnh Cà Mau"],
    ["Bệnh viện đa khoa Bạc Liêu", "Phường Bạc Liêu, Tỉnh Cà Mau"], // Specific failing case added
    ["Bệnh viện Bạc Liêu", "Phường Bạc Liêu, Tỉnh Cà Mau"],

    // 27. *** UPDATED for Kim Sơn ***
    ["Huyện Kim Sơn, Tỉnh Ninh Bình", "Xã Phát Diệm, Tỉnh Ninh Bình"],
    ["Bệnh viện huyện Kim Sơn", "Xã Phát Diệm, Tỉnh Ninh Bình"],
    ["Kim Sơn - Ninh Bình", "Xã Phát Diệm, Tỉnh Ninh Bình"],

    // 28.
    ["Bệnh viện đa khoa Tỉnh Ninh Bình", "Phường Hoa Lư, Tỉnh Ninh Bình"],
    ["Bệnh viện Ninh Bình", "Phường Hoa Lư, Tỉnh Ninh Bình"],
    ["Bệnh viện sản nhi tỉnh Ninh Bình", "Phường Hoa Lư, Tỉnh Ninh Bình"],
    ["Bệnh viện sản nhi Ninh Bình", "Phường Hoa Lư, Tỉnh Ninh Bình"],
    ["Bệnh viện nhi Ninh Bình", "Phường Hoa Lư, Tỉnh Ninh Bình"],
]);

// ===================================================================================
// Bảng hợp nhất xã MỚI (Hà Nam, Nam Định, Ninh Bình)
// ===================================================================================

const normalizeForMapKey = (str: string): string => {
    if (!str || typeof str !== 'string') return '';
    return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // remove accents
        .toLowerCase();
};

const HA_NAM_MERGERS = {
    "Xã Bình Lục": ["Bình Nghĩa", "Tràng An", "Đồng Du"],
    "Xã Bình Mỹ": ["Thị trấn Bình Mỹ", "Đồn Xá", "La Sơn"],
    "Xã Bình An": ["Trung Lương", "Ngọc Lũ", "Bình An"],
    "Xã Bình Giang": ["Bồ Đề", "Vũ Bản", "An Ninh"],
    "Xã Bình Sơn": ["Tiêu Động", "An Lão", "An Đổ"],
    "Xã Liêm Hà": ["Liêm Phong", "Liêm Cần", "Thanh Hà"],
    "Xã Tân Thanh": ["Thị trấn Tân Thanh", "Thanh Thủy", "Thanh Phong"],
    "Xã Thanh Bình": ["Liêm Sơn", "Liêm Thuận", "Liêm Túc"],
    "Xã Thanh Lâm": ["Thanh Nghị", "Thanh Tân", "Thanh Hải"],
    "Xã Thanh Liêm": ["Thanh Hương", "Thanh Tâm", "Thanh Nguyên"],
    "Xã Lý Nhân": ["Chính Lý", "Hợp Lý", "Văn Lý"],
    "Xã Nam Xang": ["Công Lý", "Nguyên Lý", "Đức Lý"],
    "Xã Bắc Lý": ["Chân Lý", "Đạo Lý", "Bắc Lý"],
    "Xã Vĩnh Trụ": ["Thị trấn Vĩnh Trụ", "Nhân Chính", "Nhân Khang"],
    "Xã Trần Thương": ["Trần Hưng Đạo", "Nhân Nghĩa", "Nhân Bình"],
    "Xã Nhân Hà": ["Nhân Thịnh", "Nhân Mỹ", "Xuân Khê"],
    "Xã Nam Lý": ["Tiến Thắng", "Phú Phúc", "Hòa Hậu"],
    "Phường Duy Tiên": ["Chuyên Ngoại", "Trác Văn", "Yên Nam", "Hòa Mạc"],
    "Phường Duy Tân": ["Châu Giang", "Mộc Hoàn", "Hòa Mạc"],
    "Phường Đồng Văn": ["Bạch Thượng", "Yên Bắc", "Đồng Văn"],
    "Phường Duy Hà": ["Duy Minh", "Duy Hải", "Hoàng Đông"],
    "Phường Tiên Sơn": ["Tiên Sơn", "Tiên Nội", "Tiên Ngoại"],
    "Phường Lê Hồ": ["Đại Cương", "Đồng Hoá", "Lê Hồ"],
    "Phường Nguyễn Úy": ["Tượng Lĩnh", "Tân Sơn", "Nguyễn Úy"],
    "Phường Lý Thường Kiệt": ["Liên Sơn", "Thanh Sơn", "Thi Sơn"],
    "Phường Kim Thanh": ["Tân Tựu", "Hoàng Tây"],
    "Phường Tam Chúc": ["Ba Sao", "Khả Phong", "Thuỵ Lôi"],
    "Phường Kim Bảng": ["Quế", "Ngọc Sơn", "Văn Xá"],
    "Phường Hà Nam": ["Lam Hạ", "Tân Hiệp", "Quang Trung", "Hoàng Đông", "Tiên Nội", "Tiên Ngoại"],
    "Phường Phù Vân": ["Lê Hồng Phong", "Kim Bình", "Phù Vân"],
    "Phường Châu Sơn": ["Thanh Tuyền", "Châu Sơn", "Thị trấn Kiện Khê"],
    "Phường Phủ Lý": ["Châu Cầu", "Thanh Châu", "Liêm Chính", "Quang Trung"],
    "Phường Liêm Tuyền": ["Tân Liêm", "Đinh Xá", "Trịnh Xá"],
};

const NAM_DINH_MERGERS = {
    "Xã Nam Trực": ["Thị trấn Nam Giang", "Nam Cường", "Nam Hùng"],
    "Xã Nam Minh": ["Nam Dương", "Bình Minh", "Nam Tiến"],
    "Xã Nam Đồng": ["Đồng Sơn", "Nam Thái"],
    "Xã Nam Ninh": ["Nam Hoa", "Nam Lợi", "Nam Hải", "Nam Thanh"],
    "Xã Nam Hồng": ["Tân Thịnh", "Nam Thắng", "Nam Hồng"],
    "Xã Minh Tân": ["Cộng Hòa", "Minh Tân"],
    "Xã Hiển Khánh": ["Hợp Hưng", "Trung Thành", "Quang Trung", "Hiển Khánh"],
    "Xã Vụ Bản": ["Thị trấn Gôi", "Kim Thái", "Tam Thanh"],
    "Xã Liên Minh": ["Vĩnh Hào", "Đại Thắng", "Liên Minh"],
    "Xã Ý Yên": ["Yên Phong", "Hồng Quang", "Yên Khánh", "Thị trấn Lâm"],
    "Xã Yên Đồng": ["Yên Đồng", "Yên Trị", "Yên Khang"],
    "Xã Yên Cường": ["Yên Nhân", "Yên Lộc", "Yên Phúc", "Yên Cường"],
    "Xã Vạn Thắng": ["Yên Thắng", "Yên Tiến", "Yên Lương"],
    "Xã Vũ Dương": ["Yên Mỹ", "Yên Bình", "Yên Dương", "Yên Ninh"],
    "Xã Tân Minh": ["Trung Nghĩa", "Tân Minh"],
    "Xã Phong Doanh": ["Phú Hưng", "Yên Thọ", "Yên Chính"],
    "Xã Cổ Lễ": ["Thị trấn Cổ Lễ", "Trung Đông", "Trực Tuấn"],
    "Xã Ninh Giang": ["Trực Chính", "Phương Định", "Liêm Hải"],
    "Xã Cát Thành": ["Thị trấn Cát Thành", "Việt Hùng", "Trực Đạo"],
    "Xã Trực Ninh": ["Trực Thanh", "Trực Nội", "Trực Hưng"],
    "Xã Quang Hưng": ["Trực Khang", "Trực Mỹ", "Trực Thuận"],
    "Xã Minh Thái": ["Trực Đại", "Trực Thái", "Trực Thắng"],
    "Xã Ninh Cường": ["Thị trấn Ninh Cường", "Trực Cường", "Trực Hùng"],
    "Xã Xuân Trường": ["Thị trấn Xuân Trường", "Xuân Phúc", "Xuân Ninh", "Xuân Ngọc"],
    "Xã Xuân Hưng": ["Xuân Vinh", "Trà Lũ", "Thọ Nghiệp"],
    "Xã Xuân Giang": ["Xuân Tân", "Xuân Phú", "Xuân Giang"],
    "Xã Xuân Hồng": ["Xuân Châu", "Xuân Thành", "Xuân Thượng", "Xuân Hồng"],
    "Xã Hải Hậu": ["Thị trấn Yên Định", "Hải Trung", "Hải Long"],
    "Xã Hải Anh": ["Hải Minh", "Hải Đường", "Hải Anh"],
    "Xã Hải Tiến": ["Thị trấn Cồn", "Hải Sơn", "Hải Tân"],
    "Xã Hải Hưng": ["Hải Nam", "Hải Lộc", "Hải Hưng"],
    "Xã Hải An": ["Hải Phong", "Hải Giang", "Hải An"],
    "Xã Hải Quang": ["Hải Đông", "Hải Tây", "Hải Quang"],
    "Xã Hải Xuân": ["Hải Phú", "Hải Hòa", "Hải Xuân"],
    "Xã Hải Thịnh": ["Thị trấn Thịnh Long", "Hải Châu", "Hải Ninh"],
    "Xã Giao Minh": ["Giao Thiện", "Giao Hương", "Giao Thanh"],
    "Xã Giao Hòa": ["Hồng Thuận", "Giao An", "Giao Lạc"],
    "Xã Giao Thủy": ["Thị trấn Giao Thủy", "Bình Hòa"],
    "Xã Giao Phúc": ["Giao Xuân", "Giao Hà", "Giao Hải"],
    "Xã Giao Hưng": ["Giao Nhân", "Giao Long", "Giao Châu"],
    "Xã Giao Bình": ["Giao Yến", "Bạch Long", "Giao Tân"],
    "Xã Giao Ninh": ["Thị trấn Quất Lâm", "Giao Phong", "Giao Thịnh"],
    "Xã Đồng Thịnh": ["Hoàng Nam", "Đồng Thịnh"],
    "Xã Nghĩa Hưng": ["Thị trấn Liễu Đề", "Nghĩa Thái", "Nghĩa Châu", "Nghĩa Trung"],
    "Xã Nghĩa Sơn": ["Nghĩa Lạc", "Nghĩa Sơn"],
    "Xã Hồng Phong": ["Nghĩa Hồng", "Nghĩa Phong", "Nghĩa Phú"],
    "Xã Quỹ Nhất": ["Thị trấn Quỹ Nhất", "Nghĩa Thành", "Nghĩa Lợi"],
    "Xã Nghĩa Lâm": ["Nghĩa Hùng", "Nghĩa Hải", "Nghĩa Lâm"],
    "Xã Rạng Đông": ["Nam Điền", "Phúc Thắng", "Thị trấn Rạng Đông"],
    "Phường Nam Định": ["Quang Trung", "Vị Xuyên", "Lộc Vượng", "Cửa Bắc", "Trần Hưng Đạo", "Năng Tĩnh", "Cửa Nam", "Mỹ Phúc"],
    "Phường Thiên Trường": ["Lộc Hạ", "Mỹ Tân", "Mỹ Trung"],
    "Phường Đông A": ["Lộc Hòa", "Mỹ Thắng", "Mỹ Hà"],
    "Phường Vị Khê": ["Nam Điền", "Nam Phong"],
    "Phường Thành Nam": ["Mỹ Xá", "Đại An"],
    "Phường Trường Thi": ["Trường Thi", "Thành Lợi"],
    "Phường Hồng Quang": ["Hồng Quang", "Nghĩa An", "Nam Vân"],
    "Phường Mỹ Lộc": ["Hưng Lộc", "Mỹ Thuận", "Mỹ Lộc"],
};

const NINH_BINH_MERGERS = {
    "Xã Gia Viễn": ["Thị trấn Thịnh Vượng", "Gia Hòa"],
    "Xã Đại Hoàng": ["Tiến Thắng", "Gia Phương", "Gia Trung"],
    "Xã Gia Hưng": ["Liên Sơn", "Gia Phú", "Gia Hưng"],
    "Xã Gia Phong": ["Gia Lạc", "Gia Minh", "Gia Phong"],
    "Xã Gia Vân": ["Gia Lập", "Gia Vân", "Gia Tân"],
    "Xã Gia Trấn": ["Gia Thanh", "Gia Xuân", "Gia Trấn"],
    "Xã Nho Quan": ["Thị trấn Nho Quan", "Đồng Phong", "Yên Quang"],
    "Xã Gia Lâm": ["Gia Sơn", "Xích Thổ", "Gia Lâm"],
    "Xã Gia Tường": ["Gia Thủy", "Đức Long", "Gia Tường"],
    "Xã Phú Sơn": ["Thạch Bình", "Lạc Vân", "Phú Sơn"],
    "Xã Cúc Phương": ["Văn Phương", "Cúc Phương"],
    "Xã Phú Long": ["Kỳ Phú", "Phú Long"],
    "Xã Thanh Sơn": ["Thanh Sơn", "Thượng Hòa", "Văn Phú"],
    "Xã Quỳnh Lưu": ["Phú Lộc", "Quỳnh Lưu"],
    "Xã Yên Khánh": ["Thị trấn Yên Ninh", "Khánh Cư", "Khánh Vân", "Khánh Hải"],
    "Xã Khánh Nhạc": ["Khánh Hồng", "Khánh Nhạc"],
    "Xã Khánh Thiện": ["Khánh Cường", "Khánh Lợi", "Khánh Thiện"],
    "Xã Khánh Hội": ["Khánh Mậu", "Khánh Thủy", "Khánh Hội"],
    "Xã Khánh Trung": ["Khánh Thành", "Khánh Công", "Khánh Trung"],
    "Xã Yên Mô": ["Thị trấn Yên Thịnh", "Khánh Dương", "Yên Hòa"],
    "Xã Yên Từ": ["Yên Phong", "Yên Nhân", "Yên Từ"],
    "Xã Yên Mạc": ["Yên Mỹ", "Yên Lâm", "Yên Mạc"],
    "Xã Đồng Thái": ["Yên Đồng", "Yên Thành", "Yên Thái"],
    "Xã Chất Bình": ["Xuân Chính", "Hồi Ninh", "Chất Bình"],
    "Xã Kim Sơn": ["Kim Định", "Ân Hòa", "Hùng Tiến"],
    "Xã Quang Thiện": ["Như Hòa", "Đồng Hướng", "Quang Thiện"],
    "Xã Phát Diệm": ["Thị trấn Phát Diệm", "Thượng Kiệm", "Kim Chính"],
    "Xã Lai Thành": ["Yên Lộc", "Tân Thành", "Lai Thành"],
    "Xã Định Hóa": ["Văn Hải", "Kim Tân", "Định Hóa"],
    "Xã Bình Minh": ["Thị trấn Bình Minh", "Cồn Thoi", "Kim Mỹ", "Kim Hải"],
    "Xã Kim Đông": ["Kim Trung", "Kim Đông"],
    "Phường Tây Hoa Lư": ["Ninh Giang", "Trường Yên", "Ninh Hòa", "Phúc Sơn", "Gia Sinh", "Gia Tân"],
    "Phường Hoa Lư": ["Ninh Mỹ", "Ninh Khánh", "Đông Thành", "Tân Thành", "Vân Giang", "Nam Thành", "Nam Bình", "Bích Đào", "Ninh Khang", "Ninh Nhất", "Ninh Tiến"],
    "Phường Nam Hoa Lư": ["Ninh Phong", "Ninh Sơn", "Ninh Vân", "Ninh An", "Ninh Hải"],
    "Phường Đông Hoa Lư": ["Ninh Phúc", "Khánh Hòa", "Khánh Phú", "Khánh An"],
    "Phường Tam Điệp": ["Bắc Sơn", "Tây Sơn", "Quang Sơn"],
    "Phường Yên Sơn": ["Tân Bình", "Quảng Lạc", "Yên Sơn"],
    "Phường Trung Sơn": ["Nam Sơn", "Trung Sơn", "Đông Sơn"],
    "Phường Yên Thắng": ["Yên Thắng", "Khánh Thượng", "Yên Bình"],
};

const XA_HOP_NHAT_GROUPS_WITH_PROVINCE = {
    "Tỉnh Hà Nam": HA_NAM_MERGERS,
    "Tỉnh Nam Định": NAM_DINH_MERGERS,
    "Tỉnh Ninh Bình": NINH_BINH_MERGERS,
};

// Create a flat map for fast lookup: Map<normalizedOldName, { newName: string; province: string; }>
export const XA_HOP_NHAT_MAP: Map<string, { newName: string; province: string; }> = new Map();

for (const [province, groups] of Object.entries(XA_HOP_NHAT_GROUPS_WITH_PROVINCE)) {
    for (const [newName, oldNames] of Object.entries(groups)) {
        for (const oldName of oldNames) {
            XA_HOP_NHAT_MAP.set(
                normalizeForMapKey(oldName),
                { newName, province }
            );
        }
    }
}


// ===================================================================================
// Bảng hợp nhất TỈNH MỚI
// ===================================================================================
const PROVINCE_MERGER_RAW_DATA: { [key: string]: string[] } = {
    "Tỉnh Tuyên Quang": ["Tuyên Quang", "Hà Giang"],
    "Tỉnh Lào Cai": ["Lào Cai", "Yên Bái"],
    "Tỉnh Thái Nguyên": ["Bắc Kạn", "Thái Nguyên"],
    "Tỉnh Phú Thọ": ["Vĩnh Phúc", "Phú Thọ", "Hoà Bình"],
    "Tỉnh Bắc Ninh": ["Bắc Ninh", "Bắc Giang"],
    "Tỉnh Hưng Yên": ["Hưng Yên", "Thái Bình"],
    "Thành phố Hải Phòng": ["Hải Dương", "Hải Phòng"],
    "Tỉnh Ninh Bình": ["Hà Nam", "Ninh Bình", "Nam Định"],
    "Tỉnh Quảng Trị": ["Quảng Bình", "Quảng Trị"],
    "Thành phố Đà Nẵng": ["Quảng Nam", "Đà Nẵng"],
    "Tỉnh Quảng Ngãi": ["Kon Tum", "Quảng Ngãi"],
    "Tỉnh Gia Lai": ["Gia Lai", "Bình Định"],
    "Tỉnh Khánh Hoà": ["Ninh Thuận", "Khánh Hoà"],
    "Tỉnh Lâm Đồng": ["Lâm Đồng", "Đắk Nông", "Bình Thuận"],
    "Tỉnh Đắk Lắk": ["Đắk Lắk", "Phú Yên"],
    "Thành phố Hồ Chí Minh": ["Bà Rịa - Vũng Tàu", "Bình Dương", "Hồ Chí Minh"],
    "Tỉnh Đồng Nai": ["Đồng Nai", "Bình Phước"],
    "Tỉnh Tây Ninh": ["Tây Ninh", "Long An"],
    "Thành phố Cần Thơ": ["Cần Thơ", "Sóc Trăng", "Hậu Giang"],
    "Tỉnh Vĩnh Long": ["Bến Tre", "Vĩnh Long", "Trà Vinh"],
    "Tỉnh Đồng Tháp": ["Tiền Giang", "Đồng Tháp"],
    "Tỉnh Cà Mau": ["Bạc Liêu", "Cà Mau"],
    "Tỉnh An Giang": ["An Giang", "Kiên Giang"],
};

export const PROVINCE_MERGER_MAP: Map<string, string> = new Map();
for (const [newProvince, oldProvinces] of Object.entries(PROVINCE_MERGER_RAW_DATA)) {
    for (const oldProvince of oldProvinces) {
        // Normalize key for robust matching (e.g., "hanoi", "ho chi minh")
        const key = normalizeForMapKey(oldProvince).replace(/ /g, '');
        PROVINCE_MERGER_MAP.set(key, newProvince);
    }
}
