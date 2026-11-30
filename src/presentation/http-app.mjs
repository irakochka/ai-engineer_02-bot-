import {Hono} from "hono";
import {telegramMessageRoutes} from "./telegram-message-router.mjs";

export const app = new Hono();
app.route("/telegram", telegramMessageRoutes);
app.notFound(c => c.text("Not Found", 404));
