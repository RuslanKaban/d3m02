import { Link } from 'react-router-dom'
import styles from './Header.module.css'
// import logo from '../assets/logo'

const Header = () => {
    return (
        <header className={styles.header}>
            {/* <img src={logo} alt="Логотип" /> */}
            <div className={styles.logo}>Учусь <span>.РФ</span></div>

            <nav className={styles.nav}>
                <Link to="/signup">Зарегистрироваться</Link>
                <Link to="/signin">Войти</Link>
                <Link to="/createapplication">Оформить заявку</Link>
                <Link to="/myapplication">Мои заявки</Link>
            </nav>
        </header>
    )
}

export default Header