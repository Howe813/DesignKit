const entries = [
  ["warp", "经纬拉伸", "网格"],
  ["pinch", "方阵收缩", "网格"],
  ["watch", "追光瞳孔", "光点"],
  ["pillars", "浮动柱林", "立体"],
  ["twist", "扭转辐条", "折面"],
  ["settle", "横线归位", "线阵"],
  ["gaze", "向心短针", "线阵"],
  ["gears", "咬合轮轴", "网格"],
  ["shear", "斜切折片", "折面"],
  ["curtain", "开合帘幕", "条带"],
  ["cells", "方格生长", "网格"],
  ["rise", "攀升阶梯", "折线"],
  ["mountain", "错峰山脊", "折线"],
  ["shutter", "方窗快门", "折面"],
  ["bloom", "花瓣舒展", "花纹"],
  ["iris", "弧月光圈", "花纹"],
  ["quatrefoil", "四叶旋花", "花纹"],
  ["fork", "三岔蜂巢", "网格"],
  ["lift", "翘角纸片", "折面"],
  ["fill", "菱形潮位", "折面"],
  ["beam", "聚光束", "条带"],
  ["sphere", "球面透镜", "立体"],
  ["swell", "短线涌浪", "线阵"],
  ["flip", "翻牌波带", "折面"],
  ["glow", "灯条余辉", "线阵"],
  ["pop", "气泡弹跳", "光点"],
  ["blinds", "旋转百叶", "条带"],
  ["current", "斜流波纹", "线阵"],
  ["magnet", "磁吸微粒", "光点"],
] as const;
export const textureEffects: readonly {
  readonly id: string;
  readonly title: string;
  readonly category: string;
}[] = entries.map(([key, title, category]) => ({
  id: "texture-" + key,
  title,
  category,
}));
export type TextureKey = (typeof entries)[number][0];
