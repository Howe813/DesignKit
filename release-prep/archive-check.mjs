export async function exerciseArchive(p, cfg, guard, res, width) {
  await guard();
  await p.snapshot();
  await p.click('text="归档"');
  await p.waitForFunction(() => document.body.innerText.includes("报告已归档"));
  await p.screenshot({ path: cfg.dir + "/archived-" + width + ".png" });
  const ok = await p.evaluate(
    () =>
      document.querySelector(".dk-toast")?.getAnimations().length === 0 &&
      document.documentElement.scrollWidth <= innerWidth,
  );
  await p.snapshot();
  await p.click('text="撤销"');
  await p.waitForFunction(
    () =>
      document.body.innerText.includes("收件箱") &&
      !document.querySelector(".dk-toast"),
  );
  res.push({
    label: "归档减动、撤销与焦点 " + width,
    ok:
      ok &&
      (await p.evaluate(() => document.activeElement.innerText === "归档")),
  });
  await p.snapshot();
  await p.click('text="归档"');
  await p.snapshot();
  await p.click('loc=role:button[name="关闭通知"]');
  await p.snapshot();
  await p.click('text="恢复到收件箱"');
  res.push({
    label: "关闭通知后仍可恢复 " + width,
    ok: await p.evaluate(
      () =>
        document.body.innerText.includes("收件箱") &&
        !document.querySelector(".dk-toast"),
    ),
  });
}
