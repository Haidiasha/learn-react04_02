import styled from '@emotion/styled';

export const Formic = styled.form`
  display: flex;
  flex-direction: column;
  border: 1px solid #000000ff;
  width: 400px;
`;

export const Label = styled.label`
  display: flex;
  flex-direction: column;
  margin: 8px 0px 16px 8px;
`;

export const Input = styled.input`
  margin-left: 0px;
  width: 200px;
`;

export const Button = styled.button`
  width: 100px;
  margin: 0px 0px 16px 8px;
  background-color: white;
  border: 1px solid #b6b6b699;
  cursor: pointer;
  box-shadow: rgb(0 0 0 / 55%) 2px 2px 1px 0px;
  &:active {
    transform: scale(1.05);
  }
`;

export const ErrorMsg = styled.div`
  color: red;
  font-size: 0.9em;
  margin-top: 4px;
`;
