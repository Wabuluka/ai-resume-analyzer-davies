import React, {useCallback} from "react";
import {useDropzone} from "react-dropzone";
import {formatSize} from "~/utils/utils";

interface FileUploaderProps {
    onFileSelect? : (file: File | null) => void;
}

export const FileUploader = ({onFileSelect}: FileUploaderProps) => {

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0] || null
        onFileSelect?.(file);
    }, [])

    const maxFileSize = 20 * 1024 * 1024;
    const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
        onDrop,
        multiple: false,
        accept: { 'application/pdf': ['.pdf']},
        maxSize: 20 * 1024 * 1024,
    });

    const file = acceptedFiles[0] || null

    return (
        <div className={'w-full gradient-border'}>
            <div {...getRootProps()}>
                <input {...getInputProps()}/>
                <div className={'space-y-4 cursor-pointer'}>
                    {/*<div className={'mx-auto w-16 h-14 flex items-center justify-center'}>*/}
                    {/*    <img src={'/icons/info.svg'} />*/}
                    {/*</div>*/}
                    {
                        file ? (
                            <div className={'uploader-selected-file'} onClick={(e) =>e.stopPropagation() }>
                                <div className={'flex items-center justify-between space-x-3 w-full'}>
                                    <img src={'/images/pdf.png'} alt={'upload'} className={'size-10'} />
                                    <div className={'flex flex-col  space-x-3'}>
                                        <p className={'text-sm text-gray-700 font-medium truncate max-w-xs'}>{file.name}</p>
                                        <p className={'text-sm text-gray-500'}>{formatSize(file.size)}</p>
                                    </div>
                                    <button className={'p-2 cursor-pointer'} onClick={(e) =>onFileSelect?.(null)}>
                                        <img src={'/icons/cross.svg'} alt={'remove'} className={'w-4 h-4'} />
                                    </button>
                                </div>
                            </div>
                        ): (
                            <div>
                                <div className={'mx-auto w-16 h-16 flex items-center justify-center mb-2'}>
                                    <img src={'/icons/info.svg'} />
                                </div>
                                <p className={'text-lg text-gray-500'}>
                                    <span className={'font-semibold'}>Click to upload</span> or drag and drop
                                </p>
                                <p className={'text-lg text-gray-500'}>PDF (max {formatSize(maxFileSize)})</p>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    );
};
