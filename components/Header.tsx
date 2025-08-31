
import React from 'react';

interface HeaderProps {
    classInfo: string | null;
}

const Header: React.FC<HeaderProps> = ({ classInfo }) => {
    return (
        <div className="mb-4 text-center">
             <div className="grid grid-cols-2 text-left mb-4">
                <div>
                    <p className="font-semibold">SỞ GIÁO DỤC VÀ ĐÀO TẠO NINH BÌNH</p>
                    <p className="font-bold">TRƯỜNG THPT BÌNH MINH</p>
                </div>
            </div>
            <h3 className="text-xl font-bold uppercase">DANH SÁCH HỌC SINH</h3>
            <p className="text-md">Lớp: {classInfo || 'N/A'}</p>
        </div>
    );
};

export default Header;