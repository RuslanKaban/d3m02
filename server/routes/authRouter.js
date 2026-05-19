const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { User } = require('../models')


router.post('/signUp', async (req, res) => {
    const {
        login,
        password,
        surname,
        name,
        phone,
        email
    } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)
    try {
        await User.create({
            login,
            password: hashedPassword,
            surname,
            name,
            phone,
            email
        })
        res.status(201).json({ message: 'User created' })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.post('/signIn', async (req, res) => {
    const {
        login,
        password
    } = req.body



    try {
        const user = await User.findOne({
            where: {
                login
            }
        })
        if (user === null) {
            return res.status(404).json({ message: 'Пользователь не найден' })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(401).json({ message: "Неправильный логин или пароль" })
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            'secret_key'
        )

        res.status(200).json({ message: 'Login success', token, role: user.role })
    }
    catch(error) {
        res.status(401).json({ message: "Неправильный логин или пароль" })
    }









})

module.exports = router