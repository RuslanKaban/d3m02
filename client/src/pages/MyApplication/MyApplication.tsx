import { useState, useEffect } from 'react'
import styles from './MyApplication.module.css'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'

// import 'swiper/css'
// import 'swiper/css/navigation'

const MyApplication = () => {
    type Application = {
        id: number,
        course: string,
        startDate: string,
        payment: string,
        status: string,
        review?: string,
    }
    const [applications, setApplications] = useState<Application[]>([])
    const [reviews, setReviews] = useState<Record<number, string>>({})

    useEffect(() => {
        const getApplications = async () => {
            const token = localStorage.getItem('token')
            const response = await fetch("http://localhost:5000/api/application/my", {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token || ''
                }
            })
            const data = await response.json()
            console.log(data)
            setApplications(data)
        }
        getApplications()
    }, [])

    const handleReview = async (id: number) => {
        const token = localStorage.getItem('token')

        const response = await fetch(
            `http://localhost:5000/api/application/${id}/review`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token || ''
                },
                body: JSON.stringify({
                    review: reviews[id]
                })
            }
        )

        const data = await response.json()
        console.log(data)

        setApplications(applications.map((application) => {
            if (application.id === id) {
                return {
                    ...application,
                    review: reviews[id]
                }
            }

            return application
        }))

        setReviews({
            ...reviews,
            [id]: ''
        })
    }
    return (
        <div className={styles.container}>

            <Swiper className={styles.swiper}
                modules={[Autoplay]}
                navigation
                autoplay={{
                    delay: 3000
                }}
                loop
                grabCursor={true}
            >
                <SwiperSlide>
                    <img src='/images/1.jpg' />
                </SwiperSlide>

                <SwiperSlide>
                    <img src='/images/2.jpg' />
                </SwiperSlide>

                <SwiperSlide>
                    <img src='/images/3.jpg' />
                </SwiperSlide>

                <SwiperSlide>
                    <img src='/images/4.jpg' />
                </SwiperSlide>
            </Swiper>
            <h1 className={styles.container__title}>Заявки</h1>

            <div className={styles.applications}>
                {
                    applications.map((application) => (
                        <div key={application.id} className={styles.application}>
                            <div className={styles.course}>Курс: {application.course}</div>
                            <div>
                                Дата начала: {
                                    new Date(application.startDate).toLocaleDateString('ru-RU')
                                }
                            </div>
                            <div>Оплата: {application.payment}</div>
                            <div className={`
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
                            <div>Отзыв: {application.review || 'Пока нет'}</div>
                            {
                                application.status === 'Обучение завершено' && (
                                    <>
                                        <textarea
                                            className={styles.textarea}
                                            placeholder='Напишите отзыв'
                                            value={reviews[application.id] || ''}
                                            onChange={(e) =>
                                                setReviews({
                                                    ...reviews,
                                                    [application.id]: e.target.value
                                                })
                                            }
                                        />

                                        <button
                                            className={styles.reviewButton}
                                            onClick={() => handleReview(application.id)}
                                        >
                                            Отправить отзыв
                                        </button>
                                    </>
                                )
                            }
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default MyApplication