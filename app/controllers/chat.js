import UserModel from '../models/user.js';
import bcrypt from 'bcryptjs';

/* Login*/
export async function loginAuth (req, res, next) {
    try {
        const { userName, password } = req.body;
        if (!userName || !password) {
            return res.render('login', { error: 'Completa usuario y contraseña' });
        }

        const user = await UserModel.findOne({ "username": userName });

        if (!user) {
            return res.render('login', { error: 'Usuario o contraseña incorrectos' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render('login', { error: 'Usuario o contraseña incorrectos' });
        }

        req.session.username = user.username;
        return next();

    } catch (error) {
        console.error(error);
        return res.render('login', { error: 'Error interno' });
    }
}

export function requireAuth(req, res, next) {
    if (req.session.username) {
        return next();
    }

    return res.redirect('/');
};

/* Register */

export async function registerAuth(req, res, next) {
    try {
        const { userName, password, confirmPassword } = req.body;
        if (!userName || !password || !confirmPassword) return res.render('register', { error: 'Faltan campos' });

        const existing = await UserModel.findOne({ "username": userName });
        if (existing) return res.render('register', { error: 'Usuario ya existe' });

        if (password != confirmPassword) return res.render('register', { error: 'Las contraseñas no coinciden' });

        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt);

        const user = new UserModel({ username : userName, password: hashed });
        await user.save();
        return next();

    } catch (error) {
        return res.render('register', { error });
    }
}

export function logout(req, res) {
    req.session.destroy();
    res.redirect('/');
}

export default {
    renderChatPage(req, res) {
        res.render('chat');
    }
};