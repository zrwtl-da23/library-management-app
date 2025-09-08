const { Role } = require("../models");

const createNewRole = (body) => { //create role
    return Role.create({ ...body });
}

const findManyRoles = (searchParam) => { //find roles
    return Role.findAll({ where: { ...searchParam }});
}

const findRoleById = async (id) => { //find role by id
    const role = await Role.findByPk(id);
    if (!role) throw new Error("Role with specified id does not exist");
    return role;
}

const findOneRole = (searchParam) => { //find role
    return Role.findOne({ where: { searchParam }});
}

const findRoleByIdAndUpdate = async(id, body) => { //update role
    const role = await findRoleById(id);
    for (const key of Object.keys(body)) {
        role[key] = body[key] ?? role[key];
    }
    await role.save();
    return role;
}

const findRoleByIdAndDelete = async(id) => { //delete role
    const role = await findRoleById(id);
    await role.destroy();
    return role;
}

module.exports = {
    createNewRole,
    findOneRole,
    findManyRoles,
    findRoleById,
    findRoleByIdAndUpdate,
    findRoleByIdAndDelete
}