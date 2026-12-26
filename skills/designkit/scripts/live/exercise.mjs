export async function exercise(p, cfg, guard, res) {
  const root = cfg.dir + "/";
  const fs = await import("node:fs/promises");
  async function check(label, fn) {
    let ok = await p.evaluate(fn);
    res.push({ label, ok });
    console.log(label, ok);
  }
  async function goto(name) {
    await p.goto(cfg.url + "?page=" + name);
    await guard();
    await p.snapshot();
  }
  async function click(sel) {
    await guard();
    await p.snapshot();
    await p.click(sel, { timeout: 2500 });
  }
  const key = (k) => p.keyboard.press(k);
  await p.cdp("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await goto("ledger");
  await p.selectOption("select[aria-label=资产]", "BTC");
  await check(
    "按资产筛选",
    () =>
      document.querySelectorAll("tbody tr").length === 21 &&
      location.search.includes("BTC"),
  );
  await click("th:nth-child(3) button");
  await check(
    "金额排序",
    () => document.querySelector("th:nth-child(3)").ariaSort === "ascending",
  );
  await click("tbody tr:first-child button");
  await check("成交详情", () => !!document.querySelector("dialog[open]"));
  await key("Escape");
  await check("焦点归还", () =>
    document.activeElement.classList.contains("asset"),
  );
  await key("Control+k");
  await check("快捷键聚焦", () => document.activeElement.role === "combobox");
  await key("ArrowDown");
  await key("Enter");
  await check("方向键跳转", () => location.search.includes("projects"));
  await click("main button.dk-primary");
  await key("Tab");
  await key("Tab");
  await key("Tab");
  await key("Tab");
  await check("焦点保留", () =>
    document.querySelector("dialog[open]").contains(document.activeElement),
  );
  await click("dialog[open] button[type=submit]");
  await check(
    "空名称错误",
    () => !!document.querySelector("[aria-invalid=true]"),
  );
  await p.fill("dialog[open] input", "DesignKit QA");
  await key("Escape");
  await click("main button.dk-primary");
  await check(
    "草稿恢复",
    () => document.querySelector("dialog[open] input").value === "DesignKit QA",
  );
  await key("Enter");
  await p.screenshot({ path: root + "project.png" });
  await click("dialog[open] button[type=submit]");
  await check("项目创建", () =>
    document.querySelector("main").innerText.includes("DesignKit QA"),
  );
  await click('text="撤销"');
  await check(
    "撤销",
    () => !document.querySelector("main").innerText.includes("DesignKit QA"),
  );
  await key("Escape");
  await goto("forms");
  await p.fill("input[inputmode=numeric]", "12 3-４567");
  await check(
    "验证码规范化",
    () => document.querySelector("input[inputmode=numeric]").value === "123456",
  );
  await click('text="隐私说明"');
  await check("提示可见", () => !!document.querySelector("[role=tooltip]"));
  await key("Escape");
  await goto("date");
  await click("button[aria-label=下月]");
  await key("Tab");
  await key("ArrowRight");
  await key("Enter");
  await check(
    "翻月与选中",
    () => !!document.querySelector(".dk-days [aria-pressed=true]"),
  );
  await fs.writeFile(root + "demo.csv", "id,value\n1,20");
  await p.setInputFiles("input[type=file]", [root + "demo.csv"]);
  await check("选择本地文件", () =>
    document.body.innerText.includes("demo.csv"),
  );
  await goto("sort");
  await p.dragAndDrop(
    'button[aria-label="拖动或用上下键移动检查数据"]',
    'button[aria-label="拖动或用上下键移动发送报告"]',
  );
  await check(
    "指针拖拽",
    () =>
      document.querySelectorAll(".dk-sort span")[2].innerText === "检查数据",
  );
  await p.focus('button[aria-label="拖动或用上下键移动检查数据"]');
  await key("ArrowUp");
  await check(
    "键盘排序",
    () =>
      document.querySelectorAll(".dk-sort span")[1].innerText === "检查数据",
  );
  await click('text="下一页"');
  await p.waitForFunction(
    () => document.querySelector(".dk-track").scrollLeft > 0,
  );
  await check(
    "轮播滚动",
    () => document.querySelector(".dk-track").scrollLeft > 0,
  );
  await goto("patterns");
  for (const label of ["单栏", "F 型", "Z 型", "仪表盘", "圣杯", "手风琴"]) {
    await click('text="' + label + '"');
    const kind = {
      单栏: "single",
      "F 型": "f",
      "Z 型": "z",
      仪表盘: "dashboard",
      圣杯: "grail",
      手风琴: "accordion",
    }[label];
    const ok = await p.evaluate(
      (k) => !!document.querySelector(".stage .dk-" + k),
      kind,
    );
    res.push({ label, ok });
  }
  await click('summary:text-is("BTC")');
  await click('summary:text-is("ETH")');
  await check(
    "手风琴互斥",
    () => document.querySelectorAll("details[open]").length === 1,
  );
  await goto("ledger");
  await check(
    "导航六层遮罩",
    () =>
      Array.from(document.querySelectorAll(".dk-blur i"))
        .map((i) =>
          getComputedStyle(i).maskImage === "none"
            ? "none"
            : getComputedStyle(i).backdropFilter,
        )
        .join(",") ===
      "blur(0px),blur(2px),blur(4px),blur(8px),blur(16px),blur(24px)",
  );
  await key("Tab");
  await key("Tab");
  await p.screenshot({ path: root + "focus.png" });
  await check(
    "可见焦点",
    () => getComputedStyle(document.activeElement).outlineStyle !== "none",
  );
  await p.cdp("Emulation.setTouchEmulationEnabled", { enabled: true });
  await p.cdp("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    mobile: true,
    deviceScaleFactor: 1,
  });
  await p.cdp("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await p.snapshot();
  const coords = await p.evaluate(() => {
    let { x, y } = document.querySelector(".mobile").getBoundingClientRect();
    return [{ x: x + 22, y: y + 22 }];
  });
  await p.cdp("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: coords,
  });
  await p.cdp("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await p.waitForSelector("dialog[open]");
  await check("触摸菜单", () => !!document.querySelector("dialog[open]"));
  await check(
    "减弱动态",
    () =>
      getComputedStyle(document.querySelector(".mobile")).transitionDuration ===
        "0s" &&
      getComputedStyle(document.querySelector("dialog[open]")).animationName ===
        "none",
  );
  await key("Escape");
  await goto("ai");
  await check(
    "初次待批准",
    () =>
      document.querySelector(".dk-approval>.dk-row>[role=status]").innerText ===
        "待批准" && document.querySelector("progress").value === 2,
  );
  await click('text="模拟核对超时"');
  await check(
    "超时阻止审批",
    () =>
      !document.querySelector(".dk-approval") &&
      document.querySelector("progress").value === 1,
  );
  await key("Enter");
  await click('text="重试"');
  await check(
    "工具重试恢复",
    () =>
      document.activeElement.ariaExpanded === "true" &&
      document.querySelector("progress").value === 2 &&
      document
        .querySelector(".dk-call:nth-of-type(2)")
        .innerText.includes("USDT"),
  );
  await key("Enter");
  await p.snapshot();
  await p.focus(".dk-approval>.dk-row button");
  await key("Enter");
  await key("Escape");
  await check(
    "审批焦点归还",
    () => document.activeElement.innerText === "审阅操作",
  );
  await key("Enter");
  await p.screenshot({ path: root + "ai-dialog.png" });
  await key("Tab");
  await key("Enter");
  await check(
    "拒绝不执行",
    () =>
      document.activeElement.innerText === "重新提议" &&
      document
        .querySelector(".dk-approval>.dk-row>[role=status]")
        .innerText.includes("已拒绝"),
  );
  await p.screenshot({ path: root + "ai-rejected.png" });
  await key("Enter");
  await key("Enter");
  await click('text="批准本版"');
  await check(
    "批准后仍待执行",
    () =>
      document.activeElement.innerText === "模拟执行" &&
      document.querySelector("progress").value === 2,
  );
  await p.snapshot();
  await p.fill(".dk-approval input", "复核.csv");
  await check(
    "修改后原授权失效",
    () =>
      document
        .querySelector(".dk-approval>.dk-row>[role=status]")
        .innerText.includes("原授权失效") &&
      !document.querySelector(".dk-approval").innerText.includes("模拟执行"),
  );
  await p.screenshot({ path: root + "ai-invalid.png" });
  await p.fill(".dk-approval input", "12月成交汇总.csv");
  await check(
    "恢复旧值仍须重审",
    () =>
      document.querySelector(".dk-approval>.dk-row button").innerText ===
      "审阅操作",
  );
  await click('text="审阅操作"');
  await key("Tab");
  await key("Tab");
  await key("Enter");
  await key("Enter");
  await check(
    "仅重批版本完成",
    () =>
      document.querySelector("progress").value === 3 &&
      document.querySelector(".dk-approval>.dk-row>[role=status]").innerText ===
        "模拟完成" &&
      document.querySelectorAll(".dk-call").length === 3,
  );
  await check(
    "审批减动窄屏",
    () =>
      getComputedStyle(document.querySelector(".dk-approval button"))
        .transitionDuration === "0s" && document.body.scrollWidth <= innerWidth,
  );
  await p.screenshot({ path: root + "ai-completed.png" });
  await click(".review-demo summary");
  await check("审阅历史保留旧版本", () => {
    const log = document.querySelector(".review-demo ol")?.innerText || "";
    return (
      log.includes("已拒绝") &&
      log.includes("授权失效") &&
      log.includes("模拟完成")
    );
  });
  await p.screenshot({ path: root + "ai-history.png" });
}
