import { commentModel } from "../../DB/models/comments.model.js"
import { sequelize } from "../../DB/connection.js"
import { Op } from "sequelize"
import { postModel } from "../../DB/models/posts.model.js"
import { userModel } from "../../DB/models/users.model.js"

export const createBulkService = async(commentsArray)=> {
  await commentModel.bulkCreate(commentsArray)

  return "comments created."
}

export const editCommentByIdService = async(id, userId, content)=> {
  const comment = await commentModel.findOne({
    where: { id }
  })
  if (!comment){
    return "comment not found."
  }
  if (userId == comment.userId){
    comment.update({
    content: content || comment.content
    })
    return "Comment updated."
  }
  return "You are not authorized to update this comment."
}

export const findOrCreateService = async(postId, userId, content)=> {
  const [comment, created] = await commentModel.findOrCreate({
    where: {postId, userId, content}
  })

  return { comment, created }
}

export const retrieveAllCommentsService = async(word)=> {
    const {count, rows} = await commentModel.findAndCountAll({
    where: {
      content: {
        [Op.like]: `%${word}%`
    }}
  })
    if (count == 0){
      return  {message: "no comments found"}
    }
    return {count, comments: rows}
}

export const mostRecentCommentsService = async(postId)=> {
  const comments = await commentModel.findAll({
    attributes: ["id", "content", "createdAt"],
    where: {postId},
    order: [["createdAt", "DESC"]],
    limit: 3
  })
  return comments
}

export const getCommentByPkService = async(id)=> {
  const commentsData = await commentModel.findByPk(id, 
    {
      attributes: ["id", "content"],
    include: [{
      model: userModel,
      attributes: ["id", "name", "email"]
    },
    {
      model: postModel,
      attributes: ["id", "title", "content"]
    }
  ]
  })

  if (!commentsData){
    return {message: "no comment found"}
  }
  return commentsData
}