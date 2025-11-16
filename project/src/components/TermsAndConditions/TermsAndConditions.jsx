import React from "react";

const TermsAndConditions = () => {
  return (
    <section id="termsandcond">
      <header>
        <p>CURRENT AS OF JAN 2025</p>
        <h1>Terms & Conditions</h1>
      </header>

      <div className="content">
        <p>
          Welcome to UrbanLease. Please review the following Terms & Conditions
          carefully before using our website or rental services.
        </p>

        <p>
          By accessing or using this Website, you agree to comply with and be
          bound by these Terms. If you do not agree with any part of these Terms,
          please discontinue the use of the Website immediately.
        </p>

        <ul>
          {/* 1 */}
          <li>
            <h5>Acceptance of Terms</h5>
            <p>
              By using the UrbanLease platform, you acknowledge that you have
              read, understood, and agreed to be bound by these Terms, including
              any future updates. We reserve the right to modify or replace any
              portion of these Terms at any time. Your continued use of the
              Website constitutes acceptance of these updates.
            </p>
          </li>

          {/* 2 */}
          <li>
            <h5>Use of the Website</h5>
            <ol>
              <li>You must be at least 18 years old to use the Website.</li>
              <li>
                You agree to use the Website only for lawful purposes and in
                accordance with all applicable U.S. laws and regulations.
              </li>
              <li>
                You are responsible for maintaining the confidentiality of your
                account and password. UrbanLease is not liable for losses
                resulting from unauthorized access caused by your negligence.
              </li>
            </ol>
          </li>

          {/* 3 */}
          <li>
            <h5>Privacy Policy</h5>
            <p>
              Your use of the Website is also governed by our Privacy Policy,
              which outlines how we collect, use, and protect your personal
              information. The Privacy Policy is incorporated by reference into
              these Terms.
            </p>
          </li>

          {/* 4 */}
          <li>
            <h5>Intellectual Property</h5>
            <ol>
              <li>
                All content on the Website—including text, graphics, logos,
                images, and software—is owned by UrbanLease and protected under
                U.S. copyright, trademark, and intellectual property laws.
              </li>
              <li>
                You may not reproduce, modify, distribute, publicly display, or
                create derivative works from any content on the Website without
                written permission from UrbanLease.
              </li>
            </ol>
          </li>

          {/* 5 */}
          <li>
            <h5>Limitation of Liability</h5>
            <p>
              To the fullest extent permitted under U.S. law, UrbanLease shall
              not be liable for any indirect, incidental, special,
              consequential, or punitive damages, including but not limited to
              loss of data, revenue, profits, or goodwill, resulting from:
              (a) your use or inability to use the Website,
              (b) unauthorized access to our systems,
              (c) interruptions in Website availability, or
              (d) viruses or harmful components transmitted through third parties.
            </p>
          </li>

          {/* 6 */}
          <li>
            <h5>Governing Law</h5>
            <p>
              These Terms shall be governed by and interpreted in accordance
              with the laws of the United States and the State of New York.
              For any questions regarding these Terms, please contact us at{" "}
              <span>support@urbanlease.com</span>.
            </p>
          </li>
        </ul>

        <h3></h3>
      </div>
    </section>
  );
};

export default TermsAndConditions;
