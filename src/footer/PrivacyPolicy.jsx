
import React from "react";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: `Welcome to Degital Attendance. We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect employee information when you use our attendance management platform.`
    },
    {
      title: "2. Information We Collect",
      content: `We may collect the following information when you use Degital Attendance:`,
      list: [
        "Full name",
        "Email address and business email address",
        "Employee identification details",
        "Profile image, if provided through Google Sign-In",
        "Attendance records, including check-in and check-out times",
        "QR code verification information",
        "Device and technical information necessary to operate the application"
      ]
    },
    {
      title: "3. Location Information",
      content: `Degital Attendance may request access to your device location when you mark attendance using QR code verification. Location information may be used to verify that attendance is recorded at the authorized business location.

We only request location access when required for attendance-related functionality. You can manage location permissions through your device settings.`
    },
    {
      title: "4. How We Use Your Information",
      content: `We use collected information for the following purposes:`,
      list: [
        "Create and manage employee accounts.",
        "Authenticate employees securely.",
        "Record employee attendance and working hours.",
        "Verify employee check-in and check-out locations.",
        "Manage employee leave requests.",
        "Display attendance history and reports.",
        "Send important service-related notifications.",
        "Maintain platform security and prevent unauthorized access."
      ]
    },
    {
      title: "5. Information Sharing",
      content: `Your employee information and attendance records may be accessible to authorized administrators of the business associated with your account.

We do not sell employee personal information to third parties. We may share limited information with service providers who help us operate the platform, or when disclosure is required by applicable law.`
    },
    {
      title: "6. Google Sign-In",
      content: `If you use Google Sign-In, we may receive basic profile information such as your name, email address, and profile picture, depending on the permissions you grant.

Google authentication is used to help verify your identity and provide secure access to your employee account.`
    },
    {
      title: "7. Data Security",
      content: `We use reasonable technical and organizational security measures to protect employee information from unauthorized access, alteration, disclosure, or destruction.

However, no internet-based service can guarantee complete security.`
    },
    {
      title: "8. Data Retention",
      content: `We retain employee information and attendance records for as long as necessary to provide our services, support business operations, and comply with applicable legal obligations.

Retention and deletion may depend on the associated business account and applicable requirements.`
    },
    {
      title: "9. Employee Rights",
      content: `You may request access to, correction of, or deletion of your personal information, subject to applicable legal requirements and legitimate business record-retention obligations.

For changes to employee information, you may also contact your business administrator.`
    },
    {
      title: "10. Children's Privacy",
      content: `Degital Attendance is a business attendance management platform and is not intended for children.`
    },
    {
      title: "11. Changes to This Privacy Policy",
      content: `We may update this Privacy Policy from time to time. Any updates will be published on our platform with the revised effective date.`
    },
    {
      title: "12. Contact Us",
      content: `If you have questions, concerns, or requests regarding this Privacy Policy, please contact the Degital Attendance support team.`,
      list: [
        "Platform: Degital Attendance",
        "Email: degitalattendance01@gmail.com"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm md:p-10">

        <div className="mb-8 border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Privacy Policy
          </h1>

          <p className="mt-2 text-sm font-medium text-indigo-600">
            Degital Attendance
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Effective Date: December 20, 2026
          </p>
        </div>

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

export default PrivacyPolicy;
