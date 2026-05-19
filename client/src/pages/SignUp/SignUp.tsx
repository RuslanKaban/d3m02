import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './SignUp.module.css'


const SignUp = () => {

    const navigate = useNavigate()

    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const [surname, setSurname] = useState('')
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (login.length < 3) {
            return alert('Слишком короткий логин')
        }
        if (password.length < 8) {
            return alert('Слишком короткий пароль')
        }
        if (!email.includes('@')) {
            return alert('Неверный адрес электронной почты')
        }

        const response = await fetch('http://localhost:5000/api/auth/signUp', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                login,
                password,
                surname,
                name,
                phone,
                email
            })
        })


        const data = await response.json()
        console.log(data)

        if(response.ok) navigate('/signin')
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.container__title}>Зарегистрироваться</h1>

            <form className={styles.form} onSubmit={handleSubmit}>
                <input className={styles.form__input} type="text" placeholder='Логин' onChange={(e) => setLogin(e.target.value)} required />
                <input className={styles.form__input} type="password" placeholder='Пароль' onChange={(e) => setPassword(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Фамилия' onChange={(e) => setSurname(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Имя' onChange={(e) => setName(e.target.value)} required />
                <input className={styles.form__input} type="text" placeholder='Номер телефона' onChange={(e) => setPhone(e.target.value)} required />
                <input className={styles.form__input} type="email" placeholder='Email' onChange={(e) => setEmail(e.target.value)} required />

                <button className={styles.form__button} type='submit'>Зарегистрироваться</button>

                <p className={styles.form__link}>Уже есть аккаунт?
                    <Link to='/signin'>Войти</Link>
                </p>
            </form>
        </div>
    )
}

export default SignUp