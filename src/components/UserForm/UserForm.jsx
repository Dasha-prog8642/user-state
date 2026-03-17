import { useState } from 'react';
import './UserForm.css';

function UserForm() {

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    groupCode: '',
    email: ''
  });


  const handleChange = (event) => {
    const { name, value } = event.target;
    

    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <div className="form-container">
      <h2>Реєстрація студента</h2>
      
      {/* Форма для вводу даних */}
      <form className="user-form">
        <label>
          Ім'я:
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="Введіть ім'я"
          />
        </label>
        
        <label>
          Прізвище:
          <input 
            type="text" 
            name="surname" 
            value={formData.surname} 
            onChange={handleChange} 
            placeholder="Введіть прізвище"
          />
        </label>
        
        <label>
          Код групи:
          <input 
            type="text" 
            name="groupCode" 
            value={formData.groupCode} 
            onChange={handleChange} 
            placeholder="Наприклад: КН-21"
          />
        </label>
        
        <label>
          Електронна пошта:
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="example@email.com"
          />
        </label>
      </form>

      <div className="output-section">
        <h3>Введені дані:</h3>
        <ul>
          <li><strong>Ім'я:</strong> {formData.name || '-'}</li>
          <li><strong>Прізвище:</strong> {formData.surname || '-'}</li>
          <li><strong>Код групи:</strong> {formData.groupCode || '-'}</li>
          <li><strong>Email:</strong> {formData.email || '-'}</li>
        </ul>
      </div>
    </div>
  );
}

export default UserForm;