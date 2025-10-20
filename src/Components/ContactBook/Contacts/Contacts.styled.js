import styled from '@emotion/styled';

export const List = styled.ul`
  padding: 16px;
  margin-bottom: 16px;
  border: 1px solid #00000099;
`;

export const Item = styled.li`
  display: flex;
  text-align: center;
  justify-content: space-between;
  margin-bottom: 8px;
  &:last-child {
    margin-bottom: 0;
  }
`;

export const Button = styled.button`
  width: 60px;
  margin-left: 8px;
  background-color: white;
  border: 1px solid #b6b6b699;
  cursor: pointer;
  box-shadow: rgb(0 0 0 / 55%) 2px 2px 1px 0px;
  &:active {
    transform: scale(1.05);
  }
`;
