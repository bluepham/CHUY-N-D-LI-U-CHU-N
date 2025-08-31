
export interface RawStudent {
    'STT'?: number | string;
    'Lớp'?: string;
    'Họ và tên'?: string;
    'Giới'?: string;
    'Ngày sinh'?: string | number;
    'Nơi sinh (mới)'?: string;
    'Nơi ở hiện tại (mới)'?: string;
    'Hộ khẩu thường trú (mới)'?: string;
    'Quê quán'?: string;
    [key: string]: any; // To accommodate other columns
}

export interface NormalizedAddress {
    info: string;
    xaPhuong: string;
    tinhTp: string;
}

export interface ProcessedStudent {
    stt: number | string;
    lop: string;
    hoTen: string;
    gioi: string;
    ngaySinh: string;
    noiSinh: NormalizedAddress;
    noiO: NormalizedAddress;
    hoKhau: NormalizedAddress;
    queQuan: NormalizedAddress;
    [key: string]: any; 
}
