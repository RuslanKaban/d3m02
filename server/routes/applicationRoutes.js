const express = require('express')
const router = express.Router()
const { Application } = require('../models')
const authMiddleware = require('../middleware/authMiddleware')


router.post('/', authMiddleware, async (req, res) => {
    const {
        course,
        startDate,
        payment,
    } = req.body

    const userId = req.user.id

    try {
        await Application.create({
            course,
            startDate,
            payment,
            UserId: userId
        })

        res.status(200).json({ message: 'Application created' })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.get('/my', authMiddleware, async (req, res) => {
    const userId = req.user.id

    try {
       const applications = await Application.findAll({
            where: {
                UserId: userId
            }
        })
        res.status(200).json(applications)
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.get('/', authMiddleware, async (req, res) => {
    const role = req.user.role

    if (role !== 'admin') {
        return res.status(403).json({ message: 'Ошибка прав доступа' })
    }

    try {
        const applications = await Application.findAll()

        res.status(200).json(applications)
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.put('/:id/status', authMiddleware, async (req, res) => {
    const id = req.params.id
    const status = req.body.status
    const role = req.user.role

    if (role !== 'admin') {
        return res.status(403).json({ message: 'Ошибка прав доступа' })
    }

    try {
        const [updatedRows] = await Application.update(
            { status },
            {
                where: {
                    id
                }
            }
        )
        if (updatedRows === 0) {
            return res.status(404).json({ message: "Заявка не найдена" })
        }
        res.status(200).json({ message: 'Updated' })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.put('/:id/review', authMiddleware, async (req, res) => {
    const id = req.params.id
    const review = req.body.review
    const userId = req.user.id

    try {
        const [updatedRows] = await Application.update(
            { review },
            {
                where: {
                    id,
                    UserId: userId
                }
            }
        )
        if(updatedRows === 0){
           return res.status(404).json({message: 'Заявка не найдена'})
        }
        res.status(200).json({message: 'Updated'})
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }


})



module.exports = router