import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
export default function Login() {
  return (
    <div className='container py-5'>
        <div className='row justify-content-center'>
            <div className='col-12 col-sm-10 col-md-8 col-lg-6'>
                <div className='card shadow-sm'>
                    <div className='card-body p-4'>
                        <h3 className='mb-4 text-center'>Login Account</h3>
                        <form>
                             <div className='mb-3'>
                               <label className='form-label'>Email</label>
                                    <input
                                    type='Email'
                                    name='Email'
                                    className='form-control'
                                    placeholder='Enter Email'
                                    required/>
                            </div>
                            <div className='mb-3'>
                               <label className='form-label'>Password</label>
                                    <input
                                    type='password'
                                    name='password'
                                    className='form-control'
                                    placeholder='Min 6 characters'
                                    required/>
                            </div>

                            <button type='submit' className='btn btn-primary w-100'>Login

                            </button>
                        </form>
                        <div className='text-center mt-3'>
                            <span>not registered?</span>
                            <Link to= "/signup">Sign Up</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
