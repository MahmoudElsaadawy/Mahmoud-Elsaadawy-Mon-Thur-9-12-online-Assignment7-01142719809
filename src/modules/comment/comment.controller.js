import { Router } from "express"
import {
  createBulkService,
  editCommentByIdService,
  findOrCreateService,
  retrieveAllCommentsService,
  mostRecentCommentsService,
  getCommentByPkService
} from "./comment.service.js"

const router = Router()

const routes = {
  base: "/comments",
  createBulk: "",
  editCommentById: "/:commentId",
  findOrCreate: "/find-or-create",
  retrieveAllComments: "/search",
  mostRecentComments: "/newest/:postId",
  getCommentByPk: "/details/:id"
}

router.post(routes.createBulk, async(req, res)=> {
  const { comments } = req.body
  const data = await createBulkService(comments)

  res.json({
    message: data
  })
})

router.patch(routes.editCommentById, async(req, res)=> {
  const { commentId } = req.params
  const { userId, content } = req.body

  const data = await editCommentByIdService(commentId, userId, content)

  res.json({
    message: data
  })
})

router.post(routes.findOrCreate, async(req, res)=> {
  const { postId, userId, content } = req.body

  const data = await findOrCreateService(postId, userId, content)

  res.json(
    data
  )
})

router.get(routes.retrieveAllComments, async(req, res)=> {
  const { word } = req.query
  const data = await retrieveAllCommentsService(word)

  res.json(
    data
  )
})

router.get(routes.mostRecentComments, async(req, res)=> {
  const { postId } = req.params

  const data = await mostRecentCommentsService(postId)

  res.json(
    data
  )
})

router.get(routes.getCommentByPk, async(req, res)=> {
  const { id } = req.params

  const data = await getCommentByPkService(id)

  res.json(
    data
  )
})

export default router