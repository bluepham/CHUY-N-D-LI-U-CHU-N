import { RawStudent, ProcessedStudent, NormalizedAddress } from '../types';
import { BENH_VIEN_DIA_DANH_MAP, XA_HOP_NHAT_MAP, PROVINCE_MERGER_MAP } from '../constants';

// Make xlsx available from the window object loaded by the script tag in index.html
declare const XLSX: any;

// ===================================================================================
// HELPER FUNCTIONS
// ===================================================================================

/**
 * Removes Vietnamese accents, converts to lowercase, removes all punctuation, 
 * and trims extra spaces. This is a more robust version.
 */
const normalizeString = (str: string): string => {
    if (!str || typeof str !== 'string') return '';
    return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // remove accents
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .replace(/[^\w\s]/gi, '') // remove all non-word chars except space
        .replace(/\s+/g, ' ') // collapse whitespace to single spaces
        .trim();
};

/**
 * Finds a key in an object case-insensitively and returns its value.
 * This is crucial for fixing the "mất tên và giới tính" bug.
 */
const findValue = (obj: any, possibleKeys: string[]): any => {
    const normalizedKeys = possibleKeys.map(k => normalizeString(k).replace(/\s+/g, ''));
    for (const key in obj) {
        const normalizedObjKey = normalizeString(key).replace(/\s+/g, '');
        if (normalizedKeys.includes(normalizedObjKey)) {
            return obj[key];
        }
    }
    return undefined;
};

/**
 * Splits a normalized address string (e.g., "Phường A, Tỉnh B") into its components.
 */
const splitAddress = (normalizedValue: string): { xaPhuong: string; tinhTp: string } => {
    const parts = normalizedValue.split(',').map(p => p.trim());
    if (parts.length >= 2) {
        return { xaPhuong: parts[0], tinhTp: parts.slice(1).join(', ') };
    }
    return { xaPhuong: normalizedValue, tinhTp: 'Không xác định' };
};

// ===================================================================================
// NORMALIZATION LOGIC (REWRITTEN FOR ACCURACY)
// ===================================================================================

// Pre-process map for birthplace to allow unaccented, case-insensitive matching
const unaccentedBenhVienMap = new Map<string, string>();
for (const [key, value] of BENH_VIEN_DIA_DANH_MAP.entries()) {
    unaccentedBenhVienMap.set(normalizeString(key), value);
}
const sortedUnaccentedBenhVienKeys = Array.from(unaccentedBenhVienMap.keys()).sort((a, b) => b.length - a.length);

/**
 * New function to handle the final province-level merger.
 */
