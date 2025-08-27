import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const Form = () => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .min(2, "Мінімум 2 символи")
        .required("Ім’я обов’язкове"),
      email: Yup.string()
        .email("Некоректний email")
        .required("Email обов’язковий"),
      password: Yup.string()
        .min(6, "Мінімум 6 символів")
        .required("Пароль обов’язковий"),
    }),
    onSubmit: (values) => {
      alert("✅ Дані форми:\n" + JSON.stringify(values, null, 2));
    },
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="flex flex-col gap-4 w-80 mx-auto mt-10"
    >
      {/* Ім'я */}
      <div>
        <label htmlFor="name" className="block font-medium">
          Ім’я
        </label>
        <input
          id="name"
          name="name"
          type="text"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
          className="border p-2 w-full rounded"
        />
        {formik.touched.name && formik.errors.name ? (
          <div className="text-red-500 text-sm">{formik.errors.name}</div>
        ) : null}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          className="border p-2 w-full rounded"
        />
        {formik.touched.email && formik.errors.email ? (
          <div className="text-red-500 text-sm">{formik.errors.email}</div>
        ) : null}
      </div>

      {/* Пароль */}
      <div>
        <label htmlFor="password" className="block font-medium">
          Пароль
        </label>
        <input
          id="password"
          name="password"
          type="password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
          className="border p-2 w-full rounded"
        />
        {formik.touched.password && formik.errors.password ? (
          <div className="text-red-500 text-sm">{formik.errors.password}</div>
        ) : null}
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
      >
        Відправити
      </button>
    </form>
  );
};

export default Form;
