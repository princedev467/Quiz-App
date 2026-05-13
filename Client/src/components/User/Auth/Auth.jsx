import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addRegister, forgetPassword, resetPassword, userCheck, userLogin, userVerify } from '../../../Redux/slice/auth.slice';
import { useNavigate, useParams } from 'react-router-dom';
import { boolean, object, string } from 'yup';
import { useFormik } from 'formik';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
// import { userCheck } from '../Redux/slice/auth.slice';

function Auth(props) {

  const [type, setType] = useState('login');
  const [otptype, setOtpType] = useState('signup')
  const dispatch = useDispatch()

 
  const navigate = useNavigate()


  useEffect(() => {

    dispatch(userCheck())

  }, [])

  let intialval = {}, authSchema = {}

  const auth = useSelector(state => state.auth)
  console.log(auth);


  // const { enqueueSnackbar }= useSnackbar();

  // intial value of formik   && yupschema for validation
  if (type === 'signup') {

    // signup
    intialval = {
      name: '',
      email: '',
      password: '',
      cpassword: '',
      terms: false
    }

    authSchema = {
      name: string().required(),
      email: string().email().required(),
      password: string().required(),
      cpassword: string().required(),
      terms: boolean().required().oneOf([true], 'please select terms & Condition')
    }

  } else if (type === 'verifyUser') {

    // verifyotp
    intialval = {
      OTP: ''
    }

    authSchema = {
      OTP: string().required()
    }
  } else if (type === 'login') {

    // login

    intialval = {
      email: '',
      password: '',
      terms: false
    }

    authSchema = {
      email: string().email().required(),
      password: string().required(),
      terms: boolean()
       }
  } else if (type === 'forgotPassword') {

    //forget password
    intialval = {
      email: '',

    }

    authSchema = {
      email: string().email().required(),

    }
  } else if (type === 'resetPassword') {
    // reset passsword
    intialval = {
      password: '',
      cpassword: ''
    }

    authSchema = {
      password: string().required(),
      cpassword: string().required()
    }
  }



  const formik = useFormik({
    initialValues: intialval,
    validationSchema: object(authSchema),
    enableReinitialize: true,
    onSubmit: async values => {
      console.log(values);
      // onsubmit  
      if (type === 'signup') {
        const res = await dispatch(addRegister({...values,role:Instructor?Instructor:'user'}));

        localStorage.setItem('email', values.email)
        if (res.type === 'auth/addRegister/fulfilled') {
          setType('verify OTP')


        }

      } else if (type === 'forgotPassword') {
        const res = await dispatch(forgetPassword(values));

        localStorage.setItem('email', values.email);

        if (res.type === 'auth/forgetPassword/fulfilled') {
          setType('verify OTP')
          setOtpType('forgotPassword');

        }
      } else if (type === 'verify OTP') {
        const res = await dispatch(userVerify({ email: localStorage.getItem("email"), OTP: values.OTP }))

        console.log(res);



        if (res.type === 'auth/userVerify/fulfilled') {
          if (otptype === 'forgotPassword') {
            setType('resetPassword')
          } else {
            setType('login')
          }


        }

      } else if (type === 'resetPassword') {
        const res = await dispatch(resetPassword({ email: localStorage.getItem("email"), password: values.password }))

        if (res.type === 'auth/resetPassword/fulfilled') {
          setType('login')

        }
      } else if (type === 'login') {
        console.log(values);
        
        const res = await dispatch(userLogin(values));

          //login type admin
        if (res.type === 'auth/userLogin/fulfilled' && res.payload.role==='admin') {

          navigate('/admin');

            //login type user
        }else  if (res.type === 'auth/userLogin/fulfilled' && res.payload.role==='user') {

          navigate('/');
        }
        console.log(res);

      }


    }
  });

  const { handleSubmit, handleChange, handleBlur, values, errors, touched } = formik

  console.log(errors);

  const handleGoogle = () => {
    try {
      window.location.href = 'http://localhost:2022/api/v1/user/auth/google'

    } catch (error) {
      console.log(error);

    }
  }

  const handleFacebook= ()=>{
    try {
      window.location.href='http://localhost:2022/api/v1/user/auth/facebook'
    } catch (error) {
        console.log(error);
    }
  }
  {
    if (auth.isLoading) {
      return <Box sx={{ display: 'flex' }}>
        <CircularProgress />
      </Box>

    }
  }

  return (
    <div className="auth-wrapper">
      {/* Animated background shapes */}
      <div className="auth-bg-shape shape-1"></div>
      <div className="auth-bg-shape shape-2"></div>

      <div className="auth-card">
        {/* Left Side - Branding */}
        <div className="auth-left">
          <div className="auth-left-content">
            <h2>Welcome to our largest community</h2>
            <p>Let's learn something new today! 4k+ Students joined us, now it's your turn to elevate your skills.</p>
            
            {/* <div className="auth-stats">
              <div className="auth-avatars">
                <img src="/assets/images/avatar/01.jpg" alt="avatar" />
                <img src="/assets/images/avatar/02.jpg" alt="avatar" />
                <img src="/assets/images/avatar/03.jpg" alt="avatar" />
                <img src="/assets/images/avatar/04.jpg" alt="avatar" />
              </div>
              <p>4k+ Active Students</p>
            </div> */}
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-right">
          <div className="auth-header">
            <h3>{type === 'verify OTP' ? 'Verify OTP' : type === 'forgotPassword' ? 'Forgot Password' : type === 'resetPassword' ? 'Reset Password' : type}</h3>
            <p>Nice to see you! Please enter your details below.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {(type === 'signup' || type === 'login' || type === 'forgotPassword' || type === 'resetPassword') ? (
              <>
                {type === 'signup' && (
                  <div className="auth-form-group">
                    <label htmlFor="name">Full Name *</label>
                    <div className="auth-input-wrapper">
                      <i className="bi bi-person-fill auth-input-icon"></i>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        className="auth-input"
                        placeholder="John Doe"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        value={values.name}
                      />
                    </div>
                    {errors.name && touched.name && <span className="auth-error">{errors.name}</span>}
                  </div>
                )}

                {(type === 'signup' || type === 'login' || type === 'forgotPassword') && (
                  <div className="auth-form-group">
                    <label htmlFor="email">Email Address *</label>
                    <div className="auth-input-wrapper">
                      <i className="bi bi-envelope-fill auth-input-icon"></i>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        className="auth-input"
                        placeholder="hello@example.com"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        value={values.email}
                      />
                    </div>
                    {errors.email && touched.email && <span className="auth-error">{errors.email}</span>}
                  </div>
                )}

                {(type === 'signup' || type === 'resetPassword' || type === 'login') && (
                  <div className="auth-form-group">
                    <label htmlFor="password">Password *</label>
                    <div className="auth-input-wrapper">
                      <i className="fas fa-lock auth-input-icon"></i>
                      <input
                        type="password"
                        name="password"
                        id="password"
                        className="auth-input"
                        placeholder="••••••••"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        value={values.password}
                      />
                    </div>
                    {errors.password && touched.password && <span className="auth-error">{errors.password}</span>}
                  </div>
                )}

                {(type === 'resetPassword' || type === 'signup') && (
                  <div className="auth-form-group">
                    <label htmlFor="cpassword">Confirm Password *</label>
                    <div className="auth-input-wrapper">
                      <i className="fas fa-lock auth-input-icon"></i>
                      <input
                        type="password"
                        name="cpassword"
                        id="cpassword"
                        className="auth-input"
                        placeholder="••••••••"
                        onBlur={handleBlur}
                        onChange={handleChange}
                        value={values.cpassword}
                      />
                    </div>
                    {errors.cpassword && touched.cpassword && <span className="auth-error">{errors.cpassword}</span>}
                  </div>
                )}

                {(type === 'signup' || type === 'login') && (
                  <div className="auth-form-group auth-checkbox">
                    <input
                      type="checkbox"
                      name="terms"
                      id="terms"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      checked={values.terms}
                    />
                    <label htmlFor="terms">
                      By {type}, you agree to the <a href="#">terms of service</a>
                    </label>
                    {errors.terms && touched.terms && <span className="auth-error" style={{marginLeft: 'auto'}}>{errors.terms}</span>}
                  </div>
                )}
              </>
            ) : (
              <div className="auth-form-group">
                <label htmlFor="OTP">OTP *</label>
                <div className="auth-input-wrapper">
                  <i className="fas fa-key auth-input-icon"></i>
                  <input
                    type="text"
                    name="OTP"
                    id="OTP"
                    className="auth-input"
                    placeholder="Enter 6-digit OTP"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.OTP}
                  />
                </div>
                {errors.OTP && touched.OTP && <span className="auth-error">{errors.OTP}</span>}
              </div>
            )}

            {type === 'login' && (
              <div className="auth-forgot">
                <a href="#" onClick={(e) => { e.preventDefault(); setType('forgotPassword'); }}>Forgot Password?</a>
              </div>
            )}

            <button type="submit" className="auth-btn-submit">{type}</button>
          </form>

          {(type === 'login' || type === 'signup') && (
            <>
              <div className="auth-divider">
                <span>Or continue with</span>
              </div>

              <div className="auth-social">
                <a href="#" onClick={(e) => { e.preventDefault(); handleGoogle(); }} className="auth-btn-social google">
                  <i className="fab fa-google"></i> Google
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); handleFacebook(); }} className="auth-btn-social facebook">
                  <i className="fab fa-facebook-f"></i> Facebook
                </a>
              </div>
            </>
          )}

          <div className="auth-switch">
            {type === 'signup' ? (
              <span>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setType('login'); }}>Sign in</a></span>
            ) : type === 'login' ? (
              <span>Create A New Account? <a href="#" onClick={(e) => { e.preventDefault(); setType('signup'); }}>Sign up</a></span>
            ) : (
              <span>Back to <a href="#" onClick={(e) => { e.preventDefault(); setType('login'); }}>Sign in</a></span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Auth;