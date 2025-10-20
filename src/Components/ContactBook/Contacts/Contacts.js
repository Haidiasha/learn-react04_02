import { List, Item, Button } from './Contacts.styled';

export const Contacts = ({ contacts, onDelete }) => {
  return (
    <List>
      {contacts.map(({ id, name, number }) => (
        <Item key={id}>
          <span>
            {name}: {number}
          </span>
          <Button onClick={() => onDelete(id)}>Delete</Button>
        </Item>
      ))}
    </List>
  );
};
