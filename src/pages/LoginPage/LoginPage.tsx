import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

export default function LoginPage() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');

  const iniciarSesion = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (correo === '' || contrasena === '') {
      alert('Por favor, completa todos los campos');
      return;
    }

    // Por ahora solo simulamos el inicio de sesión
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>SENA SpaceHub</h1>
        <p>Inicia sesión para continuar</p>

        <form onSubmit={iniciarSesion}>
          <div className="form-group">
            <label htmlFor="correo">Correo electrónico</label>

            <input
              type="email"
              id="correo"
              placeholder="Ingresa tu correo"
              value={correo}
              onChange={(event) => setCorreo(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contrasena">Contraseña</label>

            <input
              type="password"
              id="contrasena"
              placeholder="Ingresa tu contraseña"
              value={contrasena}
              onChange={(event) => setContrasena(event.target.value)}
            />
          </div>

          <button type="submit">
            Iniciar sesión
          </button>
        </form>
      </div>
    </div>
  );
}