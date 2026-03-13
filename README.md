# 線上商城系統 (Online Mall)

這是一個使用 **Spring Boot + React** 開發的全端電商系統練習專案。
主要功能包含商品管理、購物車、結帳與金流整合。

此專案的目的是練習 **全端開發架構**，包含前後端分離、REST API、資料庫設計等。

---

# 系統功能

目前實作的功能：

* 商品列表顯示
* 新增商品
* 刪除商品
* 商品圖片顯示
* 購物車系統
* 商品數量修改
* 移除購物車商品
* 計算購物車總價
* 訂單建立
* Stripe 金流整合 (測試模式)

---

# 使用技術

## 前端

* React
* Vite
* React Router
* Fetch API

## 後端

* Java
* Spring Boot
* Spring Data JPA
* Maven

## 資料庫

* MySQL

## 其他

* Docker (MySQL)
* Stripe Payment API

---

# 專案架構

```
online-mall
│
├─ backend
│   ├─ controller
│   ├─ entity
│   ├─ repository
│   └─ OnlineMallApplication
│
└─ mall-frontend
    ├─ src
    │   ├─ App.jsx
    │   ├─ ProductsPage.jsx
    │   ├─ CartPage.jsx
    │   └─ AdminPage.jsx
```

---

# 系統流程

```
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
```

---

# Backend 啟動方式

進入 backend 目錄：

```
cd backend
```

執行：

```
mvn spring-boot:run
```

後端 API 會運行在：

```
http://localhost:8080
```

---

# Frontend 啟動方式

進入前端目錄：

```
cd mall-frontend
```

安裝套件：

```
npm install
```

啟動：

```
npm run dev
```

前端會運行在：

```
http://localhost:5173
```

---

# API 範例

## 商品

```
GET /products
POST /products
DELETE /products/{id}
```

## 購物車

```
GET /cart
POST /cart
PUT /cart/{productId}
DELETE /cart/{productId}
```

## 訂單

```
POST /orders/checkout
```

---

# 未來改進

未來可以增加：

* 使用者登入系統
* 訂單歷史紀錄
* 商品搜尋
* 商品分類
* 管理後台
* UI 優化

---

# 說明

本專案為學習用途。

Full Stack E-commerce Demo
Spring Boot + React + MySQL