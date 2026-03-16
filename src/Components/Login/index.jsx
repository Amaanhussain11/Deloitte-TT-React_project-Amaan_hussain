import React from "react";
import { Link, Navigate } from "react-router-dom";
import * as yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const initialValues = {
    email: "",
    password: "",
  };
  const [requestResponse, setRequestResponse] = useState({
    message: "",
    className: "",
  });
  const validationSchema = yup.object({
    email: yup
      .string()
      .email("Invalid email format")
      .required("Email is required"),
    password: yup
      .string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const onSubmit = (values) => {
    axios
      .post("https://api.escuelajs.co/api/v1/auth/login", values)
      .then(
        (response) => {
          setRequestResponse({
            message: "Login successful!",
            className: "alert alert-success",
          });
          localStorage.setItem("token", response.data.access_token);
          navigate("/");
        },
        (error) => {
          setRequestResponse({
            message: "Login failed. Please check your credentials.",
            className: "alert alert-danger",
          });
        }
      )
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <div className="container-fluid login-page">
      <div className="row justify-content-center align-items-center vh-100">
        <div className="col-md-4">
          <div className="card shadow login-card">
            <div className="card-body p-4">
              <h3 className="text-center mb-4">Login</h3>
              <div className={requestResponse.className}>
                {requestResponse.message}
              </div>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
                validateOnMount
              >
                {(formik) => (
                  <Form>
                    <div className="form-group">
                      <label>Email</label>

                      <Field
                        type="email"
                        name="email"
                        className={
                          formik.touched.email && formik.errors.email
                            ? "form-control is-invalid"
                            : "form-control"
                        }
                        placeholder="Enter your email"
                      />

                      <ErrorMessage name="email">
                        {(msg) => <div className="text-danger">{msg}</div>}
                      </ErrorMessage>
                    </div>

                    <div className="form-group">
                      <label>Password</label>

                      <Field
                        type="password"
                        name="password"
                        className={
                          formik.touched.password && formik.errors.password
                            ? "form-control is-invalid"
                            : "form-control"
                        }
                        placeholder="Enter your password"
                      />

                      <ErrorMessage name="password">
                        {(msg) => <div className="text-danger">{msg}</div>}
                      </ErrorMessage>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-block mt-3 "
                      disabled={!(formik.isValid && formik.dirty)}
                    >
                      Login
                    </button>

                    <Link to="/register">Don't have an account</Link>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
