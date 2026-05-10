import { postModel } from "../../DB/models/posts.model.js";
import { sequelize } from "../../DB/connection.js";
import { userModel } from "../../DB/models/users.model.js";
import { commentModel } from "../../DB/models/comments.model.js";


export const createPostService = async(title, content, userId)=> {
  try {
    const newPost = postModel.build({
    title,
    content,
    userId
    })
    await newPost.save()
    return "Post added successfully."
  }catch (e){
    return e
  }
}

export const deletePostService = async(id, userId)=> {
  const post = await postModel.findOne({
    where: {id}
  })
  if (!post){
    return {message: "Post not found."}
  }

  if (userId != post.userId){
    return {message: "You are not authorized to delete this post."}
  }

  post.destroy()
  return {message: "Post deleted."}
}

export const retrieveAllPosts = async()=> {
  const data = postModel.findAll(
    {
      attributes: ["id", "title"],
      include: [
        {
          model: userModel,
          attributes: ["id", "name"]
        },
        {
          model: commentModel,
          attributes: ["id", "content"]
        }
      ]
    }
  )
  return data
}

export const commentCountService = async()=> {
  const data = await postModel.findAll({
    attributes: [
      "id",
      "title",
      [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"]
    ],
    include: {
      model: commentModel,
      attributes: []
    },
    group: ["id"]
  })
  return data
}