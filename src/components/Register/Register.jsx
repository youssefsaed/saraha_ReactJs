import axios from 'axios'
import { useFormik } from 'formik'
import Joi from 'joi'
import React, { useState } from 'react'
import toast from 'react-hot-toast'

export default function Register() {
    // const [errorMessage, seterrorMessage] = useState('')
    // const { setUserLogin } = useContext(UserContext)

    const [loding, setloding] = useState(false)
    // let navigate = useNavigate()
    //Joi validation
    const schema = Joi.object().keys({
        name: Joi.string().min(3).max(20).trim().required().messages({
            "string.empty": "name is not allowed to be empty",
            "string.min": "name length must be at least 3 characters long",
            "string.max": "name length must be less than or equal to 20 characters long"
        }),
        email: Joi.string().email().trim().required().messages({
            "string.empty": "email is not allowed to be empty",
            "string.email": "email must be a valid email",
        }),
        password: Joi.string().pattern(/^[A-Za-z0-9]{5,20}$/).required().messages({
            "string.pattern.base": "password must be valid minmum 6 maxmum 20",
            "string.empty": "password is not allowed to be empty",

        }),
        confirmPassword: Joi.string().valid(Joi.ref('password')).required().messages({
            "string.empty": "repassword is not allowed to be empty",
            "any.only": "repassword must be match password",
        })
    })

    function joiValidation(value) {
        const errors = {}
        const { error } = schema.validate(value, { abortEarly: false })
        error?.details?.forEach(elm => errors[elm.path[0]] = elm.message);
        return errors
    }
    //submit function 
    async function handleRegister(formValues) {
        setloding(true)
        await axios.post(`http://localhost:3000/saraha/user/signup`, formValues)
            .then((res) => {
                setloding(false)
                if (res) return toast.success(res.data.message)
            })
            .catch((err) => {
                setloding(false)
                if (err) return toast.error(err?.response?.data?.message)
            })

    }



    const Formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: ''
        },
        validate: joiValidation,
        onSubmit: handleRegister

    })
    return <>
        <div className='pt-15 h-lvh   '>
            <div className='  h-full  container p-1'>
                <div className=' h-full  flex justify-center items-center flex-col '>
                    <h3 className='text-center font-bold text-cyan-500 text-4xl my-2 p-2'>Register</h3>
                    <form onSubmit={Formik.handleSubmit} className='w-[60%]'>
                        <div className='   flex flex-col mt-3'>
                            <input onChange={Formik.handleChange} onBlur={Formik.handleBlur} value={Formik.values.name} name='name' className='w-full  rounded-md p-2 outline-cyan-400 border-[1px] border-gray-200 my-2 ' type="text" placeholder='name' />
                            {Formik.errors.name && Formik.touched.name ? <div className='text-red-500'>{Formik.errors.name}</div> : null}
                            <input onChange={Formik.handleChange} onBlur={Formik.handleBlur} value={Formik.values.email} name='email' className='w-full  rounded-md p-2 outline-cyan-400 border-[1px] border-gray-200 my-2 ' type="email" placeholder='email' />
                            {Formik.errors.email && Formik.touched.email ? <div className='text-red-500'>{Formik.errors.email}</div> : null}
                            <input onChange={Formik.handleChange} onBlur={Formik.handleBlur} value={Formik.values.password} name='password' className='w-full  rounded-md p-2 outline-cyan-400 border-[1px] border-gray-200 my-2 ' type="password" placeholder='password' />
                            {Formik.errors.password && Formik.touched.password ? <div className='text-red-500'>{Formik.errors.password}</div> : null}
                            <input onChange={Formik.handleChange} onBlur={Formik.handleBlur} value={Formik.values.confirmPassword} name='confirmPassword' className='w-full  rounded-md p-2 outline-cyan-400 border-[1px] border-gray-200 my-2 ' type="password" placeholder='confirmPassword' />
                            {Formik.errors.confirmPassword && Formik.touched.confirmPassword ? <div className='text-red-500'>{Formik.errors.confirmPassword}</div> : null}



                        </div>
                        <div className='flex  justify-center mt-3'>
                            <button className='border-cyan-500 px-3 py-2 border-2 rounded-sm hover:bg-cyan-500 hover:text-white'>{loding ? <i className="fa-solid fa-spinner fa-spin"></i> : 'sign up'}</button>
                        </div>
                    </form>


                </div>
            </div>

        </div>
    </>
}
