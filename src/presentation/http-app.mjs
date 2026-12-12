import {Hono} from "hono";
import {telegramMessageRoutes} from "./telegram-message-router.mjs";

export const app = new Hono();
app.get("/health", c => c.json({status: "ok"}));
app.route("/telegram", telegramMessageRoutes);
app.notFound(c => c.text("Not Found", 404));
