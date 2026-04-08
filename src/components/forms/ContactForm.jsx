import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Grid,
} from '@mui/material';
import styled from 'styled-components';

const ErrorText = styled.div`
  color: #d32f2f;
  font-size: 0.75rem;
  margin-top: 4px;
  margin-left: 14px;
`;

// Validation schema using Yup
const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  subject: Yup.string()
    .min(5, 'Subject must be at least 5 characters')
    .required('Subject is required'),
  message: Yup.string()
    .min(10, 'Message must be at least 10 characters')
    .required('Message is required'),
});

// Demonstrating Formik
const ContactForm = () => {
  const initialValues = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Contact form submitted:', values);
    setTimeout(() => {
      alert('Message sent successfully!');
      resetForm();
      setSubmitting(false);
    }, 1000);
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 600, margin: '0 auto' }}>
      <Typography variant="h5" gutterBottom>
        Contact Us (Formik)
      </Typography>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Field name="name">
                  {({ field }) => (
                    <TextField
                      {...field}
                      label="Name"
                      fullWidth
                      error={touched.name && Boolean(errors.name)}
                    />
                  )}
                </Field>
                <ErrorMessage name="name" component={ErrorText} />
              </Grid>

              <Grid item xs={12}>
                <Field name="email">
                  {({ field }) => (
                    <TextField
                      {...field}
                      label="Email"
                      type="email"
                      fullWidth
                      error={touched.email && Boolean(errors.email)}
                    />
                  )}
                </Field>
                <ErrorMessage name="email" component={ErrorText} />
              </Grid>

              <Grid item xs={12}>
                <Field name="subject">
                  {({ field }) => (
                    <TextField
                      {...field}
                      label="Subject"
                      fullWidth
                      error={touched.subject && Boolean(errors.subject)}
                    />
                  )}
                </Field>
                <ErrorMessage name="subject" component={ErrorText} />
              </Grid>

              <Grid item xs={12}>
                <Field name="message">
                  {({ field }) => (
                    <TextField
                      {...field}
                      label="Message"
                      multiline
                      rows={4}
                      fullWidth
                      error={touched.message && Boolean(errors.message)}
                    />
                  )}
                </Field>
                <ErrorMessage name="message" component={ErrorText} />
              </Grid>

              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>
    </Paper>
  );
};

export default ContactForm;
