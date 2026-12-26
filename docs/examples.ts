export const examples: Record<string, string> = {
  TaskProgress:
    '<TaskProgress label="整理月报" done={2} total={3} status="待批准" />',
  ToolCall:
    '<ToolCall name="核对记录" status="已完成" parameters="本月" result="104 笔" />',
  ActionApproval: "<ActionApproval state={state} dispatch={dispatch}/>",
  reviewAction:
    'const [state,dispatch]=React.useReducer(reviewAction,{action:"导出",summary:"本地模拟",target:"月报.csv",revision:1,phase:"pending"})',
  DataTable:
    '<DataTable label="价格" rows={[{id:"BTC",price:63000}]} rowKey={r=>r.id} columns={[{label:"币种",get:r=>r.id},{label:"价格",numeric:true,get:r=>r.price}]} />',
  RollingNumber: "<RollingNumber value={1200.85} digits={2} />",
  Tooltip: '<Tooltip label="按订单成交时间统计">口径</Tooltip>',
  Button:
    '<Button busy={saving} variant="primary" onClick={save}>保存</Button>',
  Field:
    '<Field label="项目名称" value={name} error={error} onChange={e=>setName(e.target.value)} />',
  Dialog:
    '<Dialog title="编辑" open={open} onClose={()=>setOpen(false)}>…</Dialog>',
  Toast:
    "{saved && <Toast dismiss={()=>setSaved(false)} undo={restore}>已保存</Toast>}",
  OTP: "<OTP value={code} onChange={setCode} length={6} />",
  Calendar: "<Calendar value={day} onChange={setDay} />",
  Dropzone: '<Dropzone accept={[".csv"]} limit={1048576} onFile={setFile} />',
  Sortable: "<Sortable items={uniqueNames} onChange={setNames} />",
  Carousel: '<Carousel label="预览" slides={["第一步","第二步"]} />',
  Navigation: '<Navigation label="主导航"><a href="/">首页</a></Navigation>',
  CommandPalette:
    '<CommandPalette open={open} onClose={()=>setOpen(false)} commands={[{label:"返回首页",run:()=>location.assign("/")}]} />',
  Layout: '<Layout kind="single"><h2>项目设置</h2><p>仅本机可见</p></Layout>',
  Accordion:
    '<Accordion items={[{ title: "保存位置", body: "当前浏览器" }]} />',
};
