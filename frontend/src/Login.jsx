import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from './components/Input';
import Button from './components/Button';
import './App.css';

function Login() {
  const [form, setForm] = useState({
    login: '',
    password: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);

        setSuccessMessage('Успешный вход');
        setErrorMessage('');

        // 👇 переход по роли
        if (data.role === 'ADMIN') {
          navigate('/admin');
        } else {
          navigate('/applications');
        }
      } else {
        setErrorMessage(data.message || 'Неверный логин или пароль');
        setSuccessMessage('');
      }
    } catch (err) {
      console.log(err);
      setErrorMessage('Ошибка авторизации');
      setSuccessMessage('');
    }
  };

  return (
    <div className='container'>
      <div className='register'>
        <h1 className='h-regi'>Авторизация</h1>

        <div className='form'>
          <Input
            name='login'
            placeholder='Введите логин'
            value={form.login}
            onChange={handleChange}
          />

          <Input
            name='password'
            type='password'
            placeholder='Введите пароль'
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <Button text='Продолжить' onClick={handleSubmit} />

        {errorMessage && <p className='error'>{errorMessage}</p>}
        {successMessage && <p className='success'>{successMessage}</p>}

        <div className='login-link'>
          <span>У вас ещё нет аккаунта? </span>
          <Link to='/'>Зарегистрируйтесь</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
