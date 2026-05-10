import { userModel } from "./models/users.model.js";
import { postModel } from "./models/posts.model.js";
import { commentModel } from "./models/comments.model.js";


export const association = ()=> {
  userModel.hasMany(postModel,{
    foreignKey: "userId"
  })
  postModel.belongsTo(userModel,{
    foreignKey: "userId"
  })

  userModel.hasMany(commentModel, {
    foreignKey: "userId"
  })
  commentModel.belongsTo(userModel, {
    foreignKey: "userId"
  })

  postModel.hasMany(commentModel, {
    foreignKey: "postId"
  })
  commentModel.belongsTo(postModel, {
    foreignKey: "postId"
  })
}