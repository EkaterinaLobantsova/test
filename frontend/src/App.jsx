import { Routes, Route } from 'react-router-dom';
import Register from './Register';
import Login from './Login';
import Applications from './Applications';
import PrivateRoute from './PrivateRoute';
import CreateApplication from './CreateApplication';
import AdminPanel from './AdminPanel';
import Home from './Home';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Register />} />
      <Route path='/login' element={<Login />} />
      <Route
        path='/applications'
        element={
          <PrivateRoute>
            <Applications />
          </PrivateRoute>
        }
      />
      <Route path='/create-application' element={<CreateApplication />} />
      <Route path='/admin' element={<AdminPanel />} />
      <Route path='/home' element={<Home />} />
    </Routes>
  );
}

export default App;
