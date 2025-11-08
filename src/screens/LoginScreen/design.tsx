import { Formik } from 'formik';
import React from 'react';
import { Button, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableWithoutFeedback, View } from 'react-native';

import { logo } from '@/assets';
import InputText from '@/src/component/input/InputText';
import { loginSchema } from '@/src/validation/loginScheme';
import { styles } from './styles';

export default function LoginScreen({
  onSubmit
}: any) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <Image
              source={logo}
              style={styles.logo}
            />

            <Text style={styles.title}>Welcome to Delivery-Pick Up</Text>
            <Formik
              initialValues={{ email: '', password: '' }}
              validationSchema={loginSchema}
              onSubmit={onSubmit}
            >

              {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isValid }) => (
                <>
                  <InputText
                    placeholder="Enter your email"
                    value={values.email}
                    onChangeText={handleChange('email')}
                    onBlur={handleBlur('email')}
                    keyboardType="email-address"
                  />
                  {touched.email && errors.email && (
                    <Text style={styles.error}>{errors.email}</Text>
                  )}

                  <InputText
                    placeholder="Enter your password"
                    value={values.password}
                    onChangeText={handleChange('password')}
                    onBlur={handleBlur('password')}
                    secureTextEntry
                  />
                  {touched.password && errors.password && (
                    <Text style={styles.error}>{errors.password}</Text>
                  )}

                  <View style={styles.buttonContainer}>
                    <Button
                      title="Continue"
                      onPress={() => handleSubmit()}
                      disabled={!isValid}
                    />
                  </View>
                </>
              )}
            </Formik>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

