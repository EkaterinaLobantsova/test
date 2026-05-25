import { useState } from 'react';
import Button from './components/Button.jsx';
import Input from './components/Input.jsx';
import './App.css';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function CreateApplication() {
  const [form, setForm] = useState({
    course: '',
    start_date: '',
    payment_method: '',
    status: '',
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const formattedDate = new Date(form.start_date.split('.').reverse().join('-'));
      const response = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          courseId: Number(form.course),
          start_date: formattedDate,
          payment_method: form.payment_method,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccessMessage('Заявка оставлена');
        setErrorMessage('');
        setForm({
          course: '',
          start_date: '',
          payment_method: '',
          status: '',
        });
      } else {
        setErrorMessage(data.message || 'Ошибка');
        setSuccessMessage('');
      }
      console.log(data);
    } catch (e) {
      console.log('Ошибка');
    }
  };

  return (
    <div className='container'>
      <div className='applications'>
        <h1 className='h-regi'>Оставить заявку</h1>

        <select name='course' value={form.course} onChange={handleChange} className='input'>
          <option value=''>Выберите курс</option>
          <option value='4'>Основы алгоритмизации и программирования</option>
          <option value='5'>Основы веб-дизайна</option>
          <option value='6'>Основы проектирования баз данных</option>
        </select>

        <Input
          name='start_date'
          placeholder='дд.мм.гггг'
          value={form.start_date}
          onChange={handleChange}
        />

        <select
          name='payment_method'
          value={form.payment_method}
          onChange={handleChange}
          className='input'
        >
          <option value=''>Выберите способ оплаты</option>
          <option value='CASH'>Наличные</option>
          <option value='TRANSFER'>Перевод</option>
        </select>

        <Button text='Оставить заявку' onClick={handleSubmit} />
        {errorMessage && <p className='error'>{errorMessage}</p>}
        {successMessage && (
          <p className='success'>
            {successMessage}
            {''}
            <Link to='/applications'>Перейти к моим заявкам</Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default CreateApplication;
