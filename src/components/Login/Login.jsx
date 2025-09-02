import axios from 'axios';
import { useFormik } from 'formik';
import Joi from 'joi';
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast';
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/userContext.jsx';

export default function Login() {
  const Navigate = useNavigate()
  const [loding, setloding] = useState(false)
  const { setuserToken, getUser } = useContext(UserContext)

  const schema = Joi.object().keys({
    email: Joi.string().email().trim().required().messages({
      "string.empty": "email is not allowed to be empty",
      "string.email": "email must be a valid email",
    }),
    password: Joi.string().pattern(/^[A-Za-z0-9]{5,20}$/).required().messages({
      "string.pattern.base": "password must be valid minmum 6 maxmum 20",
      "string.empty": "password is not allowed to be empty",

    }),
  })

  function joiValidation(value) {
    const errors = {}
    const { error } = schema.validate(value, { abortEarly: false })
    error?.details?.forEach(elm => errors[elm.path[0]] = elm.message);
    return errors
  }
  //submit function 
  async function handleLogin(formValues) {

    setloding(true)
    await axios.post(`http://localhost:3000/saraha/user/signin`, formValues)
      .then((res) => {

        setloding(false)
        if (res) {
          toast.success(res.data.message)
          Cookies.set('userToken', res.data.token)
          setuserToken(res.data.token)
          Navigate('/')
        }
      })
      .catch((err) => {

        setloding(false)
        if (err) return toast.error(err?.response?.data?.message)
      })

  }



  const Formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validate: joiValidation,
    onSubmit: handleLogin

  })






  return <>
    <div className='pt-15 h-lvh   '>
      <div className='  h-full  container p-1'>
        <div className=' h-full  flex justify-center items-center flex-col '>
          <h3 className='text-center font-bold text-cyan-500 text-4xl my-2 p-2'>Login</h3>
          <form onSubmit={Formik.handleSubmit} className='w-[60%]'>
            <div className='   flex flex-col mt-3'>
              <input onChange={Formik.handleChange} onBlur={Formik.handleBlur} value={Formik.values.email} name='email' className='w-full  rounded-md p-2 outline-cyan-400 border-[1px] border-gray-200 my-2 ' type="email" placeholder='email' />
              {Formik.errors.email && Formik.touched.email ? <div className='text-red-500'>{Formik.errors.email}</div> : null}
              <input onChange={Formik.handleChange} onBlur={Formik.handleBlur} value={Formik.values.password} name='password' className='w-full  rounded-md p-2 outline-cyan-400 border-[1px] border-gray-200 my-2 ' type="password" placeholder='password' />
              {Formik.errors.password && Formik.touched.password ? <div className='text-red-500'>{Formik.errors.password}</div> : null}

            </div>
            <div className='flex  justify-center mt-3'>
              <button className='border-cyan-500 px-3 py-2 border-2 rounded-sm hover:bg-cyan-500 hover:text-white'>{loding ? <i className="fa-solid fa-spinner fa-spin"></i> : 'sign in'}</button>
            </div>
          </form>


        </div>
      </div>

    </div>
  </>
}
