import React, { useState, useEffect } from "react";

import { Dropzone } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
export default function View() {
  const [file, choose] = useState<File>();
  return (
    <section>
      <h2>添加对账单</h2>
      <Dropzone onFile={choose} />
      {file && (
        <p>
          本地文件 {file.name}，{file.size} 字节，未上传
        </p>
      )}
    </section>
  );
}
