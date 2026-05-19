import { useState, useEffect } from 'react'
import styles from './AdminApplication.module.css'

const AdminApplication = () => {
    type Application = {
        id: number,
        course: string,
        startDate: string,
        payment: string,
        status: string,
        review?: string,
    }
    const [applications, setApplications] = useState<Application[]>([])
    const [filterStatus, setFilterStatus] = useState('')

    useEffect(() => {
        const getApplications = async () => {
            const token = localStorage.getItem('token')
            const response = await fetch("http://localhost:5000/api/application", {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token || ''
                }
            })
            const data = await response.json()
            setApplications(data)
        }
        getApplications()
    }, [])

    const handleChange = async (id: number, status: string) => {
        const token = localStorage.getItem('token')

        const response = await fetch(`http://localhost:5000/api/application/${id}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: token || ''
            },
            body: JSON.stringify({
                status
            })
        })

        const data = await response.json()
        console.log(data)

        setApplications(applications.map((application) => {
            if (application.id === id) {
                return { ...application, status: status }
            }

            return application
        }))

    }

    const filteredApplications = filterStatus
        ? applications.filter((application) => application.status === filterStatus)
        : applications
    return (
        <div className={styles.container}>
            <h1 className={styles.container__title}>Заявки</h1>

            <div className={styles.filter}>
                <select onChange={(e) => setFilterStatus(e.target.value)}>
                    <option value="">Все заявки</option>
                    <option value="Новая">Новая</option>
                    <option value="Идет обучение">Идет обучение</option>
                    <option value="Обучение завершено">Обучение завершено</option>
                </select>
            </div>

            <div className={styles.applications}>
                {
                    filteredApplications.map((application) => (
                        <div key={application.id} className={styles.application}>
                            <div className={styles.course}>Курс: {application.course}</div>
                            <div>
                                Дата начала: {
                                    new Date(application.startDate).toLocaleDateString('ru-RU')
                                }
                            </div>
                            <div>{application.payment}</div>
                            <div>{application.status}</div>
                            <div
                                className={`
                                      ${styles.status}
                                      ${application.status === 'Новая'
                                        ? styles.new
                                        : application.status === 'Идет обучение'
                                            ? styles.progress
                                            : styles.done
                                    }
                                 `}>
                                {application.status}
                            </div>

                            <select onChange={(e) => handleChange(application.id, e.target.value)}>
                                <option value={application.status}>{application.status}</option>
                                <option value="Идет обучение">Идет обучение</option>
                                <option value="Обучение завершено">Обучение завершено</option>
                            </select>
                            <div>{application.review}</div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default AdminApplication