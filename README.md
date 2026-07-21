# inventory-hub




# Inventory Hub - Express.js TypeScript

Inventory Hub adalah REST API sederhana yang dibangun menggunakan **Express.js** dan **TypeScript** sebagai latihan implementasi backend pada Bootcamp DumbWays.

## 📌 Features

- Express.js + TypeScript
- ES Modules (import/export)
- Express Router
- Controller Pattern
- Typed Request & Response
- REST API sederhana

## 📂 Project Structure

```
backend/
│
├── src/
│   ├── controllers/
│   │   └── appController.ts
│   │
│   ├── routes/
│   │   └── index.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── package.json
└── tsconfig.json
```

---

## 📦 Dependencies

- express
- typescript
- ts-node-dev
- @types/express

Install dependency:

```bash
npm install
```

Run project:

```bash
npm run dev
```

Server akan berjalan di:

```
http://localhost:3000
```

---

## 🚀 API Endpoints

### GET /hello

Response

```text
Hello Express TypeScript
```

---

### GET /profile/:name

Example

```
GET /profile/Fiastara
```

Response

```json
{
  "message": "Halo Fiastara"
}
```

---

### POST /login

Request

```json
{
  "email": "fiastara@gmail.com",
  "password": "123456"
}
```

Response

```json
{
  "email": "fiastara@gmail.com",
  "password": "123456",
  "message": "Login berhasil"
}
```

---

## 🛠 Tech Stack

- Node.js
- Express.js
- TypeScript
- ts-node-dev

---

## ✅ Requirement Checklist

- [x] Express.js + TypeScript
- [x] ES Modules (import/export)
- [x] Folder Structure
- [x] Express Router
- [x] Controller Pattern
- [x] Typed Request & Response
- [x] GET /hello
- [x] GET /profile/:name
- [x] POST /login
- [x] req.params
- [x] req.body
- [x] npm run dev

---

## 👨‍💻 Author

**Fiastara Seikha Arthanev**

Bootcamp Backend Developer – DumbWays Batch 67

