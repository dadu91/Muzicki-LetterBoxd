const { getUserById, getUserByIdWithPassword, getUserByUsername, getUserByUsernameWithPassword, getUserByEmail, registerUser, putUser, deleteUser } = require('../repositories/user-repository');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//GET RUTE
async function fetchGetUserById(id) {
    if (isNaN(id)) 
        throw new Error("ID must be a number!");
    
    return await getUserById(id);
}

async function fetchGetUserByUsername(username) {
    return await getUserByUsername(username);
}

//JAVNE RUTE / POST (register, login)
async function fetchRegisterUser(user) {
    const userDuplicate = await getUserByUsername(user.username);
    if (userDuplicate)
        throw new Error("Username already taken!");

    const emailDuplicate = await getUserByEmail(user.email);
    if (emailDuplicate)
        throw new Error("Email already in use!");

    const regexEmail = /^[\w.-]+@[\w.-]+\.\w+$/;
    if (!regexEmail.test(user.email))
        throw new Error("Invalid email format!");

    if (user.password.length > 5) {
        let hasUpper = false;
        let hasSpecial = false;
        let hasNumber = false;
        for (let i = 0; i < user.password.length; i++) {
            if (/[A-Z]/.test(user.password[i]))
                hasUpper = true;
            else if (/[.!@#$%^&*]/.test(user.password[i])) 
                hasSpecial = true;
            else if (/[0-9]/.test(user.password[i]))
                hasNumber = true; 
        }

        if (!hasUpper || !hasSpecial || !hasNumber)
            throw new Error("Password must contain uppercase, special character and number!");

        const hashedPassword = await bcrypt.hash(user.password, 10);
        user.password = hashedPassword;
    } else {
        throw new Error("Password must be longer than 5 characters!");
    }

    return await registerUser(user);
}

async function fetchLoginUser(username, password) {
    const user = await getUserByUsernameWithPassword(username);
    console.log(user);
    if (!user)
        throw new Error("User with this username doesn't exist!");
        
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
        throw new Error("Wrong password!");

    const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role }, 
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
    );

    return token;
}

//PUT RUTE
async function fetchPutUser(user) {
    if (isNaN(user.id))
        throw new Error("ID must be a number!");

    const checkDuplicate = await getUserByIdWithPassword(user.id);
    const isMatch = await bcrypt.compare(user.password, checkDuplicate.password);
    if(!isMatch){
        const hashedPassword = await bcrypt.hash(user.password, 10);
        user.password = hashedPassword;     
    }
        
    return await putUser(user);
}

//DELETE RUTE
async function fetchDeleteUser(id) {
    if (isNaN(id)) 
        throw new Error("ID must be a number!");

    return await deleteUser(id);
}

module.exports = { fetchGetUserById, fetchGetUserByUsername, fetchRegisterUser, fetchLoginUser, fetchPutUser, fetchDeleteUser };