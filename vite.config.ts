import { defineConfig } from "vite";
import path from "path";

const rawPort = process.env.PORT;
const port = rawPort ? Number(rawPort) : 3000;

const basePath = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base: basePath,
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        shop: path.resolve(import.meta.dirname, "shop.html"),
        book: path.resolve(import.meta.dirname, "book.html"),
        auth: path.resolve(import.meta.dirname, "auth.html"),
        cart: path.resolve(import.meta.dirname, "cart.html"),
        donate: path.resolve(import.meta.dirname, "donate.html"),
        success: path.resolve(import.meta.dirname, "success.html"),
        dashboard: path.resolve(import.meta.dirname, "dashboard.html"),
        sellerDashboard: path.resolve(import.meta.dirname, "seller/dashboard.html"),
        sellerListings: path.resolve(import.meta.dirname, "seller/listings.html"),
        sellerUpload: path.resolve(import.meta.dirname, "seller/upload.html"),
        sellerOrders: path.resolve(import.meta.dirname, "seller/orders.html"),
        sellerEarnings: path.resolve(import.meta.dirname, "seller/earnings.html"),
        adminIndex: path.resolve(import.meta.dirname, "admin/index.html"),
        adminUsers: path.resolve(import.meta.dirname, "admin/users.html"),
        adminBooks: path.resolve(import.meta.dirname, "admin/books.html"),
        adminOrders: path.resolve(import.meta.dirname, "admin/orders.html"),
        adminFinances: path.resolve(import.meta.dirname, "admin/finances.html"),
        adminSellers: path.resolve(import.meta.dirname, "admin/sellers.html"),
        adminReviews: path.resolve(import.meta.dirname, "admin/reviews.html"),
        adminCategories: path.resolve(import.meta.dirname, "admin/categories.html"),
        adminSettings: path.resolve(import.meta.dirname, "admin/settings.html"),
      }
    }
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
