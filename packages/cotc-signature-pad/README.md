# SignaturePad

基于 JavaScript/TypeScript 的签名板组件，支持触摸和鼠标操作，适用于在网页上收集用户签名。

## 安装

```bash
npm install cotc-signature-pad
# 或
pnpm add cotc-signature-pad
```

## 使用方法

```html
<canvas id="canvasId"></canvas>
```

```typescript
import SignaturePad from 'cotc-signature-pad';

const signaturePad = new SignaturePad('canvasId', {
  width: 400,
  height: 200,
  panColor: '#ff0000',
  backgroundColor: '#ffffff'
});

// 获取签名数据（Base64 PNG 格式）
const base64Data = signaturePad.getImage();

// 清空签名
signaturePad.clear();

// 撤销上一笔
signaturePad.undo();

// 重做
signaturePad.redo();

// 销毁实例（移除事件监听）
signaturePad.destroy();
```

## 配置选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `width` | `number` | `300` | 画布宽度（像素） |
| `height` | `number` | `150` | 画布高度（像素） |
| `panColor` | `string` | `'#000000'` | 笔迹颜色 |
| `backgroundColor` | `string` | `'transparent'` | 画布背景色 |

## 方法

| 方法 | 返回值 | 说明 |
|------|--------|------|
| `getImage()` | `string` | 返回签名的 Base64 PNG 数据 |
| `clear()` | `void` | 清空签名板 |
| `undo()` | `void` | 撤销上一笔 |
| `redo()` | `void` | 重做上一笔 |
| `destroy()` | `void` | 移除事件监听并清理 |

## 许可证

ISC
