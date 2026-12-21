
import React from "react";

const ReturnRefundPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-sm md:p-10">

        {/* Header */}
        <div className="mb-8 border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Return & Refund Policy
          </h1>

          <p className="mt-2 text-sm font-medium text-indigo-600">
            Degital Attendance
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Effective Date: December 20, 2026
          </p>
        </div>

        <div className="space-y-8">

          {/* 1 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              1. Introduction
            </h2>

            <p className="text-sm leading-7 text-gray-600">
              Welcome to Degital Attendance. This Return & Refund Policy
              explains our payment and refund practices for employees
              using the Degital Attendance employee application.
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              2. No Employee Payments
            </h2>

            <p className="text-sm leading-7 text-gray-600">
              The Degital Attendance employee application is provided
              to employees without requiring any direct payment.
              Employees are not required to purchase subscriptions,
              pay registration fees, or make payments to use
              employee attendance features.
            </p>
          </section>

          {/* 3 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              3. No Refunds Applicable
            </h2>

            <p className="text-sm leading-7 text-gray-600">
              Since employees do not make payments to use the
              Degital Attendance employee application, there are
              no employee payments eligible for refunds.
              Therefore, a refund process does not apply to
              employee accounts.
            </p>
          </section>

          {/* 4 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              4. Business Subscription Payments
            </h2>

            <p className="text-sm leading-7 text-gray-600">
              Any subscription or service payments made by a business
              administrator are separate from the employee application.
              Such payments are governed by the applicable business
              subscription terms and refund policy.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              5. Employee Support
            </h2>

            <p className="text-sm leading-7 text-gray-600">
              If you experience issues with your employee account,
              attendance records, login, or application functionality,
              please contact your business administrator or
              Degital Attendance support team.
            </p>
          </section>

          {/* 6 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              6. Policy Updates
            </h2>

            <p className="text-sm leading-7 text-gray-600">
              Degital Attendance reserves the right to update
              this policy when necessary. Updated versions will
              be published on our platform.
            </p>
          </section>

          {/* 7 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-gray-900">
              7. Contact Us
            </h2>

            <p className="text-sm leading-7 text-gray-600">
              For questions regarding this Return & Refund Policy,
              please contact our support team.
            </p>

            <div className="mt-3 space-y-2 text-sm text-gray-700">
              <p>
                <strong>Platform:</strong> Degital Attendance
              </p>
              <p>
                <strong>Email:</strong> degitalattendance01@gmail.com
              </p>
            </div>
          </section>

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

export default ReturnRefundPolicy;
