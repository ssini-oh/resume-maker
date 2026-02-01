import React, { useCallback, useState } from 'react';
import { Upload, X, FileText, Loader2, Sparkles } from 'lucide-react';

interface AIImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File) => Promise<void>;
}

export default function AIImportModal({
  isOpen,
  onClose,
  onUpload,
}: AIImportModalProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) await processFile(file);
  }, []);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await processFile(file);
  };

  const processFile = async (file: File) => {
    // Validate file type
    const validTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/jpg',
    ];
    if (!validTypes.includes(file.type)) {
      alert('PDF 또는 이미지 파일만 업로드 가능합니다.');
      return;
    }

    try {
      setIsLoading(true);
      setLoadingStep('파일을 분석하고 있습니다...');
      await onUpload(file);
    } catch (error) {
      console.error(error);
      alert('파일 처리 중 오류가 발생했습니다.');
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-all duration-300'>
      <div
        className='relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200'
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className='flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-blue-50'>
          <div className='flex items-center gap-2'>
            <div className='p-2 bg-white rounded-lg shadow-sm'>
              <Sparkles className='w-5 h-5 text-purple-600' />
            </div>
            <div>
              <h2 className='text-lg font-bold text-gray-900'>
                AI 이력서 자동 완성
              </h2>
              <p className='text-xs text-gray-500'>
                기존 이력서를 업로드하면 자동으로 만들어드려요
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className='p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50'
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className='p-8'>
          {isLoading ? (
            <div className='flex flex-col items-center justify-center py-8 space-y-4'>
              <div className='relative'>
                <div className='absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-20'></div>
                <div className='relative p-4 bg-blue-50 rounded-full'>
                  <Loader2 className='w-8 h-8 text-blue-600 animate-spin' />
                </div>
              </div>
              <div className='text-center space-y-1'>
                <p className='text-lg font-semibold text-gray-900'>
                  AI가 이력서를 분석 중입니다
                </p>
                <p className='text-sm text-gray-500'>{loadingStep}</p>
              </div>
            </div>
          ) : (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                relative flex flex-col items-center justify-center py-12 px-4
                border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer
                ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50 scale-[0.99]'
                    : 'border-gray-200 hover:border-blue-400 hover:bg-gray-50'
                }
              `}
            >
              <input
                type='file'
                className='absolute inset-0 w-full h-full opacity-0 cursor-pointer'
                onChange={handleFileSelect}
                accept='.pdf,.jpg,.jpeg,.png'
              />

              <div
                className={`
                    p-4 rounded-full mb-4 transition-colors duration-200
                    ${isDragging ? 'bg-blue-100' : 'bg-gray-100'}
                `}
              >
                <Upload
                  className={`
                        w-8 h-8 transition-colors duration-200
                        ${isDragging ? 'text-blue-600' : 'text-gray-400'}
                    `}
                />
              </div>

              <h3 className='text-lg font-semibold text-gray-900 mb-2'>
                파일을 여기에 드래그하거나 클릭하세요
              </h3>
              <p className='text-sm text-gray-500 text-center max-w-xs'>
                PDF, JPG, PNG 파일 지원
                <br />
                <span className='text-xs text-gray-400 mt-1 block'>
                  (이미지 파일은 텍스트가 선명할수록 정확도가 높아집니다)
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        {!isLoading && (
          <div className='px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-center'>
            <p className='flex items-center gap-1.5 text-xs text-gray-400'>
              <FileText size={12} />
              개인정보는 안전하게 보호되며 분석 후 즉시 파기됩니다
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
