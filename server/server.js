const express = require('express')
const cors = require('cors')
const { sequelize } = require('./models')
const { User } = require('./models')
const bcrypt = require('bcrypt')

const authRouter = require('./routes/authRouter')
const applicationRouter = require('./routes/applicationRoutes')

const app = express()
const PORT = 5000

app.use(express.json())
app.use(cors())
app.use('/api/auth', authRouter)
app.use('/api/application', applicationRouter)

sequelize.authenticate()

    .then(() => (sequelize.sync()))

    .then(async () => {
        try {
            const admin = await User.findOne({
                where: {
                    login: 'Admin26',
                }
            })
            if (!admin) {
                const hashedPassword = await bcrypt.hash('demo20', 10)

                await User.create({
                    login: 'Admin26',
                    password: hashedPassword,
                    surname: 'Admin',
                    name: 'Admin',
                    phone: '00000000000',
                    email: 'admin@mail.ru',
                    role: 'admin'
                })
            }
        }
        catch (error) {
            console.log(error)
        }
    })



    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port: ${PORT}`)
        })
    })