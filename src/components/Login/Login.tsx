import '../Login/Login.css';
import { useState } from 'react';
import loginBg from '../../assets/login.jpg'

type LoginValues = {
  username?: string;
  password?: string;
};

type errorsData = Partial<Record<keyof LoginValues, string>>;
type touchedData = Partial<Record<keyof LoginValues, boolean>>;

const userCreds:LoginValues = {
    username : '',
    password : '',
}

function Login(){
   const [formData , setFormData] = useState<LoginValues>(userCreds);
   const [errors, setErrors] = useState<errorsData>({});
   const [touched, setTouched] = useState<touchedData>({});

   const handleValue = (e:any) =>{
    const {name, value} = e.target;
    setFormData(()=>({
        ...formData,
        [name]: value,
    }));

    if(touched[name as keyof LoginValues]){
        const updateVals = {
            ...formData,
            [name]: true,
        } as LoginValues;
        setErrors(validateForm(updateVals));
    }
   };

   const handleBlur = (e:any) =>{
    const {name} = e.target;
    setTouched((prev)=>({
        ...prev,
        [name]:true,
    }));
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
   }

   const validateForm = (vals:LoginValues):errorsData => {
    const newErrors: LoginValues = {};

    if(!vals.username) {newErrors.username = "user name is required"};
    if(!vals.password) {newErrors.password = 'Password is required'};

    return newErrors;
   }

   const submitForm = (e:any) =>{
    e.preventDefault();
    const touchedFields = {
        username: true,
        password: true,
    }
    setTouched(touchedFields);
    const validationError =  validateForm(formData);
    setErrors(validationError);

    if(Object.keys(validationError).length > 0){
        setErrors(validationError);
        return;
    }
    alert('login successfull!')
    console.log("Form submitted:", formData);
    setFormData({username : '', password :'',});
    setErrors({});
   }

    return (
        <>
            <div className="container login">
                <div className="logo-section">
                    <img src="" alt="company logo" className="logo" />
                </div>
                <div className="row login_for_mobile_view">
                     <div className="col-md-6">
                        <div className="login_section">
                             <div className="header">
                                <h3 className="login_title">Login</h3>
                             </div>
                             <div className="login_form">
                                <form onSubmit={submitForm}>
                                    <div className="login_input_group">
                                        <label className='input-label'>User Name</label>
                                        <input type="text" name="username" value={formData.username} onChange={handleValue} onBlur={handleBlur} className="input-field" placeholder='Enter Your Username' />
                                        {touched.username && errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
                                    </div>
                                    <div className="login_input_group">
                                        <label className='input-label'>Password</label>
                                        <input type="password" name="password" value={formData.password} onChange={handleValue} onBlur={handleBlur} className="input-field" placeholder='Enter Your Username' />
                                        {touched.password && errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
                                    </div>
                                </form>
                             </div>
                             <div className="login_footer">
                                <div className="signup_text">
                                     If your new here create an account <a href="/">here</a>
                                </div>
                                <div className="login-submit-btn">
                                    <button className=" btn btn-success" type='submit'> Login </button>
                                </div>
                                <div className="login_with_others">
                                    <h3>section about login with google or facebook</h3>
                                </div>
                            </div>
                        </div>
                     </div>
                        <div className="col-md-6">
                            <div className="login_welcome_section">
                                 <div className="welcome_text">
                                    <h3>Welcome</h3>
                                </div>
                                <div className="welcome_image_banner">
                                    <img src={loginBg} alt="welcome text image" className="welcome_banner" />
                                </div>
                            </div>
                        </div>
              
                </div>
            </div>
        </>
    )

}
export default Login