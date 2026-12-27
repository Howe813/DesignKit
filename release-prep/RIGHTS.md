# 权利与来源

Mose 与 BoardUI 仅参考公开交互，新增示例独立实现，详见[来源范围](SOURCES.md)。

公开查阅不授予自有源码的开源许可或额外再分发权。第三方内容适用各自的许可。维护者须核验作者、雇佣或委托权属与衍生关系。新增外部代码、字体、图标、文案、视频和数据需逐项登记作者、原始 URL、版本或提交、许可原文、修改内容、再分发范围及署名位置。未知、仅可在线查看、受登录或付费约束的材料不得收录。

- 运行时依赖和 AffectUI 的版权与许可原文见 [THIRD_PARTY.md](../THIRD_PARTY.md)。src/visuals 中的上游组件保留原许可与来源链接。示例使用本地数据。设计规范与官方文档链接用于说明来源，未收录研究截图或第三方站点归档。
- 离线包内的 NOTICES.txt 汇总实际打包模块的许可证，包括 React、React DOM、Scheduler 与 Lucide 的 ISC 和 MIT 声明。分发时须随包保留。自行部署构建站点前也请执行 npm run build:offline，随站提供该文件。
- 开发与可选平台依赖的版本、完整性及许可标识见 [package-lock.json](../package-lock.json)。TypeScript 适用 Apache-2.0，axe-core 适用 MPL-2.0，Vite 适用 MIT。combine-errors 3.0.4 的锁文件缺少许可字段，安装包内 License.md 标明 MIT，版权归 Matthew Mueller (2016)。其他依赖还包括 ISC、BSD-3-Clause、0BSD、BlueOak-1.0.0 与 MIT 或 CC0-1.0。工具依赖由安装者单独获取。重新分发工具或变更版本时须复核声明与源码提供义务。
