import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";

// Rutas básicas
import register from "./routes/register";
import auth from "./routes/auth";
import profile from "./routes/profile";

// PRODUCTS ROUTES
import ProductRegister from "./routes/Products/ProductRegister";
import ProductDelete from "./routes/Products/ProductDelete";
import ProductGet from "./routes/Products/ProductGet";
import ProductGetAll from "./routes/Products/ProductGetAll";
import ProductUpdate from "./routes/Products/ProductUpdate";
import ProductFilterByCategories from "./routes/Products/ProductFilterByCategories";
import ProductFilterByBrands from "./routes/Products/ProductFilterByBrands";

// ADMIN ROUTES
import AdminRegister from "./routes/Admins/AdminRegister";
import AdminDelete from "./routes/Admins/AdminDelete";
import AdminUpdate from "./routes/Admins/AdminUpdate";
import AdminGet from "./routes/Admins/AdminGet";
import AdminGetAll from "./routes/Admins/AdminGetAll";
import AdminLogin from "./routes/Admins/AdminLogin";
import AdminResetPassword from "./routes/Admins/AdminResetPassword";

// CATEGORIES ROUTES
import CategoryRegister from "./routes/Categories/CategoryRegister";
import CategoryGetAll from "./routes/Categories/CategoryGetAll";
import CategoryGet from "./routes/Categories/CategoryGet";
import CategoryDelete from "./routes/Categories/CategoryDelete";
import CategoryUpdate from "./routes/Categories/CategoryUpdate";

// BRAND ROUTES
import BrandRegister from "./routes/Brands/BrandRegister";
import BrandGetAll from "./routes/Brands/BrandGetAll";
import BrandGet from "./routes/Brands/BrandGet";
import BrandUpdate from "./routes/Brands/BrandUpdate";
import BrandDelete from "./routes/Brands/BrandDelete";

// TEXTS ROUTES
import TextRegister from "./routes/Texts/TextRegister";
import TextGet from "./routes/Texts/TextGet";
import TextUpdate from "./routes/Texts/TextUpdate";
import textGetAll from "./routes/Texts/TextGetAll";

// ==========================
// CONFIG (lo importams antes de los app.use)
// ==========================

// Cargar variables de entorno desde el archivo .env

dotenv.config();
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
    exposedHeaders: ['X-Total-Count'], 
  })
);

app.use(bodyParser.json());

// ==========================
// USE ROUTES
// ==========================

// PRODUCTS
app.use("/ProductRegister", ProductRegister);
app.use("/ProductDelete", ProductDelete);
app.use("/ProductGet", ProductGet);
app.use("/ProductGetAll", ProductGetAll);
app.use("/ProductUpdate", ProductUpdate);
app.use("/ProductFilterByCategories", ProductFilterByCategories);
app.use("/ProductFilterByBrands", ProductFilterByBrands);

// ADMINS
app.use("/AdminRegister", AdminRegister);
app.use("/AdminDelete", AdminDelete);
app.use("/AdminUpdate", AdminUpdate);
app.use("/AdminGet", AdminGet);
app.use("/AdminGetAll", AdminGetAll);
app.use("/AdLG-12334212boera-1244-obepasd3", AdminLogin);
app.use("/AdminResetPassword", AdminResetPassword);


// CATEGORIES
app.use("/CategoryRegister", CategoryRegister);
app.use("/CategoryGetAll", CategoryGetAll);
app.use("/CategoryGet", CategoryGet);
app.use("/CategoryDelete", CategoryDelete);
app.use("/CategoryUpdate", CategoryUpdate);

// BRANDS
app.use("/BrandRegister", BrandRegister);
app.use("/BrandGetAll", BrandGetAll);
app.use("/BrandGet", BrandGet);
app.use("/BrandUpdate", BrandUpdate);
app.use("/BrandDelete", BrandDelete);

// TEXTS
app.use("/TextRegister", TextRegister);
app.use("/TextGet", TextGet);
app.use("/TextUpdate", TextUpdate);
app.use("/TextGetAll", textGetAll);

// AUTH
app.use("/register", register);
app.use("/auth", auth);
app.use("/profile", profile);

// ==========================
// SERVER START
// ==========================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor ejecutándose en el puerto: ", PORT);
}).on("error", (error) => {
  throw new Error(error.message);
});

export default app;
