
import React from "react";

const TermsConditions = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: `Welcome to Degital Attendance. These Terms & Conditions govern your access to and use of the Degital Attendance employee application. By accessing or using the application, you agree to follow these terms.`
    },
    {
      title: "2. Employee Account",
      content: `Employees must use valid and accurate information when accessing Degital Attendance. You are responsible for maintaining the confidentiality of your login credentials and for all activities performed through your account.`
    },
    {
      title: "3. Purpose of the Application",
      content: `Degital Attendance provides digital attendance management services for businesses and their employees. The application may include:`,
      list: [
        "Employee login and authentication.",
        "QR code-based attendance.",
        "Employee check-in and check-out.",
        "Attendance history and records.",
        "Employee leave requests.",
        "Location-based attendance verification.",
        "Employee profile management."
      ]
    },
    {
      title: "4. Attendance Rules",
      content: `Employees must use the application honestly when recording attendance. Employees must not:`,
      list: [
        "Record attendance on behalf of another employee.",
        "Share their login credentials with other people.",
        "Manipulate or falsify attendance records.",
        "Use unauthorized QR codes.",
        "Attempt to bypass attendance verification."
      ]
    },
    {
      title: "5. Location Permission",
      content: `Degital Attendance may request access to your device location for attendance verification. Location information may be used to verify that check-in or check-out occurs at the authorized business location. Employees are responsible for enabling location permissions when required for attendance functionality.`
    },
    {
      title: "6. QR Code Usage",
      content: `Employees may be required to scan an authorized business QR code to record attendance. QR codes must only be used for their intended attendance purpose. Unauthorized scanning, sharing, copying, or manipulation of QR codes is prohibited.`
    },
    {
      title: "7. Employee Responsibilities",
      content: `As an employee using Degital Attendance, you agree to:`,
      list: [
        "Provide correct account information.",
        "Use the application only for authorized purposes.",
        "Record your own attendance accurately.",
        "Keep your login credentials secure.",
        "Follow your organization's attendance policies.",
        "Report technical problems to your business administrator."
      ]
    },
    {
      title: "8. No Employee Payments",
      content: `The Degital Attendance employee application does not require employees to make payments for normal employee attendance features. Employees are not required to purchase subscriptions or pay registration fees through the employee application.`
    },
    {
      title: "9. Attendance Records and Administration",
      content: `Attendance records and employee information may be accessible to authorized administrators of the business associated with your account. Your organization may establish attendance schedules, leave rules, and other workplace policies.`
    },
    {
      title: "10. Service Availability",
      content: `We aim to provide reliable services. However, temporary interruptions may occur due to maintenance, network problems, technical failures, or circumstances beyond our control.`
    },
    {
      title: "11. Account Suspension or Termination",
      content: `Access to an employee account may be suspended or terminated by the associated business administrator or Degital Attendance where appropriate, including in cases of unauthorized use, violation of these terms, or termination of the employee's business relationship.`
    },
    {
      title: "12. Limitation of Liability",
      content: `Degital Attendance is a technology platform for attendance management. We are not responsible for employment decisions, salary calculations, disciplinary actions, or workplace disputes made by an employer. Businesses remain responsible for their employment policies and decisions.`
    },
    {
      title: "13. Privacy Policy",
      content: `Your use of Degital Attendance is also governed by our Privacy Policy, which explains how employee personal information and attendance data are collected, used, and protected.`
    },
    {
      title: "14. Changes to These Terms",
      content: `Degital Attendance may update these Terms & Conditions from time to time. Updated terms will be published within the application or on our website.`
    },
    {
      title: "15. Contact Us",
      content: `If you have questions regarding these Terms & Conditions, please contact the Degital Attendance support team.`,
      list: [
        "Platform: Degital Attendance",
        "Email: degitalattendance01@gmail.com"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm md:p-10">

        {/* Header */}
        <div className="mb-8 border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Terms & Conditions
          </h1>

          <p className="mt-2 text-sm font-medium text-indigo-600">
            Degital Attendance
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Effective Date: December 20, 2026
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <section key={index}>
              <h2 className="mb-3 text-lg font-semibold text-gray-900">
                {section.title}
              </h2>

              <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
                {section.content}
              </p>

              {section.list && (
                <ul className="mt-3 ml-6 list-disc space-y-2">
                  {section.list.map((item, i) => (
                    <li
                      key={i}
                      className="text-sm leading-6 text-gray-600"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-10 border-t border-gray-200 pt-6">
          <p className="text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Degital Attendance.
            All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
};

export default TermsConditions;
