# 🍽️ Recipe CRUD API (Node.js + Express + MongoDB + Mongoose)

A simple **Recipe Management API** built using **Node.js**, **Express.js**, and **Mongoose (MongoDB)** following the **MVC pattern**.  
This API allows you to **Create, Read, Update, and Delete (CRUD)** recipes easily.  
Perfect for learning full-stack development or as a base for a recipe-sharing platform.

---

## 🚀 Features

✅ Create a new recipe  
✅ Get all recipes  
✅ Get a recipe by ID  
✅ Update a recipe by ID  
✅ Delete a recipe by ID  
✅ MongoDB integration with Mongoose  
✅ Environment variable setup using dotenv  
✅ Clean MVC folder structure  
✅ Postman-compatible RESTful API  

---

## 🗂️ Project Structure

recipe-app/
├── config/
│   └── db.js                # MongoDB connection setup
├── controllers/
│   └── RecipeController.js  # CRUD logic
├── models/
│   └── recipeModel.js       # Recipe schema
├── Routes/
│   └── recipeRoutes.js      # All recipe routes
├── server.js                # Entry point
├── .env                     # Environment variables (not committed)
├── package.json
└── README.md


---

## ⚙️ Technologies Used

- **Node.js** – JavaScript runtime environment  
- **Express.js** – Web framework for Node  
- **MongoDB** – NoSQL database  
- **Mongoose** – MongoDB ODM  
- **dotenv** – Environment variable management  

---

## 🧩 Installation Guide

### 1️⃣ Clone this repository
```bash
git clone https://github.com/yourusername/recipe-crud-api.git
cd recipe-crud-api