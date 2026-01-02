import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";

//import router
import projectRoutes from "./routes/project.route.ts";
import taskRoutes from "./routes/task.route.ts";
import usersRoutes from "./routes/users.route.ts";
import teamsRoutes from "./routes/teams.route.ts";

// config the app
dotenv.config();

const app = express();

app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());

const port = Number(process.env.PORT) || 3000;

app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api/v1/users", usersRoutes);
app.use("/api/v1/teams", teamsRoutes);

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running on port ${port}`);
});