const normalizeProvince = (province: string): string => {
    if (!province || province === 'Không xác định') return province;

    // Normalize input for matching (e.g., "Tỉnh Hà Nam" -> "hanam")
    const key = province
        .replace(/^(Thành phố|TP|Tỉnh)\s*/i, "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/ /g, '');

    return PROVINCE_MERGER_MAP.get(key) || province;
};

/**
 * Wrapper function to apply the province merger as the final step.
 */
const applyProvinceMerger = (address: NormalizedAddress): NormalizedAddress => {
    const finalTinhTp = normalizeProvince(address.tinhTp);
    if (finalTinhTp !== address.tinhTp) {
        // Also update the 'info' field to reflect the change
        const finalInfo = address.info.replace(address.tinhTp, finalTinhTp);
        return { ...address, info: finalInfo, tinhTp: finalTinhTp };
    }
    return address;
};

/**
 * Normalizes an address specifically for Place of Birth (Nơi sinh).
 * Priority: Hospital/Landmark map.
 */
const normalizeBirthplace = (rawAddress: string | undefined): NormalizedAddress => {
    const originalInfo = rawAddress?.trim() || 'N/A';
    if (originalInfo === 'N/A' || originalInfo === '') {
        return { info: 'N/A', xaPhuong: 'N/A', tinhTp: 'N/A' };
    }

    let result: NormalizedAddress;
    const normalizedInput = normalizeString(originalInfo);

    // Priority 1: Check against the hospital/landmark map
    for (const key of sortedUnaccentedBenhVienKeys) {
        if (normalizedInput.includes(key)) {
            const mappedValue = unaccentedBenhVienMap.get(key)!;
            const { xaPhuong, tinhTp } = splitAddress(mappedValue);
            result = { info: mappedValue, xaPhuong, tinhTp }; // Return cleaned info
            return applyProvinceMerger(result);
        }
    }

    // Fallback: If no map match, parse the address, removing the district
    const parts = originalInfo.split(',').map(p => p.trim()).filter(Boolean);
    if (parts.length >= 2) {
        const xa = parts[0];
        const tinh = parts[parts.length - 1];
        const cleanedInfo = `${xa}, ${tinh}`;
        result = { info: cleanedInfo, xaPhuong: xa, tinhTp: tinh };
    } else {
        result = { info: originalInfo, xaPhuong: originalInfo, tinhTp: 'Không xác định' };
    }
    
    return applyProvinceMerger(result);
};

/**
 * Normalizes an address for Residence, Permanent Residence, and Hometown.
 * Priority: Merged commune map (now multi-province), then fallback parsing that removes districts.
 */
const normalizeResidence = (rawAddress: string | undefined): NormalizedAddress => {
    const originalInfo = rawAddress?.trim() || 'N/A';
    if (originalInfo === 'N/A' || originalInfo === '') {
        return { info: 'N/A', xaPhuong: 'N/A', tinhTp: 'N/A' };
    }

    let result: NormalizedAddress;
    const normalizedInput = normalizeString(originalInfo);

    // Priority 1: Merged Commune Mapping (using the new map structure)
    for (const [oldCommuneKey, mapping] of XA_HOP_NHAT_MAP.entries()) {
        if (normalizedInput.includes(oldCommuneKey)) {
            const { newName, province } = mapping;
            const cleanedInfo = `${newName}, ${province}`;
            result = { info: cleanedInfo, xaPhuong: newName, tinhTp: province };
            return applyProvinceMerger(result);
        }
    }

    // Fallback Parsing: This is crucial for the "bỏ huyện đi" requirement.
    const parts = originalInfo.split(',').map(p => p.trim()).filter(Boolean);
    if (parts.length >= 2) {
        const xa = parts[0];
        const tinh = parts[parts.length - 1];
        const cleanedInfo = `${xa}, ${tinh}`;
        result = { info: cleanedInfo, xaPhuong: xa, tinhTp: tinh };
    } else {
        result = { info: originalInfo, xaPhuong: originalInfo, tinhTp: 'Không xác định' };
    }

    return applyProvinceMerger(result);
};


// ===================================================================================
// MAIN DATA PROCESSING (REWRITTEN FOR ROBUSTNESS)
// ===================================================================================

const processData = (data: any[]): ProcessedStudent[] => {
    return data.map((row, index) => {
        // Handle date conversion from Excel serial number
        let ngaySinhValue = findValue(row, ['Ngày sinh']);
        let ngaySinhStr = String(ngaySinhValue || '');
        if (typeof ngaySinhValue === 'number' && ngaySinhValue > 1) {
            try {
                const date = XLSX.SSF.parse_date_code(ngaySinhValue);
                ngaySinhStr = `${date.d}/${date.m}/${date.y}`;
            } catch (e) {
                 // ignore date parse error
            }
        }

        return {
            stt: findValue(row, ['STT']) || index + 1,
            lop: findValue(row, ['Lớp']) || 'N/A',
            hoTen: findValue(row, ['Họ và tên', 'Họ Tên']) || 'N/A',
            gioi: findValue(row, ['Giới', 'Giới tính']) || 'N/A',
            ngaySinh: ngaySinhStr,
            noiSinh: normalizeBirthplace(findValue(row, ['Nơi sinh (mới)', 'Nơi sinh'])),
            noiO: normalizeResidence(findValue(row, ['Nơi ở hiện tại (mới)', 'Nơi ở hiện tại'])),
            hoKhau: normalizeResidence(findValue(row, ['Hộ khẩu thường trú (mới)', 'Hộ khẩu thường trú'])),
            queQuan: normalizeResidence(findValue(row, ['Quê quán'])),
        };
    });
};

const findClassName = (data: any[]): string => {
    if (!data || data.length === 0) return "Chưa xác định";
    const classCounts: { [key: string]: number } = {};
    let maxCount = 0;
    let dominantClass = "Chưa xác định";

    for (const row of data) {
        const className = findValue(row, ['Lớp']);
        if (className) {
            const classNameStr = String(className);
            classCounts[classNameStr] = (classCounts[classNameStr] || 0) + 1;
            if (classCounts[classNameStr] > maxCount) {
                maxCount = classCounts[classNameStr];
                dominantClass = classNameStr;
            }
        }
    }
    return dominantClass;
};

export const processFile = (file: File): Promise<{ data: ProcessedStudent[]; className: string; }> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = e.target?.result;
                if (!data) {
                    throw new Error("Không thể đọc file.");
                }
                const workbook = XLSX.read(data, { type: 'binary' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);
                
                if (jsonData.length === 0) {
                  throw new Error("File không có dữ liệu hoặc định dạng không đúng. Vui lòng kiểm tra các cột có tiêu đề: STT, Lớp, Họ và tên, v.v.");
                }

                const processedData = processData(jsonData);
                const detectedClassName = findClassName(jsonData);
                resolve({ data: processedData, className: detectedClassName });
            } catch (err) {
                console.error("Error processing Excel file:", err);
                reject(new Error("Đã có lỗi xảy ra khi đọc file. File có thể bị hỏng hoặc sai định dạng."));
            }
        };
        reader.onerror = (error) => reject(error);
        reader.readAsBinaryString(file);
    });
};


