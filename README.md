# HTS — Digital Systems 2D/3D Interactive Lab (HCMUT)

Bộ mô phỏng mạch số tương tác 2D/3D dùng cho môn **Hệ thống số (Digital Systems)** tại Trường Đại học Bách Khoa TP.HCM (HCMUT). Chạy trực tiếp bằng cách mở file `.html` trên trình duyệt (**double-click**), không cần cài đặt hay build tool.

## Cách mở nhanh
1. Mở file **`index.html`** bằng trình duyệt (Chrome, Edge, Firefox) để vào trang chủ danh mục bài lab.
2. Chọn bài mô phỏng muốn thực hành hoặc chuyển nhanh giữa các bài qua thanh điều hướng trên cùng.

## Danh sách 12 bài Lab
| Mã | Tên bài mô phỏng | File | Linh kiện / Khái niệm chính |
|---|---|---|---|
| **LAB-01** | Giải mã BCD-to-7-Segment | `7segLED.html` | `IC SN74LS47N`, Common-Anode, Open-Collector, LED 7 đoạn |
| **LAB-02** | IC 7445 điều khiển Relay K2 (+24V) | `Mô phỏng 3D IC 7445 điều khiển Relay K2 (+24V).html` | `IC 7445`, Relay `K2 (+24V)`, Diode dập xung ngược |
| **LAB-03** | Mạch Output Totem-pole & Open-collector | `Mô phỏng 3D Mạch Output Totem-pole & Open-collector.html` | Tầng đẩy/kéo `Totem-pole`, `Open-collector`, Pull-up `1kΩ` |
| **LAB-04** | Kiến trúc 9 lớp TFT-LCD & Điểm ảnh RGB | `LCD.html` | `Backlight`, `Polarizer`, `Liquid Crystal`, `TFT MOSFET`, `RGB` |
| **LAB-05** | 10 Bài Học Ghép Tầng & MSI | `Cascade.html` | `74HC85`, `74LS194`, Bus 3-State (`Hi-Z`), Timing 2D, 12 Đề thi |
| **LAB-06** | Mạch Nhập Bàn Phím 3 Chữ Số | `mach-nhap-ban-phim-3d-2d.html` | `74LS147`, One-Shot `20ms`, `JK Ring Counter`, `D-FF`, `4.96V` |
| **LAB-07** | Thanh ghi 4-bit 74ALS173 | `74ALS173.html` | D Flip-Flop, Tri-State Output, Clock, Master Reset |
| **LAB-08** | Bộ đếm lên/xuống 4-bit 74LS193 | `code.html` | CPU/CPD, Reset/Preset bất đồng bộ, MOD-40 |
| **LAB-09** | Cổng AND, NOR và NOT | `AND NOR NOT ....html` | Diode Logic, cổng AND/NOR/NOT |
| **LAB-10** | Ghép tầng MUX và giảm kích thước | `khequa nha.html` | Multiplexer, ghép tầng MUX |
| **LAB-11** | Thanh ghi dịch & Bộ đếm vòng/Johnson | `johnsonringcounter.html` | Shift Register, Ring Counter, Johnson Counter, LFSR |
| **LAB-12** | Phân tích thời gian mạch tuần tự & f<sub>max</sub> | `timediagram_maxT.html` | Timing Diagram, t<sub>pd</sub>, t<sub>comb</sub>, t<sub>su</sub>, chu kỳ clock tối thiểu |

## Cấu trúc thư mục
```text
HTS/
├── index.html                                              # Trang chủ hub danh mục bài lab
├── lab-theme.css                                           # Hệ thống thiết kế dùng chung (Dark/Light tokens)
├── shared/
│   ├── ui.js                                               # Toast, flash hiệu ứng, đổi theme sáng/tối
│   └── scene3d.js                                          # Helper Three.js & ResizeObserver
├── 7segLED.html
├── 74ALS173.html
├── Cascade.html
├── code.html
├── johnsonringcounter.html
├── timediagram_maxT.html
├── LCD.html
├── mach-nhap-ban-phim-3d-2d.html
├── Mô phỏng 3D IC 7445 điều khiển Relay K2 (+24V).html
├── Mô phỏng 3D Mạch Output Totem-pole & Open-collector.html
└── README.md
```
