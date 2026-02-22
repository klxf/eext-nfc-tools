# NFC 工具箱

NFC 实用工具合集

## 功能介绍

### 线圈天线计算器

扩展提供矩形线圈、圆形线圈两种类型的天线计算器，并支持自动绘图

支持直接在画布上选择坐标作为绘图参考点

|        矩形线圈绘制         |         圆形线圈绘制          |
|:---------------------:|:-----------------------:|
| ![](/images/rect.gif) | ![](/images/circle.gif) |

### LC谐振计算器

扩展支持以下计算方式：

1. 给定 片内谐振电容、外部谐振电容、天线电感 计算 谐振频率
2. 给定 片内谐振电容、外部谐振电容、谐振频率 计算 天线电感
3. 给定 片内谐振电容、天线电感、谐振频率 计算 外部谐振电容

### NXP NFC 设计工具

扩展移植并汉化了 NXP [NFC Antenna Design Hub](https://www.nxp.com.cn/products/rfid-nfc/nfc-hf/nfc-readers/nfc-antenna-design-hub:NFC-ANTENNA-DESIGN-TOOL)，通过 GUI，可以很容易地开始设计和模拟天线，它适用于市场上所有标准的恩智浦NFC读卡器IC

### 暗色模式支持 _`V1.3.0`_

![](/images/dark.png)

## 理论支持

- [《无源RFID电子标签天线理论与工程》](https://www.tup.com.cn/booksCenter/book_06898401.html)

## 开源许可

本扩展使用 [Apache License 2.0](https://choosealicense.com/licenses/apache-2.0/) 开源许可协议授权
