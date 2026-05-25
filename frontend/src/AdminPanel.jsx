import { useEffect, useState } from 'react';
import './App.css';

function AdminPanel() {
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');

  const fetchApplications = async (status = '') => {
    try {
      const url = status
        ? `http://localhost:5000/api/applications?status=${status}`
        : 'http://localhost:5000/api/applications';

      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      const data = await res.json();
      setApplications(data);
    } catch (e) {
      console.log('Ошибка загрузки');
    }
  };

  useEffect(() => {
    fetchApplications(statusFilter);
  }, [statusFilter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await fetch(`http://localhost:5000/api/applications/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      setApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app)),
      );
    } catch (e) {
      console.log('Ошибка обновления статуса');
    }
  };

  return (
    <div className='container'>
      <div className='applications'>
        <h1 className='h-regi'>Панель администратора</h1>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className='input'
        >
          <option value=''>Все заявки</option>
          <option value='NEW'>Новая</option>
          <option value='IN_PROGRESS'>Идет обучение</option>
          <option value='DONE'>Обучение завершено</option>
        </select>

        <table className='table'>
          <thead>
            <tr>
              <th>Курс</th>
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

                <td>{app.payment_method === 'CASH' ? 'Наличные' : 'Перевод'}</td>

                <td>
                  <select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                    className='input'
                  >
                    <option value='NEW'>Новая</option>
                    <option value='IN_PROGRESS'>Идет обучение</option>
                    <option value='DONE'>Завершено</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminPanel;
