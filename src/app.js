import express from "express";
import cors from "cors";
import authRoutes from "./module/auth/auth.routes.js";
import userRoutes from "./module/users/user.routes.js";
import { notFoundMiddleware } from "./common/middleware/notFound.middleware.js";
import { errorMiddleware } from "./common/middleware/error.middleware.js";
import courseRoutes from "./module/courses/course.routes.js";
import sessionRoutes from "./module/sessions/session.routes.js";
import questionRoutes from "./module/questions/question.routes.js";
import enrollmentRoutes from "./module/enrollments/enrollment.routes.js";
import adminRoutes from "./module/admin/admin.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Courses Platform API Running",
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api", sessionRoutes);
app.use("/api", questionRoutes);
app.use("/api", enrollmentRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;