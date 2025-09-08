const { createNewRole } = require("../services/role.service");
const { findUserById } = require("../services/user.service");

const setAdmin = async () => {
    const admin = await createNewRole({
        name: "admin",
        canLendBooks: true,
        canManageUsers: true,
        canManageStaff: true,
        canManageBooks: true
    });
    const user = await findUserById("3c5be130-56c6-4713-9dff-34b3bed24732");
    user.isStaff = true;
    user.roleId = admin.id;
    await user.save();

    console.log(user);
}

setAdmin();