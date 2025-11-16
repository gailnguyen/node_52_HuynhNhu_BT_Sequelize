import express from "express";
import rootRouter from "./src/routers/root.router.js";
import { appError } from "./src/common/helpers/app-error.helper.js";

const app = express();
app.use(express.json());

app.use("/api", rootRouter);

app.use(appError);

const PORT = 3099;
app.listen(PORT, () => {
  console.log(`😈 Server online at: http://localhost:${PORT}`);
});
