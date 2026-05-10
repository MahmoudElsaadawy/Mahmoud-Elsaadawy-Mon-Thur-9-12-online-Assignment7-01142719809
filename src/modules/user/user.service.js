import { userModel } from "../../DB/models/users.model.js";

export const createUserService = async(name, email, password, role)=> {
  const isEmailFound = await userModel.findOne({
    where: {email}
  })

  if(isEmailFound){
    return "Email already exists."
  }

  try{
    const data = await userModel.build({
    name,
    email,
    password,
    role,
    });

    await data.save()
    return "User added successfully."
  } catch (e) {
    return e
  }
}

export const createOrUpdateService = async(id, name, email, password, role)=> {
  const isIdFound = await userModel.findOne({
    where: {id}
  })

  if(isIdFound){
    userModel.update({
      name: name || isIdFound.name, 
      email: email || isIdFound.email, 
      password: password || isIdFound.password, 
      role: role || isIdFound.role
    },{
      where: {id},
      validate: false
    })
    return "user updated successfully"}
  
  try{
    const data = await userModel.create({
    name,
    email,
    password,
    role,
    },{
      validate: false
    });
    return "User created successfully."
  } catch (e) {
    return e
  }

}

export const getUserByEmailService = async(email)=> {
  const isEmailFound = await userModel.findOne({
    where: {email}
  })
  return isEmailFound ? isEmailFound : "no user found"
}

export const getUserByPkService = async(id)=> {
  const user = await userModel.findByPk(id, {
    attributes: {exclude: ["role"]}
  })

  return user ? user : {message: "no user found"}
}