import * as authService from '../services/auth.services.js';

export const status = async (req, res) => {
    res.status(200).json({ message: "ok" });
}

export const register = async (req, res, next) => {
    try {
        const { user, token } = await authService.registerUser(req.body);
        res.cookie('token', token, {
            sameSite: 'none',
            secure: true,
            httpOnly: true
        });
        res.json({ id: user._id, user: user.user, mail: user.mail });
    } catch (error) {
        next(error);
    }
}

export const login = async (req, res, next) => {
    try {
        const { user, token } = await authService.loginUser(req.body);
        res.cookie('token', token, {
            sameSite: 'none',
            secure: true,
            httpOnly: true
        });
        res.json({ id: user._id, user: user.user, mail: user.mail });
    } catch (error) {
        next(error);
    }
}

export const logout = (req, res) => {
    res.clearCookie('token');
    return res.sendStatus(200);
}

export const verify = async (req, res, next) => {
    try {
        const user = await authService.verifyToken(req.cookies.token);
        res.json({ id: user._id, user: user.user, mail: user.mail });
    } catch (error) {
        next(error);
    }
}