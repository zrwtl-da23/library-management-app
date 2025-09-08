const { Router } = require("express");
const { isAuthenticated, isStaff, hasPermission } = require("../middleware/access-control.middleware");
const { getAllStaffHandler, createStaffUserHandler, updateStaffhandler, deleteStaffhandler, getAllUserHandler, removeUserHandler } = require("../controllers/admin.controller");

const router = Router();

router.use(isAuthenticated);
router.use(isStaff);

router.route("/staff")
    .get(hasPermission("canManageStaff"), getAllStaffHandler)
    .post(hasPermission("canManageStaff"), createStaffUserHandler);

router.route("/staff/:id")
    .patch(hasPermission("canManageStaff"), updateStaffhandler)
    .delete(hasPermission("canManageStaff"), deleteStaffhandler);

router.route("/users")
    .get(hasPermission("canManageUsers"), getAllUserHandler);
router.route("/users/:id")
    .delete(hasPermission("canManageUsers"), removeUserHandler);

module.exports = router;