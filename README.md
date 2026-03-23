# 🛒 線上商城系統 (Online Mall)

這是一個使用 **Spring Boot + React** 開發的前後端分離電商系統，實作完整購物流程，包含商品瀏覽、購物車、訂單建立與金流整合。

本專案主要用於練習現代 Web 開發架構，涵蓋 RESTful API 設計、資料庫操作與前後端整合。

---

## ✨ 系統畫面（UI）

>（建議放截圖，會大加分）

### 商品列表
![alt text](image.png)

### 購物車
![alt text](image-1.png)

---

## 🚀 系統功能

### 商品管理
- 商品列表顯示
- 新增商品
- 刪除商品
- 商品圖片顯示

### 購物車
- 加入購物車
- 修改商品數量
- 移除商品
- 即時計算總價

### 訂單 / 金流
- 建立訂單
- Stripe 金流整合（測試模式）

---

## 🧰 使用技術

### 前端
- React
- Vite
- React Router
- Fetch API

### 後端
- Java
- Spring Boot
- Spring Data JPA
- Maven

### 資料庫
- MySQL

### 其他
- Docker（MySQL）
- Stripe Payment API

---

## 📦 專案架構


online-mall
│
├─ backend
│ ├─ controller
│ ├─ entity
│ ├─ repository
│ └─ OnlineMallApplication
│
└─ mall-frontend
├─ src
│ ├─ App.jsx
│ ├─ ProductsPage.jsx
│ ├─ CartPage.jsx
│ └─ AdminPage.jsx


---

## 🔄 系統流程


商品列表
↓
加入購物車
↓
購物車
↓
結帳
↓
Stripe付款
↓
建立訂單


---

## 🐳 資料庫設定（MySQL + Docker）

建議使用 Docker 快速啟動 MySQL：

```bash
docker run -d \
  --name mysql-mall \
  -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=onlinemall \
  mysql:8
資料庫連線資訊
Host: localhost
Port: 3306
Database: onlinemall
Username: root
Password: root
⚙️ 後端設定

在 application.properties 中設定：

spring.datasource.url=jdbc:mysql://localhost:3306/onlinemall
spring.datasource.username=root
spring.datasource.password=root

spring.jpa.hibernate.ddl-auto=update
▶️ Backend 啟動方式
cd backend
mvn spring-boot:run

後端 API 預設運行於：

http://localhost:8080
💻 Frontend 啟動方式
cd mall-frontend
npm install
npm run dev

前端預設運行於：

http://localhost:5173
📡 API 範例
商品
GET /products
POST /products
DELETE /products/{id}
購物車
GET /cart
POST /cart
PUT /cart/{productId}
DELETE /cart/{productId}
訂單 / 金流
POST /payment/checkout
📌 專案特色
前後端分離架構（React + Spring Boot）
RESTful API 設計
電商完整流程實作（商品 → 購物車 → 結帳）
Docker 快速建置資料庫環境
第三方金流（Stripe）整合