import { Router } from "express";
import {
  createUserService,
  createOrUpdateService,
  getUserByEmailService,
  getUserByPkService,
} from "./user.service.js";

const router = Router();

const routes = {
  base: "/users",
  createUser: "/signup",
  createOrUpdate: "/:id",
  getUserByEmail: "/by-email",
  getUserByPk: "/:id",
};

router.post(routes.createUser, async (req, res) => {
  const { name, email, password, role } = req.body;
  const data = await createUserService(name, email, password, role);

  res.json({
    message: data,
  });
});

router.put(routes.createOrUpdate, async (req, res) => {
  const { id } = req.params
  const { name, email, password, role } = req.body
  const data = await createOrUpdateService(id, name, email, password, role)

  res.json({
    message: data,
  });
});

router.get(routes.getUserByEmail, async (req, res) => {
  const { email } = req.query

  const data = await getUserByEmailService(email)

  res.json({
    user: data
  })
})

router.get(routes.getUserByPk, async(req, res)=> {
  const { id } = req.params

  const user = await getUserByPkService(id)

  res.json(user)
})

export default router;
