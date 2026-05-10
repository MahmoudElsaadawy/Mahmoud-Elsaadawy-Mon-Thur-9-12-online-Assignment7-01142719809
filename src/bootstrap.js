import express from "express";
import { sequelize, testConnection } from "./DB/connection.js";
import { userModel } from "./DB/models/users.model.js";
import { postModel } from "./DB/models/posts.model.js";
import { commentModel } from "./DB/models/comments.model.js";
import { association } from "./DB/association.js";
import userRouter from "./modules/user/user.controller.js";
import postRouter from "./modules/post/post.controller.js"
import commentRouter from "./modules/comment/comment.controller.js"

export const bootstrap = async () => {
  const app = express();
  app.use(express.json());
  const PORT = 3000;
  await testConnection();
  await association()
  await sequelize.sync({
    alter: false,
    force: false,
  });

  app.use("/users", userRouter)
  app.use("/posts", postRouter)
  app.use("/comments", commentRouter)

  app.listen(PORT, () => {
    console.log(`Server is running...`);
  });
};
