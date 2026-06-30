# NestJS Users CRUD API

## Description | Tavsif

This project is a simple Users CRUD API built with NestJS. |
Ushbu loyiha NestJS yordamida yaratilgan oddiy Users CRUD API hisoblanadi.

The project was developed for learning NestJS basics and REST API concepts. |
Loyiha NestJS asoslari va REST API tushunchalarini o'rganish maqsadida ishlab chiqilgan.

---

## Features | Imkoniyatlar

- Get all users | Barcha foydalanuvchilarni olish
- Get user by ID | ID orqali foydalanuvchini olish
- Create new user | Yangi foydalanuvchi yaratish
- Replace existing user (PUT) | Mavjud foydalanuvchini to'liq almashtirish (PUT)
- Update existing user (PATCH) | Mavjud foydalanuvchini qisman yangilash (PATCH)
- Delete user | Foydalanuvchini o'chirish

---

## User Model | Foydalanuvchi modeli

```json
{
  "id": 14,
  "name": "Azimov Shuxrat",
  "age": 21,
  "email": "shuxrat@gmail.com",
  "password": "987654"
}
```

---

## API Endpoints | API Endpointlari

| Method | Endpoint | Description | Tavsif |
|--------|----------|-------------|--------|
| GET | `/users` | Get all users | Barcha foydalanuvchilarni olish |
| GET | `/users/:id` | Get user by ID | ID orqali foydalanuvchini olish |
| POST | `/users` | Create new user | Yangi foydalanuvchi yaratish |
| PUT | `/users/:id` | Replace existing user | Foydalanuvchini to'liq almashtirish |
| PATCH | `/users/:id` | Update existing user | Foydalanuvchini qisman yangilash |
| DELETE | `/users/:id` | Delete user | Foydalanuvchini o'chirish |

---

## Technologies Used | Ishlatilgan texnologiyalar

- NestJS
- TypeScript
- REST API
- Postman

---

## Project Structure | Loyiha tuzilishi

```text
src/
│
├── users/
│   ├── dto/
│   ├── entities/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
│
├── app.module.ts
└── main.ts
```

---

## Screenshots | Screenshotlar

### GET All Users
![GET All Users](./screenshots/01_GET_All_Users.png)

### GET User By ID
![GET User By ID](./screenshots/04_GET_User_By_Id.png)

### POST Create User
![POST Create User](./screenshots/07_POST_Create_User.png)

### PUT Replace User
![PUT Replace User](./screenshots/09_PUT_Replace_User.png)

### PATCH Update User
![PATCH Update User](./screenshots/10_PATCH_Update_User.png)

### DELETE User
![DELETE User](./screenshots/11_DELETE_User.png)

## Author | Muallif

**Davron Jurayev**