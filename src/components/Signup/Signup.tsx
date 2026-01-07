import { useState, type FormEvent } from 'react';
import '../Signup/Signup.css';

type FormValues = {
    firstname:string,
    lastname:string,
    email:string,
    mobilenumber:string,
    password:string,
    cnfrmpassword:string,
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type touchedFields = Partial<Record< keyof FormValues, boolean>>;

const initialFormData: FormValues = {
    firstname: '',
    lastname:'',
    email: '',
    mobilenumber: '',
    password:'',
    cnfrmpassword:'',
};

function Signup (){

    const [formData, setFormData] = useState<FormValues>(initialFormData);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<touchedFields>({});

    const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const validate = (vals: FormValues): FormErrors => {
        const newErrors:FormErrors = {};

        if(!vals.firstname.trim()){
            newErrors.firstname = "First Name is required";
        }
        if(!vals.lastname.trim()){
            newErrors.lastname = "Last Name  is required";
        }
        if(!vals.email.trim()){
            newErrors.email = "E-mail is required";
        }else if(!isValidEmail(vals.email)){
            newErrors.email = " Please Enter Valid E-mail";
        }
        if(!vals.password){
            newErrors.password = "Password is required";
        }else if(vals.password.length < 6){
            newErrors.password = "Password must be more than 6 letters";
        }
        if(!vals.cnfrmpassword){
            newErrors.cnfrmpassword = "Confirm Password is required";
        }else if(vals.cnfrmpassword !== vals.password){
            newErrors.cnfrmpassword = "Confirm Password is must be same as password."
        }
        if(vals.mobilenumber){
            const digitsNumberOnly = vals.mobilenumber.replace(/\D/g, "");
            if(digitsNumberOnly.length < 10){
                newErrors.mobilenumber = " Mobile number must be 10 digits."
            }
        }

        return newErrors;
    };

    const handleChange= (e:any)=>{
        const {name, value} = e.target;

        setFormData((data)=>({
            ...data,
            [name]:value,
        }));

        if(touched[name as keyof FormValues]){
            const updateValues = {
                ...formData,
                [name]: value,
            } as FormValues;
            setErrors(validate(updateValues));
        }
    };

    const handleBlur = (e:any)=>{
        const {name} = e.target;
        setTouched((prev)=>({
            ...prev,
            [name]:true,
        }));
        const validationErrors = validate(formData);
        setErrors(validationErrors);
    };

    const submitSignup = (e:FormEvent) =>{
        e.preventDefault();

        const alltouched: touchedFields = {
            firstname : true,
            lastname:true,
            email:true,
            mobilenumber:true,
            password:true,
            cnfrmpassword:true,
        }
        setTouched(alltouched);

        const validationErrors = validate(formData);
        setErrors(validationErrors);

        if(Object.keys(validationErrors).length === 0 ){
            alert('signup is successfully !!!')
            console.log('form submitted', formData);
            setFormData(initialFormData);
            setTouched({});
        }
    };
    return (
        <>
         <div className="container signup">
            <div className="logo-section">
                <img src="" alt="company logo" className="logo" />
            </div>
                <div className="signup_form_section">
                    <form onSubmit={submitSignup} noValidate>
                        <div className="signup_form">
                            <div className="singup_title">
                                <h2>Sign Up</h2>
                            </div>
                            <div className="signup_input_field">
                                <label className='signup_labelText'> First Name <p className='signup_required_symbol'>*</p> </label> 
                                <input type="text" name='firstname' value={formData.firstname} onChange={handleChange} onBlur={handleBlur} placeholder='Enter Your First Name' />
                                {touched.firstname && errors.firstname && (<span style={{ color: "red", fontSize: "0.875rem" }}>{errors.firstname}</span>)}
                            </div>
                            <div className="signup_input_field">
                                <label className='signup_labelText'> Last Name <p className='signup_required_symbol'>*</p> </label>
                                <input type="text" name='lastname' value={formData.lastname} onChange={handleChange} onBlur={handleBlur} placeholder='Enter Your Last Name' />
                                {touched.lastname && errors.lastname && (<span style={{ color: "red", fontSize: "0.875rem" }}>{errors.lastname}</span>)}
                            </div>
                            <div className="signup_input_field">
                                <label className='signup_labelText'> E-mail  <p className='signup_required_symbol'>*</p></label>
                                <input type="text" name='email' value={formData.email} onChange={handleChange} onBlur={handleBlur} placeholder='Enter Your email' />
                                {touched.email && errors.email && (<span style={{ color: "red", fontSize: "0.875rem" }}>{errors.email}</span>)}
                            </div>
                            <div className="signup_input_field">
                                <label className='signup_labelText'> Mobile Number <p className='signup_required_symbol'>*</p> </label>
                                <input type="text" name='mobilenumber' value={formData.mobilenumber} onChange={handleChange} onBlur={handleBlur} placeholder='Enter Your Mobile Number' />
                                {touched.mobilenumber && errors.mobilenumber && (<span style={{ color: "red", fontSize: "0.875rem" }}>{errors.mobilenumber}</span>)}
                            </div>
                            <div className="signup_input_field">
                                <label className='signup_labelText'> Password <p className='signup_required_symbol'>*</p> </label>
                                <input type="password" name='password' value={formData.password} onChange={handleChange} onBlur={handleBlur} placeholder='Enter Your Password' />
                                {touched.password && errors.password && (<span style={{ color: "red", fontSize: "0.875rem" }}>{errors.password}</span>)}
                            </div>
                            <div className="signup_input_field">
                                <label className='signup_labelText'> Confirm Password <p className='signup_required_symbol'>*</p> </label>
                                <input type="password" name='cnfrmpassword' value={formData.cnfrmpassword} onChange={handleChange} onBlur={handleBlur} placeholder='Enter Your Confirm Password' />
                                {touched.cnfrmpassword && errors.cnfrmpassword && (<span style={{ color: "red", fontSize: "0.875rem" }}>{errors.cnfrmpassword}</span>)}
                            </div>
                            <div className="signup_footer">
                                <div className="login_redirection_text">
                                    <p>If you have already an account <a href="/login" className='login_link'>Click</a> here.</p>
                                </div>
                                <div className="submit-btn">
                                    <button className='btn btn-warning' type="submit">Sign Up</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
         </div>
        </>
    )
}

export default Signup