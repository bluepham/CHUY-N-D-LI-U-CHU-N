import React, { useState, useCallback } from 'react';
import { ProcessedStudent } from './types';
import { processFile, exportToExcel } from './services/dataProcessor';
import FileUpload from './components/FileUpload';
import DataTable from './components/DataTable';
import Header from './components/Header';
import { DownloadIcon } from './components/icons/DownloadIcon';
import { RefreshIcon } from './components/icons/RefreshIcon';

const App: React.FC = () => {
    const [processedData, setProcessedData] = useState<ProcessedStudent[] | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [className, setClassName] = useState<string | null>(null);

    const handleFileProcess = useCallback(async (file: File) => {
        setIsLoading(true);
        setError(null);
        setProcessedData(null);
        setClassName(null);
        setFileName(file.name);
        try {
            const { data, className: detectedClassName } = await processFile(file);
            setProcessedData(data);
            setClassName(detectedClassName);
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định. Vui lòng thử lại với file khác.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleDownload = useCallback(() => {
        if (processedData && className) {
            const exportFileName = `Da_Chuan_Hoa_${fileName?.replace(/\.[^/.]+$/, "") ?? 'Danh_Sach_Hoc_Sinh'}.xlsx`;
            exportToExcel(processedData, className, exportFileName);
        }
    }, [processedData, fileName, className]);

    const handleReset = () => {
        setProcessedData(null);
        setFileName(null);
        setError(null);
        setIsLoading(false);
        setClassName(null);
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">Công Cụ Chuẩn Hóa Dữ Liệu Học Sinh</h1>
                    <p className="text-slate-400 mt-2">Tải lên file Excel hoặc CSV để tự động chuẩn hóa các cột địa chỉ.</p>
                </header>

                <main className="bg-slate-800/50 rounded-xl shadow-lg ring-1 ring-white/10 p-6 min-h-[400px] flex flex-col justify-center items-center">
                    {isLoading && (
                        <div className="flex flex-col items-center gap-4">
                            <svg className="animate-spin h-12 w-12 text-amber-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <p className="text-slate-300 text-lg">Đang xử lý file <span className="font-semibold text-amber-400">{fileName}</span>...</p>
                        </div>
                    )}

                    {error && (
                         <div className="text-center text-red-200 bg-red-900/50 p-4 rounded-lg border border-red-500/30">
                            <p className="font-bold">Xử lý file thất bại!</p>
                            <p>{error}</p>
                            <button onClick={handleReset} className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">Thử lại</button>
                        </div>
                    )}
                    
                    {!isLoading && !processedData && !error && (
                        <FileUpload onFileSelect={handleFileProcess} />
                    )}

                    {!isLoading && processedData && (
                        <div className="w-full">
                            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                                <h2 className="text-2xl font-bold text-white">Kết quả chuẩn hóa</h2>
                                <div className="flex gap-3">
                                    <button onClick={handleReset} className="flex items-center gap-2 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors shadow">
                                        <RefreshIcon />
                                        <span>Tải file khác</span>
                                    </button>
                                    <button onClick={handleDownload} className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors shadow">
                                        <DownloadIcon />
                                        <span>Tải xuống Excel</span>
                                    </button>
                                </div>
                            </div>
                            <Header classInfo={className} />
                            <DataTable data={processedData} />
                        </div>
                    )}
                </main>
                <footer className="text-center mt-12 py-6 border-t border-slate-700/50">
                    <p className="text-slate-400 text-lg">Thiết kế bởi <span className="font-bold text-amber-400">Phạm Hùng Cường</span> - Giáo viên trường THPT Bình Minh</p>
                    <p className="text-slate-400 text-lg mt-1">SĐT: <span className="font-semibold text-amber-400">0912.74.7685</span></p>
                </footer>
            </div>
        </div>
    );
};

export default App;