# 快速开始

## 安装

使用你喜欢的包管理器安装组件：

::: code-group

```bash [npm]
npm install cotc-signature-pad
```

```bash [pnpm]
pnpm add cotc-signature-pad
```

```bash [yarn]
yarn add cotc-signature-pad
```

:::

## 基本使用

```html
<canvas id="signature"></canvas>
```

```typescript
import SignaturePad from 'cotc-signature-pad';

const pad = new SignaturePad('signature', {
  width: 400,
  height: 200
});
```

## TypeScript 支持

所有组件都提供完整的 TypeScript 类型定义：

```typescript
import SignaturePad, { SignaturePadOptions } from 'cotc-signature-pad';

const options: SignaturePadOptions = {
  width: 400,
  height: 200,
  panColor: '#000000',
  backgroundColor: '#ffffff'
};

const pad = new SignaturePad('signature', options);
```
