
import React from "react";

const ContactInformationPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm md:p-10">

        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Contact Information Policy
        </h1>

        <p className="mb-8 text-sm text-gray-500">
          Degital Attendance
        </p>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            1. Introduction
          </h2>
          <p className="text-gray-600 leading-7">
            Degital Attendance respects employee privacy and is committed
            to protecting personal contact information collected through
            our attendance management platform.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            2. Information We Collect
          </h2>
          <p className="text-gray-600 leading-7">
            We may collect the following employee information:
          </p>
          <ul className="ml-6 mt-2 list-disc space-y-2 text-gray-600">
            <li>Employee full name</li>
            <li>Personal email address</li>
            <li>Business email address</li>
            <li>Phone number, if provided</li>
            <li>Employee identification details</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            3. How We Use Contact Information
          </h2>
          <ul className="ml-6 list-disc space-y-2 text-gray-600">
            <li>Employee account creation and authentication.</li>
            <li>Attendance management and verification.</li>
            <li>Important account and service notifications.</li>
            <li>Communication related to employee accounts.</li>
            <li>Business administration and support.</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            4. Information Sharing
          </h2>
          <p className="text-gray-600 leading-7">
            Employee information may be accessible to authorized
            administrators of the business associated with the employee.
            We do not sell employee contact information to third parties.
            Information may be shared with service providers when necessary
            to operate and maintain the platform or when legally required.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            5. Data Security
          </h2>
          <p className="text-gray-600 leading-7">
            We use reasonable technical and organizational measures
            to protect employee contact information against unauthorized
            access, misuse, alteration, or disclosure.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            6. Employee Rights
          </h2>
          <p className="text-gray-600 leading-7">
            Employees may contact their business administrator to
            request corrections or updates to their contact information.
            They may also contact Degital Attendance for privacy-related
            questions or requests.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            7. Data Retention
          </h2>
          <p className="text-gray-600 leading-7">
            Employee contact information is retained only for as long
            as necessary to provide the service, meet business
            requirements, and comply with applicable legal obligations.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            8. Policy Updates
          </h2>
          <p className="text-gray-600 leading-7">
            Degital Attendance may update this policy when necessary.
            Updated versions will be published on our platform.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            9. Contact Us
          </h2>
          <p className="text-gray-600 leading-7">
            For questions or concerns regarding this policy,
            please contact the Degital Attendance support team.
          </p>
          <p className="mt-3 text-gray-700">
            <strong>Platform:</strong> Degital Attendance
          </p>
          <p className="text-gray-700">
            <strong>Email:</strong> degitalattendance01@gmail.com
          </p>
        </section>

        <p className="mt-10 border-t pt-5 text-sm text-gray-400">
          © {new Date().getFullYear()} Degital Attendance. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default ContactInformationPolicy;
