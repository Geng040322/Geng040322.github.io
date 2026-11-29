---
name: 耿王璟作品集
description: 真实影像与视觉作品的暗色展览
colors:
  paper: "#0a0d10"
  ink: "#eeeee7"
  muted: "#a4afae"
  subtle: "#778583"
  accent: "#cedda7"
  blue: "#b7ced5"
  line: "#ffffff24"
  surface: "#141a1d"
typography:
  display:
    fontFamily: "Manrope, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: "clamp(112px,13vw,184px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: "clamp(36px,4.45vw,64px)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.8
  small:
    fontSize: "14px"
    fontWeight: 400
  label:
    fontSize: "12px"
    fontWeight: 400
rounded:
  square: "0px"
spacing:
  space-1: "8px"
  space-2: "16px"
  space-3: "24px"
  space-4: "32px"
  space-6: "48px"
  space-8: "64px"
  gutter: "clamp(24px,6vw,96px)"
components:
  action-primary:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    rounded: "{rounded.square}"
    padding: "12px 0"
  action-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "12px 0"
  navigation:
    textColor: "{colors.ink}"
    height: "44px"
  project-row:
    textColor: "{colors.ink}"
    padding: "28px 0"
  arrow-control:
    textColor: "{colors.ink}"
    width: "44px"
    height: "44px"
  gallery-toggle:
    textColor: "{colors.muted}"
    padding: "12px 4px"
---

# Design System: 耿王璟作品集

## Overview

**Creative North Star: "暗色影像展览"**

以暗色影像展览为整体语言：暖白署名、深黑蓝环境、退后的两侧作品和克制的浅绿交互提示。作品保持视觉主角，文字导航、细线与大留白建立秩序。

本文件提取已实现样式，视觉依据为用户指定的 ZEK 网站及其截图。它记录当前实现，不声称复刻参考站源码；未来修改应沿用这里的实际令牌与交互约束。

**Key Characteristics:**
- 暗色环境与真实作品
- 暖白标题、灰绿说明、浅绿选中态
- 方角、细线、可手动控制的空间层级

## Colors

### Primary

- **浅绿提示 / accent**：主要文字入口、选中下划线、预览行与可见焦点。

### Secondary

- **雾蓝 / blue**：辅助箭头与部分导航悬停反馈；不铺满主背景。

### Neutral

- **深黑蓝 / paper**：全局背景基底。
- **暖白 / ink**：正文、署名和标题。
- **灰绿 / muted**：说明、上下文、媒体工具栏与细节文字。
- **暗灰绿 / subtle**：序号与次要元信息；不承担主要操作标签。
- **透明白细线 / line**：导航、条目与页尾分隔。
- **深色表面 / surface**：媒体占位与辅助容器。

背景另叠加低透明度绿色和紫色径向光场，完整写法见侧车文件。媒体中的白底标志等保留作品自身颜色。

**The Accent Rule.** 浅绿用于操作与状态提示；主视觉色彩交给作品。

## Typography

同一字族系统贯穿展示与正文。英文使用本地 Manrope ASCII 子集（400与600–800声明）；中文回退本机 PingFang SC、Hiragino Sans GB、Microsoft YaHei。禁用字体合成，不请求外部字体。

- **Display**：封面 GENG；桌面值见令牌，1000px以下为132px，600px以下为 clamp(96px,27vw,144px)，移动端行高1。
- **Headline**：章节标题；600px以下为36px。案例标题另用 clamp(30px,3.34vw,48px)，移动端30px。
- **Body**：说明正文；案例和关于我正文在600px以下降为14px。
- **Small / label**：导航、说明、序号和状态。功能小字下限12px，数字序号使用等宽数字特性。

源码少数标题和说明请求300或500字重，但未提供对应独立字体；此处不将它们定义为保证可用的新字重。

## Layout

共享内容容器最大宽1600px，左右留白使用 gutter。1000px以下留白32px，600px以下24px。顶栏桌面高96px，移动端88px；布局断点为1000px与600px。

目录使用大预览与有序列表；章节使用大图与作品条目；案例采用标题/说明双列和独立媒体画布。600px以下转单列，目录列表先于预览。11个章节级页面和27个独立案例遵循源PPT内容顺序，内容来源见 PRODUCT.md。

封面为五项精选作品展览，中央焦点加两侧透视预览；标题、缩略选择和前后控制位于下方。摄影可切换空间/平铺，平铺桌面三列，1000px以下两列。

## Elevation & Depth

空间深度主要来自透视和遮罩，不是圆角浮卡。展览透视桌面1500px，移动端1000px；中央作品带单一阴影，侧翼以 translateZ 与 rotateY 后退。摄影平铺取消透视和阴影。

反馈曲线为 cubic-bezier(.23,1,.32,1)。按压120ms，展览变换260ms，图片切换160ms，查看器进入200ms，页面进入220ms。键盘使用时取消相关位移和轮播过渡；prefers-reduced-motion 取消动画与过渡。没有自动轮播。

## Shapes

方角按钮与画布，细线分隔，选择状态用下划线而非胶囊底色。焦点环为浅绿3px、外偏移5px；媒体放大按钮改为内偏移4px，保持焦点完整可见。封面角标使用短直线框定中央作品。

媒体画布、章节主图、目录预览图片和个人肖像使用静态 clip-path:inset(0)，将绘制限制在实际画布内，防止中等宽度屏幕出现绘制溢出；它不参与动画。

## Components

- **文字入口**：主入口浅绿，次入口暖白；透明背景、底部1px灰线、最小高度48px。悬停变浅绿，按压 scale(.98)。当前级联覆盖了早期填充按钮样式。
- **顶部导航**：三个文字链接，至少44px高；当前页用浅绿2px下划线；移动端12px。
- **作品条目**：序号、作品标题、说明和箭头，细线分隔；细指针悬停/焦点更新预览，选中标题浅绿。原生链接通往独立案例。
- **展览控制**：44px方形箭头按钮；缩略按钮通过 aria-pressed 与浅绿底线表达选中。支持左右方向键、触屏横滑和URL选择状态。
- **空间/平铺切换**：文字标签与1px选中下划线，最小44px高；平铺模式中每件作品均可进入案例。
- **案例说明**：有创作内容、备注、证明或发布链接时才显示说明区；全部为空时省略整区。
- **媒体与查看器**：案例完整图片、视频及摄影采用 contain；封面精选预览当前采用 cover。视频点击后播放，原生 controls，preload=none；离开页面暂停。原生 dialog 展示单张作品或证明，可返回/关闭及切换适应屏幕/原尺寸。

没有表单、输入框或通用标签组件，侧车不虚构这些组件。可渲染片段保留真实视觉状态；轮播和对话框的完整行为以 src/app.js 为准。

## Do's and Don'ts

### Do

- Do 使用真实作品及对应来源；保留完整案例媒体的原始比例。
- Do 保持功能小字至少12px，交互焦点清晰可见。
- Do 同时提供显式切换按钮、键盘操作和减少动态效果支持。

### Don't

- Don't 恢复浅色主界面、滑雪装饰、大圆入口或圆角卡片。
- Don't 自动播放展览轮播或预下载视频。
- Don't 将封面缩略展示的裁切方式套用到案例完整媒体。

来源：src/styles.css → src/exhibition.css 的最终级联；src/app.js；src/build.py；docs/redesign-plan.md 的 Direction contract。令牌记录实现，不替代浏览器验收。favicon 为独立SVG资产，背景、字形与点缀分别沿用 paper、ink、accent。
