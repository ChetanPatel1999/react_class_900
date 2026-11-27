import React from 'react'
import { useParams } from 'react-router-dom'

const CoursesDetail = () => {
    const courses = [
        {
            courseName: "Python Programming",
            duration: "3 Months",
            price: 8000,
            description: "Learn Python from basics to advanced concepts with practical projects."
        },
        {
            courseName: "Web Development",
            duration: "4 Months",
            price: 12000,
            description: "Learn HTML, CSS, JavaScript, Bootstrap and React to build modern websites."
        },
        {
            courseName: "Java Programming",
            duration: "3 Months",
            price: 10000,
            description: "Learn Java programming, OOP concepts, exception handling and JDBC."
        },
        {
            courseName: "Data Science",
            duration: "6 Months",
            price: 25000,
            description: "Learn Python, NumPy, Pandas, data visualization and machine learning basics."
        },
        {
            courseName: "MERN Stack Development",
            duration: "6 Months",
            price: 30000,
            description: "Learn MongoDB, Express.js, React and Node.js to develop full-stack web applications."
        }
    ]

    const data = useParams();  //{"course_name":"html"}
    console.log(data)   //
    const courseName = data.course_name;  //html
    const course = courses.find(course => course.courseName.toLowerCase() === courseName.toLowerCase());
    return (
        <div>
            {course ? (
                <div>
                    <h2 className='font-bold text-2xl'>{course.courseName}</h2>
                    <p className='text-lg'>Duration: {course.duration}</p>
                    <p className='text-xl font-semibold'>Price: ${course.price}</p>
                    <p className='text-gray-600'>{course.description}</p>
                </div>
            ) : (
                <p>Course not found.</p>
            )}
        </div>
    )
}

export default CoursesDetail
