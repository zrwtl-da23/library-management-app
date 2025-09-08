const asyncHandler = require("express-async-handler");
const { findManyUsers, createNewUser, findUserByIdAndUpdate, findUserByIdAndDelete } = require("../services/user.service");

const getAllStaffHandler = asyncHandler(async (req, res) => {
    const staff = await findManyUsers({ isStaff: true });
    res.json(staff);
});

const createStaffUserHandler = asyncHandler(async (req, res) => {
    const { roleId, email, username, password } = req.body;
    if(!(roleId && email && username && password)) throw new Error("Bad request, please fill in all fields");
    const newStaffMember = await createNewUser({ roleId, email, username, password, isStaff: true });
    res.status(201).json(newStaffMember);
});

const updateStaffhandler = asyncHandler(async (req, res) => {
    const { roleId, email, username, password } = req.body;
    const updateStaff = await findUserByIdAndUpdate( req.params.id, { roleId, email, username, password });
    res.status(202).json(updateStaff);
});

const deleteStaffhandler = asyncHandler(async (req, res) => {
    const deleteStaff = await findUserByIdAndUpdate( req.params.id, { isStaff: false });
    deleteStaff.roleId = null;
    await deleteStaff.save();
    res.status(202).json(deleteStaff);
});

const getAllUserHandler = asyncHandler(async (req,res) => {
    const users = await findManyUsers({});
    res.json(users);
});

const removeUserHandler = asyncHandler(async (req, res) => {
    const user = await findUserByIdAndDelete(req.params.id);
    res.status(202).json(user);
});

module.exports = { getAllStaffHandler, createStaffUserHandler, updateStaffhandler, deleteStaffhandler, removeUserHandler, getAllUserHandler };