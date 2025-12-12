import userModel from "../Model/userModel.js"

const validateDuplicateUser = async (req, res, next) => {

    const { username, email } = req.body;

    try {
        const isExist = await userModel.findOne({$or: [{ username: username }, { email: email }]})

        if (!!isExist) return res.status(400).json({ msg: "user email or username already exist" });

        next()
    } catch (e) {
        res.status(400).json({ msg : "failed to register user"})
    }
}


export { validateDuplicateUser };