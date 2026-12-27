import { useDropzone, type DropzoneOptions } from "react-dropzone";
export function FilePicker({
  label,
  ...options
}: DropzoneOptions & { label: string }) {
  const {
    getRootProps,
    getInputProps,
    acceptedFiles,
    fileRejections,
    isDragActive,
  } = useDropzone(options);
  return (
    <div className="dk-x">
      <div
        {...getRootProps({
          role: "button",
          className: "dk-picker",
          "aria-disabled": options.disabled,
          "data-active": isDragActive,
        })}
      >
        <input {...getInputProps()} />
        {label}
      </div>
      <div aria-live="polite">
        {acceptedFiles.map((f, i) => (
          <div key={i}>已选择 {f.name}</div>
        ))}
        {fileRejections.map(({ file, errors }, i) => (
          <div key={i} role="alert">
            {file.name} ·{" "}
            {errors
              .map(
                (e) =>
                  ({
                    "file-too-large": "超过大小限制",
                    "file-too-small": "文件过小",
                    "file-invalid-type": "类型不支持",
                    "too-many-files": "文件过多",
                  })[e.code] ?? e.message,
              )
              .join("，")}
          </div>
        ))}
      </div>
    </div>
  );
}
