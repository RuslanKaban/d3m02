import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './SignIn.module.css'


const SignIn = () => {
    const navigate = useNavigate()

    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const response = await fetch('http://localhost:5000/api/auth/signIn', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',

            },
            body: JSON.stringify({
                login,
                password,

            })
        })


        const data = await response.json()
        console.log(data)
        if(!response.ok){
            alert('Неверный логин или пароль')
            return
        }
        if (data.token) {
            localStorage.setItem('token', data.token)
            if (data.role === 'admin') {
                navigate('/admin')
            } else {
                navigate('/createapplication')
            }
        }




    }



    return (
        <div className={styles.container}>
            <h1 className={styles.container__title}>Войти</h1>

            <form className={styles.form} onSubmit={handleSubmit}>
                <input className={styles.form__input} type="text" placeholder='Логин' onChange={(e) => setLogin(e.target.value)} required />
                <input className={styles.form__input} type="password" placeholder='Пароль' onChange={(e) => setPassword(e.target.value)} required />

                <button className={styles.form__button} type='submit'>Войти</button>

                <p className={styles.form__link}>Нет аккаунта?
                    <Link to='/signup'>Зарегистрироваться</Link>
                </p>
            </form>
        </div>
    )
}

export default SignIn