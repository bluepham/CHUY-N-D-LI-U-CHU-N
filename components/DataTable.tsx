import React from 'react';
import { ProcessedStudent } from '../types';

interface DataTableProps {
    data: ProcessedStudent[];
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
    const renderCell = (content: string) => (
      <td className="px-3 py-3 border-b border-slate-700 text-sm whitespace-nowrap">
        <div className="max-w-[200px] truncate" title={content}>{content}</div>
      </td>
    )

    return (
        <div className="overflow-x-auto bg-slate-800 rounded-lg shadow-md ring-1 ring-white/10 mt-4">
            <table className="min-w-full leading-normal">
                <thead className="bg-slate-700/50 text-slate-300">
                    <tr>
                        <th rowSpan={2} className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">STT</th>
                        <th rowSpan={2} className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Lớp</th>
                        <th rowSpan={2} className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Họ và tên</th>
                        <th rowSpan={2} className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Giới</th>
                        <th rowSpan={2} className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Ngày sinh</th>
                        <th colSpan={3} className="px-3 py-3 border-b-2 border-slate-700 text-center text-xs font-semibold uppercase tracking-wider">Nơi sinh</th>
                        <th colSpan={3} className="px-3 py-3 border-b-2 border-slate-700 text-center text-xs font-semibold uppercase tracking-wider">Nơi ở hiện tại</th>
                        <th colSpan={3} className="px-3 py-3 border-b-2 border-slate-700 text-center text-xs font-semibold uppercase tracking-wider">Hộ khẩu thường trú</th>
                        <th colSpan={3} className="px-3 py-3 border-b-2 border-slate-700 text-center text-xs font-semibold uppercase tracking-wider">Quê quán</th>
                    </tr>
                    <tr>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Thông tin</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Xã/Phường</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Tỉnh/Tp</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Thông tin</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Xã/Phường</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Tỉnh/Tp</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Thông tin</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Xã/Phường</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Tỉnh/Tp</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Thông tin</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Xã/Phường</th>
                        <th className="px-3 py-3 border-b-2 border-slate-700 text-left text-xs font-semibold uppercase tracking-wider">Tỉnh/Tp</th>
                    </tr>
                </thead>
                <tbody className="text-slate-300">
                    {data.map((student, index) => (
                        <tr key={index} className="hover:bg-slate-700/50">
                            <td className="px-3 py-3 border-b border-slate-700 text-sm">{student.stt}</td>
                            <td className="px-3 py-3 border-b border-slate-700 text-sm">{student.lop}</td>
                            <td className="px-3 py-3 border-b border-slate-700 text-sm font-medium text-white">{student.hoTen}</td>
                            <td className="px-3 py-3 border-b border-slate-700 text-sm">{student.gioi}</td>
                            <td className="px-3 py-3 border-b border-slate-700 text-sm">{student.ngaySinh}</td>
                            {renderCell(student.noiSinh.info)}
                            {renderCell(student.noiSinh.xaPhuong)}
                            {renderCell(student.noiSinh.tinhTp)}
                            {renderCell(student.noiO.info)}
                            {renderCell(student.noiO.xaPhuong)}
                            {renderCell(student.noiO.tinhTp)}
                            {renderCell(student.hoKhau.info)}
                            {renderCell(student.hoKhau.xaPhuong)}
                            {renderCell(student.hoKhau.tinhTp)}
                            {renderCell(student.queQuan.info)}
                            {renderCell(student.queQuan.xaPhuong)}
                            {renderCell(student.queQuan.tinhTp)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;