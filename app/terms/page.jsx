import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Terms of Service | S. C. Mead Communications",
  description:
    "Terms governing use of the S. C. Mead Communications website and SCMC Operations Portal.",
};

export default function TermsPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-44">
        <article className="mx-auto max-w-4xl rounded-xl border bg-white p-6 shadow-sm md:p-10">

          <h1 className="text-3xl font-bold text-slate-900">
            Terms of Service
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Effective December 28, 2026
          </p>

          <div className="mt-8 space-y-8 leading-relaxed text-slate-700">

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                1. Overview
              </h2>
              <p className="mt-3">
                This website and the SCMC Operations Portal
                are operated by S. C. Mead Communications LLC.
                These terms govern the use of our website
                and associated online business applications.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                2. Website Use
              </h2>
              <p className="mt-3">
                Our public website provides information about
                our services, qualifications and business
                operations. Visitors may submit legitimate
                service inquiries and requests for estimates.
              </p>
              <p className="mt-3">
                Submitting an inquiry does not create a service
                agreement or authorize work to begin.
                Project pricing, payment terms and warranties
                are governed by the applicable service agreement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                3. Operations Portal Access
              </h2>
              <p className="mt-3">
                The SCMC Operations Portal is a private business
                application intended for authorized employees,
                contractors and administrative personnel.
              </p>
              <p className="mt-3">
                Access is granted according to assigned
                responsibilities and permissions. Users must
                protect their login credentials and must not
                access accounts or information without authorization.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                4. Acceptable Use
              </h2>
              <p className="mt-3">
                Users of our website and portal must not:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Attempt to bypass security or access controls.</li>
                <li>Knowingly submit false or unauthorized information.</li>
                <li>Manipulate job records, timecards or payroll information without authorization.</li>
                <li>Distribute confidential customer or company information without permission.</li>
                <li>Interfere with the operation or security of our systems.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                5. Business Records and Timekeeping
              </h2>
              <p className="mt-3">
                Authorized personnel are expected to maintain
                accurate job documentation, timecards and other
                records associated with their assigned duties.
              </p>
              <p className="mt-3">
                Suspected errors should be reported to company
                administration for review and correction.
                Portal access and these terms do not alter
                applicable compensation agreements or statutory
                employment rights.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                6. Third-Party Integrations
              </h2>
              <p className="mt-3">
                Our applications may utilize third-party services,
                including Google Calendar, hosting providers
                and database services.
              </p>
              <p className="mt-3">
                Google Calendar integration provides authorized,
                read-only access for importing qualifying
                business appointments into the portal.
                Third-party services remain subject to their
                respective terms and policies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                7. Privacy
              </h2>
              <p className="mt-3">
                Information collected and processed through
                our website and portal is described in our{" "}
                <a
                  href="/privacy"
                  className="text-blue-600 underline"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                8. Availability and Access
              </h2>
              <p className="mt-3">
                Website and portal functionality may be updated,
                temporarily unavailable or modified for maintenance,
                security and operational purposes.
              </p>
              <p className="mt-3">
                S. C. Mead Communications LLC may restrict or
                revoke portal access when authorization ends
                or when necessary to protect business information.
                This does not eliminate applicable legal rights
                to employment or business records.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                9. Changes to These Terms
              </h2>
              <p className="mt-3">
                These terms may be updated as our services
                and applications evolve. The current version
                will be made available on this page.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                10. Contact Information
              </h2>
              <p className="mt-3">
                S. C. Mead Communications LLC
              </p>
              <p>Reno, Nevada</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:scmeadllc@gmail.com"
                  className="text-blue-600 underline"
                >
                  scmeadllc@gmail.com
                </a>
              </p>
              <p>Phone: (775) 303-3269</p>
            </section>

          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