export const exportToExcel = (data: ProcessedStudent[], className: string, fileName: string): void => {
    const flattenedData = data.map(item => ({
        'STT': item.stt,
        'Lớp': item.lop,
        'Họ và tên': item.hoTen,
        'Giới': item.gioi,
        'Ngày sinh': item.ngaySinh,
        // Dùng info đã được làm sạch
        'Nơi sinh (Thông tin)': item.noiSinh.info,
        'Nơi sinh (Xã/Phường)': item.noiSinh.xaPhuong,
        'Nơi sinh (Tỉnh/Tp)': item.noiSinh.tinhTp,
        'Nơi ở hiện tại (Thông tin)': item.noiO.info,
        'Nơi ở hiện tại (Xã/Phường)': item.noiO.xaPhuong,
        'Nơi ở hiện tại (Tỉnh/Tp)': item.noiO.tinhTp,
        'Hộ khẩu thường trú (Thông tin)': item.hoKhau.info,
        'Hộ khẩu thường trú (Xã/Phường)': item.hoKhau.xaPhuong,
        'Hộ khẩu thường trú (Tỉnh/Tp)': item.hoKhau.tinhTp,
        'Quê quán (Thông tin)': item.queQuan.info,
        'Quê quán (Xã/Phường)': item.queQuan.xaPhuong,
        'Quê quán (Tỉnh/Tp)': item.queQuan.tinhTp,
    }));

    const ws = XLSX.utils.json_to_sheet([], {
      header: [
        'STT', 'Lớp', 'Họ và tên', 'Giới', 'Ngày sinh',
        'Nơi sinh (Thông tin)', 'Nơi sinh (Xã/Phường)', 'Nơi sinh (Tỉnh/Tp)',
        'Nơi ở hiện tại (Thông tin)', 'Nơi ở hiện tại (Xã/Phường)', 'Nơi ở hiện tại (Tỉnh/Tp)',
        'Hộ khẩu thường trú (Thông tin)', 'Hộ khẩu thường trú (Xã/Phường)', 'Hộ khẩu thường trú (Tỉnh/Tp)',
        'Quê quán (Thông tin)', 'Quê quán (Xã/Phường)', 'Quê quán (Tỉnh/Tp)',
      ]
    });
    
    XLSX.utils.sheet_add_aoa(ws, [['SỞ GIÁO DỤC VÀ ĐÀO TẠO NINH BÌNH']], { origin: 'A1' });
    XLSX.utils.sheet_add_aoa(ws, [['TRƯỜNG THPT BÌNH MINH']], { origin: 'A2' });
    XLSX.utils.sheet_add_aoa(ws, [['DANH SÁCH HỌC SINH']], { origin: 'G4' });
    XLSX.utils.sheet_add_aoa(ws, [[`Lớp: ${className}`]], { origin: 'G5' });

    XLSX.utils.sheet_add_json(ws, flattenedData, { origin: 'A8', skipHeader: false });
    
    if (!ws['!merges']) ws['!merges'] = [];
    ws['!merges'].push(
      { s: { r: 0, c: 0 }, e: { r: 0, c: 3 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 3 } },
      { s: { r: 3, c: 6 }, e: { r: 3, c: 10 } },
      { s: { r: 4, c: 6 }, e: { r: 4, c: 10 } }
    );
     
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Danh Sách Học Sinh');
    XLSX.writeFile(wb, fileName);
};