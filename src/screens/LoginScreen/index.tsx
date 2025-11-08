import { signIn } from '@/src/redux/userSlice';
import React from 'react';
import { useDispatch } from 'react-redux';
import LoginDesign from './design';

const LoginScreen: React.FC = () => {
  const dispatch = useDispatch();
  const handleSubmit = (values: { email: string; password: string }) => {
    dispatch(signIn(values?.email));
  };

  return <LoginDesign
    onSubmit={handleSubmit}
  />;
};

export default LoginScreen;
