import { useState } from 'react';
import { Formic, Label, Input, Button, ErrorMsg } from './Form.styled';

export const Form = ({ formSubmit }) => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [errors, setErrors] = useState({ name: '', number: '' });

  const validateForm = () => {
    const error = {};

    if (!name.trim()) {
      error.name = 'Name is required';
    } else if (!/^[a-zA-Zа-яА-ЯёЁіІїЇєЄ\s'-]{2,}$/.test(name)) {
      error.name =
        'Name must contain only letters and be at least 2 characters';
    }

    if (!number.trim()) {
      error.number = 'Phone number is required';
    } else if (!/^\+?[0-9\s\-()]{7,}$/.test(number)) {
      error.number = 'Invalid phone number format';
    }

    setErrors({ name: error.name || '', number: error.number || '' });
    return Object.keys(error).length === 0;
  };

  const handlerSubmit = evt => {
    evt.preventDefault();
    if (validateForm()) {
      formSubmit({
        name,
        number,
      });
      formReset();
    }
  };

  const handlerChangeName = evt => {
    setName(evt.target.value);
  };

  const handlerChangeNumber = evt => {
    setNumber(evt.target.value);
  };

  const formReset = () => {
    setName('');
    setNumber('');
    setErrors({ name: '', number: '' });
  };

  return (
    <Formic onSubmit={handlerSubmit}>
      <Label>
        Name
        <Input
          type="text"
          name="name"
          value={name}
          onChange={handlerChangeName}
        />
        {errors.name && <ErrorMsg>{errors.name}</ErrorMsg>}
      </Label>

      <Label>
        Phone
        <Input
          type="tel"
          name="number"
          value={number}
          onChange={handlerChangeNumber}
          placeholder="+38 (096) 111-11-11"
        />
        {errors.number && <ErrorMsg>{errors.number}</ErrorMsg>}
      </Label>

      <Button type="submit">Add contact</Button>
    </Formic>
  );
};
