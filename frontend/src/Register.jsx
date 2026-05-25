import { useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import './App.css';
import React from 'react';
import { IMaskInput } from 'react-imask';
import { Link } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({
    login: '',
    password: '',
    surname: '',
    name: '',
    lastname: '',
    phone: '',
    email: '',
  });

  // const formatPhone = (value) => {
  //   let digits = value.replace(/\D/g, '');
  //   if (digits.length === 0) return '';

  //   let result = '';
  //   if (digits[0]) result += digits[0];
  //   if (digits.length > 1) {
  //     result += '8(' + digits.slice(1, 4);
  //   }
  //   if (digits.length >= 4) {
  //     result += ')' + digits.slice(4, 7);
  //   }
  //   if (digits.length >= 7) {
  //     result += '-' + digits.slice(7, 9);
  //   }
  //   if (digits.length >= 9) {
  //     result += '-' + digits.slice(9, 11);
  //   }
  //   return result;
  // };

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const validateLogin = (login) => {
    const regex = /^[a-zA-Z0-9]{6,}$/;
    return {
      valid: regex.test(login),
      message: login
        ? regex.test(login)
          ? 'Логин корректный'
          : 'Минимум 6 символов, латиница и цифры'
        : 'Минимум 6 символов, латиница и цифры',
    };
    //if (!login) return 'Минимум 6 символов, латиница и цифры';
    //return regex.test(login) ? 'Логин корректный' : 'Минимум 6 символов, латиница и цифры';
  };

  const validatePassword = (password) => {
    return {
      valid: password.length >= 8,
      message: password
        ? password.length >= 8
          ? 'Пароль корректный'
          : 'Минимум 8 символов'
        : 'Минимум 8 символов',
    };
    //if (!password) return 'Минимум 8 символов';
    //return password.length >= 8 ? 'Пароль корректный' : 'Минимум 8 символов';
  };

  const validateSurname = (value) => {
    const regex = /^[А-Яа-яЁё\s]+$/;
    return {
      valid: regex.test(value),
      message: value
        ? regex.test(value)
          ? 'Фамилия корректна'
          : 'Только кириллица и пробелы'
        : 'Введите фамилию',
    };
    //if (!value) return 'Только кириллица и пробелы';
    //return regex.test(value) ? 'Фамилия корректна' : 'Только кириллица и пробелы';
  };

  const validateName = (value) => {
    const regex = /^[А-Яа-яЁё\s]+$/;
    return {
      valid: regex.test(value),
      message: value
        ? regex.test(value)
          ? 'Имя корректно'
          : 'Только кириллица и пробелы'
        : 'Введите имя',
    };
    //if (!value) return 'Только кириллица и пробелы';
    //return regex.test(value) ? 'Имя корректно' : 'Только кириллица и пробелы';
  };

  const validateLastname = (value) => {
    const regex = /^[А-Яа-яЁё\s]+$/;
    return {
      valid: regex.test(value),
      message: value
        ? regex.test(value)
          ? 'Отчество корректно'
          : 'Только кириллица и пробелы'
        : 'Введите отчество',
    };
    //if (!value) return 'Только кириллица и пробелы';
    //return regex.test(value) ? 'Отчество корректно' : 'Только кириллица и пробелы';
  };

  const validatePhone = (phone) => {
    const regex = /^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/;
    return {
      valid: regex.test(phone),
      message: phone
        ? regex.test(phone)
          ? 'Телефон корректен'
          : 'Формат 8(ххх)ххх-хх-хх'
        : 'Введите телефон в формате 8(ххх)ххх-хх-хх',
    };
    //if (!phone) return 'Введите телефон в формате 8(999)999-99-99';
    //return regex.test(phone) ? 'Телефон корректный' : 'Введите телефон в формате 8(999)999-99-99';
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return {
      valid: regex.test(email),
      message: email
        ? regex.test(email)
          ? 'email корректен'
          : 'Формат name@example.ru'
        : 'Введите email',
    };
    //if (!email) return 'Введите email в формате name@example.ru';
    //return regex.test(email) ? 'email корректный' : 'Введите email в формате name@example.ru';
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setErrorMessage('');
  };

  const isFormValid =
    //validateLogin(form.login).message.includes('коррект') &&
    //validatePassword(form.password).message.includes('коррект') &&
    //validateSurname(form.surname).message.includes('коррект') &&
    //validateName(form.name).message.includes('коррект') &&
    //validateLastname(form.lastname).message.includes('коррект') &&
    //validatePhone(form.phone).message.includes('коррект') &&
    //validateEmail(form.email).message.includes('коррект');

    validateLogin(form.login).valid &&
    validatePassword(form.password).valid &&
    validateSurname(form.surname).valid &&
    validateName(form.name).valid &&
    validateLastname(form.lastname).valid &&
    validatePhone(form.phone).valid &&
    validateEmail(form.email).valid;

  const handleSubmit = async () => {
    if (!isFormValid) {
      setErrorMessage('Пожалуйста, исправьте ошибки в форме');
      setSuccessMessage('');
      return;
    }
    //console.log('click');
    //console.log('form data:', form);
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccessMessage('Вы зарегистрированы');
        setErrorMessage('');
        setForm({
          login: '',
          password: '',
          surname: '',
          name: '',
          lastname: '',
          phone: '',
          email: '',
        });
      } else {
        setErrorMessage(data.message || 'Ошибка регистрации');
        setSuccessMessage('');
      }
    } catch (err) {
      setErrorMessage('Ошибка соединения с сервером');
      setSuccessMessage('');
    }
    //console.log(data);
  };
  return (
    <div className='container'>
      <div className='register'>
        <h1 className='h-regi'>Регистрация</h1>
        <div className='form'>
          <Input
            name='login'
            placeholder='Введите логин'
            value={form.login}
            onChange={handleChange}
            hint={validateLogin(form.login)}
          />
          <Input
            name='password'
            type='password'
            placeholder='Введите пароль'
            value={form.password}
            onChange={handleChange}
            hint={validatePassword(form.password)}
          />
          <Input
            name='surname'
            placeholder='Введите фамилию'
            value={form.surname}
            onChange={handleChange}
            hint={validateSurname(form.surname)}
          />
          <Input
            name='name'
            placeholder='Введите имя'
            value={form.name}
            onChange={handleChange}
            hint={validateName(form.name)}
          />
          <Input
            name='lastname'
            placeholder='Введите отчество'
            value={form.lastname}
            onChange={handleChange}
            hint={validateLastname(form.lastname)}
          />
          {/* <Input
            name='phone'
            placeholder='Введите телефон'
            value={form.phone}
            onChange={handleChange}
            hint={validatePhone(form.phone)}
          /> */}

          <Input
            name='phone'
            placeholder='Введите телефон'
            value={form.phone}
            onChange={handleChange}
            hint={validatePhone(form.phone)}
            mask='8(000)000-00-00'
          />

          <Input
            name='email'
            type='email'
            placeholder='Введите email'
            value={form.email}
            onChange={handleChange}
            hint={validateEmail(form.email)}
          />
        </div>
        <Button text='Зарегистрироваться' onClick={handleSubmit} disabled={!isFormValid} />
        {errorMessage && <p className='error'>{errorMessage}</p>}
        {successMessage && <p className='success'>{successMessage}</p>}
        <div className='login-link'>
          <span>У вас уже есть аккаунт?</span>
          <Link to='/login'>Авторизуйтесь</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
