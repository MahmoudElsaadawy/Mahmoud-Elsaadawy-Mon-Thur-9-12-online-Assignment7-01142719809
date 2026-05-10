import { Router } from "express";
import {
  createPostService,
  deletePostService,
  retrieveAllPosts,
  commentCountService
} from "./post.service.js"

const router = Router()

const routes = {
  base: "/posts",
  createPost: "",
  deletePost: "/:postId/:userId",
  retrieveAllPosts: "/details",
  commentCount: "/posts/comment-count"
}

router.post(routes.createPost, async(req, res)=> {
  const { title, content, userId } = req.body

  const data = await createPostService(title, content, userId)

  res.json({
    message: data
  })
})

router.delete(routes.deletePost, async(req, res)=> {
  const { postId, userId } = req.params

  const data = await deletePostService(postId, userId)

  res.json(
    data
  )
})

router.get(routes.retrieveAllPosts, async(req, res)=> {
  const data = await retrieveAllPosts()

  res.json(data)
})

router.get(routes.commentCount, async(req, res)=> {
  const data = await commentCountService()

  res.json(data)
})

export default router