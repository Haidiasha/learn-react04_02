import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';
import { Form } from '../ContactBook/Form';
import { Contacts } from '../ContactBook/Contacts';
import { Filter } from '../ContactBook/Filter';
import { Container, ContactBookContainer, H1, H2, H3 } from './App.styled';

export const App = () => {
  const [contacts, setContacts] = useState(() => {
    const localState = localStorage.getItem('contacts');
    if (localState) {
      return JSON.parse(localState);
    }
  });
  const [filter, setFilter] = useState('');

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  const formSubmit = newContact => {
    newContact.id = nanoid();
    if (checkContactAvailability(newContact)) {
      alert(`${newContact.name} is already in contacts`);
      return;
    }
    setContacts(prev => [...prev, newContact]);
  };

  const handleFilterChange = event => {
    setFilter(event.target.value);
  };

  const getFilteredContacts = () => {
    return contacts.filter(contact =>
      contact.name.toLowerCase().includes(filter.toLowerCase())
    );
  };

  const checkContactAvailability = newContact => {
    return contacts.find(
      ({ name }) => name.toLowerCase() === newContact.name.toLowerCase()
    );
  };

  const deleteContact = id => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
  };

  return (
    <Container>
      <ContactBookContainer>
        <H1>PhoneBook</H1>
        <Form formSubmit={formSubmit}></Form>
        <H2>Contacts</H2>
        <Filter value={filter} onChange={handleFilterChange}></Filter>
        {getFilteredContacts().length > 0 ? (
          <Contacts contacts={getFilteredContacts()} onDelete={deleteContact} />
        ) : (
          <H3>No contacts</H3>
        )}
      </ContactBookContainer>
    </Container>
  );
};
