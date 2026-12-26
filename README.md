# DesignKit

中文交互手册和本地组件包。需要 Node 22.12+、npm 和现代浏览器，React 18.3 或 19。包采用 ESM，使用原生 dialog、inert、details 分组及容器查询。仅供本地安装，未发布到 npm。

## 从源码运行

~~~powershell
npm ci
npm run build
npm run preview
~~~

打开 http://127.0.0.1:4186/ 。开发模式用 npm run dev，地址 http://127.0.0.1:5186/ 。组件 API 页使用 tsc 输出的声明，修改导出后重新构建。启动预览需要端口空闲。

- [交易记录](http://127.0.0.1:4186/?page=ledger) 用公式生成 104 条模拟成交，无真实报价、账户或订单。调整筛选，点表头排序，点币种看明细，导出当前筛选的 CSV。手机将价格、时间、数量收进详情。
- [创建项目](http://127.0.0.1:4186/?page=projects) 将草稿和项目名写入当前源 localStorage，支持撤销。使用虚构名称，查询参数可出现在浏览历史。
- Ctrl K 或 ⌘ K 搜索组件英文名或中文页名。查看 API 可复制用法和类型，示例中的状态和回调由调用者传入。文件和验证码示例不连接服务器。
- [布局模式](http://127.0.0.1:4186/?page=patterns) 可切换六种布局。[接入指南](http://127.0.0.1:4186/?page=start) 提供安装、原生表单和规范下载。

## 安装到已有项目

在本仓库运行 npm pack。到消费项目使用以下命令，按本地位置替换路径。

~~~powershell
npm install "../DesignKit/howeg-designkit-1.1.0.tgz"
~~~

~~~tsx
import { Button, Field } from '@howeg/designkit'
import '@howeg/designkit/styles.css'

export function Search() {
  return <form className="dk" role="search" method="get">
    <Field label="项目名" name="q" required />
    <Button variant="primary" type="submit">搜索</Button>
  </form>
}
~~~

样式已引入令牌。根节点默认跟随系统，也可指定 data-theme="light" 或 "dark"。仅用变量时引入 @howeg/designkit/tokens.css，跨栈数据从 @howeg/designkit/tokens.json 读取。light 和 dark 中引用 base 的名字需先解析。无打包器可保持 src/styles.css 和 tokens/tokens.css 相对目录，通过 link 加载 src/styles.css，参考源码 native.html。CSS 不会给原生 HTML 添加 React 事件。

## API 约定

- Button 默认 type="button"，busy 时禁用。Field 接收原生输入属性以及 label、hint、error。Dialog 和 CommandPalette 受控，onClose 需要更新 open。Navigation 传 label，控件作为 children。
- Toast 设置 delay=0 可保留到手动关闭。Tooltip 由 Floating UI 定位，不能承载关键说明或可操作内容。OTP 为单个数字输入，交由业务验证。RollingNumber 仅格式化显示，不用于财务运算。
- Carousel 接收 slides，移动端可滑动。Sortable 的 items 是唯一字符串，支持拖动、上下键和独立按钮。Calendar 使用本地 YYYY-MM-DD，空串代表未选。Dropzone 只回调 File，accept 是扩展名数组，limit 按字节计。生产上传需服务端独立验证。
- DataTable 的 rowKey 和列 label 需分别唯一。get 返回排序原值，render 提供显示内容。适用于可一次载入的列表。Layout 的 kind 可取 z、f、grail、single、dashboard，Accordion 的 items 由唯一 title 和 body 组成。

## 实时验收

用 npm run verify:handbook 构建并在临时隔离源实测手册。其他项目可用 npm run verify -- --url http://127.0.0.1:4297/ --ready main --expect 结算资料，替换为实际页面与就绪文字。[独立工具说明](skills/designkit/scripts/live/README.md) 包含可复制命令、参数与修复流程。npm run pack:review 单独打包。历史报告仅供回看。

## 开发与验收

源码内先读 DESIGN.md、skills/designkit/SKILL.md、tokens/tokens.json。四种工具的项目级安装见 adapters/README.md。源资料、技能、站点和验收记录不打入组件包。npm test 实际打包，创建独立 .consumer-* 目录并安装、类型检查、静态渲染和构建。

## 1.1.0 新增任务审批

[直接打开演示](http://127.0.0.1:4186/?page=ai)。在 1.0.0 基础上新增 TaskProgress、ToolCall、ActionApproval 和纯函数 reviewAction。演示不连接账户、模型或外部工具。展开核对步骤可看输入和结果，模拟超时后可重试。审批只针对当前版本，拒绝或完成后可重新提议，审批记录随页面卸载丢弃。

~~~tsx
import React from 'react'
import { TaskProgress, ToolCall, ActionApproval, reviewAction, type ActionApprovalState } from '@howeg/designkit'
import '@howeg/designkit/styles.css'

const initial: ActionApprovalState = {
  target:'汇总.csv', action:'写入成交汇总', summary:'仅在内存模拟',
  phase:'pending', revision:1
}

export function Review() {
  const [state, dispatch] = React.useReducer(reviewAction, initial)
  return <div className="dk">
    <TaskProgress label="月报" done={state.phase === 'completed' ? 2 : 1} total={2} status={state.phase} />
    <ToolCall name="读取明细" status="已完成" parameters="本月" result="示例记录" />
    <ActionApproval state={state} dispatch={dispatch} />
  </div>
}
~~~

目标、动作或摘要变化必须发送 edit 事件，包含 target，按需附 action 和 summary。每次变更新增版本号，改回旧内容同样需要重审。approve、reject、complete、restart 事件都带 revision，旧版本和非法顺序会被忽略。该状态机仅用于本地 UI 演示。真实审批须由受信服务端将主体、完整参数及版本绑定，并独立校验权限和幂等性。
## 页面模板与设计参考库

构建并启动预览，进入「接入指南」切换四种模板。源码入口 docs/workflows.tsx 导出 Workflow。侧栏或手机目录的「设计参考库」提供检索和归档试用。离线图帧生成见下方交付说明。

[离线检索与验收](release-prep/README.md) · [贡献与迁移](release-prep/CONTRIBUTING.md) · [权利清单](release-prep/RIGHTS.md)
