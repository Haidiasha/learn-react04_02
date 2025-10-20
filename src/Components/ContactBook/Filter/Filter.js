import { Label, Input } from './Filter.styled';
export const Filter = ({ value, onChange }) => {
  return (
    <Label>
      Find contact by name
      <Input
        type="text"
        name="filter"
        value={value}
        onChange={onChange}
      ></Input>
    </Label>
  );
};
