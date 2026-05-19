import { useState } from 'react'
import styles from './CreateApplication.module.css'


const CreateApplication = () => {
    const [course, setCourse] = useState('')
    const [startDate, setStartDate] = useState('')
    const [payment, setPayment] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const token = localStorage.getItem('token')

        const response = await fetch('http://localhost:5000/api/application/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: token || ''
            },
            body: JSON.stringify({
                course,
                startDate,
                payment
            })
        })

        const data = await response.json()
        console.log(data)
        alert('Заявка создана')

    }
    return (
        <div className={styles.container}>
            <h1 className={styles.container__title}>Cоздать заявку</h1>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <select className={styles.form__input} onChange={(e) => setCourse(e.target.value)} required >
                        <option value="">Выберите курс</option>
                        <option value="Повышение квалификации">Повышение квалификации</option>
                        <option value="Переподготовка">Переподготовка</option>
                        <option value="Охрана труда">Охрана труда</option>
                    </select>
                    <input className={styles.form__input} type="date"  onChange={(e) => setStartDate(e.target.value)} required/>
                    <select className={styles.form__input} onChange={(e) => setPayment(e.target.value)} required>
                        <option value="Наличные">Наличные</option>
                        <option value="Банковская карта">Банковская карта</option>
                   </select>

                    <button className={styles.form__button} type='submit'>Создать</button>
                </form>

        </div>
    )
}

export default CreateApplication