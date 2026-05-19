import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import SignUp from './pages/SignUp/SignUp'
import SignIn from './pages/SignIn/SignIn'
import CreateApplication from './pages/CreateApplication/CreateApplication'
import MyApplication from './pages/MyApplication/MyApplication'
import AdminApplication from './pages/AdminApplication/AdminApplication'


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/signUp' element={<SignUp />} />
        <Route path='/signIn' element={<SignIn />} />
        <Route path='/createapplication' element={<CreateApplication />} />
        <Route path='/myapplication' element={<MyApplication />} />
        <Route path='/admin' element={<AdminApplication />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
