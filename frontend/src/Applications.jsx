import { useEffect, useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import './App.css';
import { useNavigate } from 'react-router-dom';

function Applications() {
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    const fetchApplications = async () => {
      const res = await fetch('http://localhost:5000/api/applications/user', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setApplications(data);
    };
    fetchApplications();
  }, []);

  const [feedback, setFeedback] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const navigate = useNavigate();
  const handleSendFeedback = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ text: feedback }),
      });

      const data = await response.json();
      setFeedbacks((prev) => [data, ...prev]);
      setFeedback('');
      console.log(data);
    } catch (e) {
      console.log('Ошибка');
    }
  };

  useEffect(() => {
    const fetchFeedbacks = async () => {
      const res = await fetch('http://localhost:5000/api/feedback', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      setFeedbacks(data);
    };
    fetchFeedbacks();
  }, []);

  return (
    <div className='container'>
      <div className='applications'>
        <h1 className='h-regi'>Мои заявки</h1>

        <table className='table'>
          <thead>
            <tr>
              <th>Наименование комнаты</th>
              <th>Дата начала</th>
              <th>Способ оплаты</th>
              <th>Статус</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td>{app.course?.name}</td>
                <td>{new Date(app.start_date).toLocaleDateString()}</td>
                <td>{app.payment_method}</td>
                <td>{app.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <Input
          name='feedback'
          placeholder='Оставьте отзыв'
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          textarea
        />

        <Button text='Оставить отзыв' onClick={handleSendFeedback} />
        <Button
          text='Оставить заявку на обучение'
          onClick={() => navigate('/create-application')}
        />
        <div className='feedback-list'>
          {feedbacks.map((fb) => (
            <p key={fb.id}>{fb.text}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Applications;
