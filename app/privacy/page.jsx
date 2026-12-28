import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Privacy Policy | S. C. Mead Communications",
  description:
    "Privacy practices for S. C. Mead Communications LLC and the SCMC Operations Portal.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-44">
        <article className="mx-auto max-w-4xl rounded-xl border bg-white p-6 shadow-sm md:p-10">

          <h1 className="text-3xl font-bold text-slate-900">
            Privacy Policy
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
                S. C. Mead Communications LLC operates this website
                and the SCMC Operations Portal. This policy explains
                how we collect, use, store and protect information
                associated with our business services and internal
                operations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                2. Information We Collect
              </h2>
              <p className="mt-3">
                Information may include customer names, contact
                details, service addresses, project information,
                employee account information, timecards, payroll
                records and other information necessary to conduct
                business operations.
              </p>
              <p className="mt-3">
                Information submitted through our website contact
                form is processed through Formspree to facilitate
                communication and respond to service inquiries.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                3. Google Calendar Integration
              </h2>
              <p className="mt-3">
                The SCMC Operations Portal uses authorized,
                read-only access to a designated Google Calendar
                to import qualifying work appointments into
                our internal job scheduling system.
              </p>
              <p className="mt-3">
                The integration accesses event identifiers, titles,
                descriptions, locations, dates, times and relevant
                event metadata. Qualifying business appointments
                may be stored as scheduled job records.
              </p>
              <p className="mt-3">
                Events marked private or confidential are excluded
                from import. The integration does not create,
                modify or delete Google Calendar events.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                4. Use and Sharing of Google Data
              </h2>
              <p className="mt-3">
                Google Calendar information is used to support
                business scheduling, job coordination and related
                portal functionality.
              </p>
              <p className="mt-3">
                Relevant job information may be made available to
                authorized personnel responsible for assigned work.
                Vercel and Supabase provide infrastructure necessary
                to operate the portal and store business records.
              </p>
              <p className="mt-3">
                We do not sell Google user data or use it for
                advertising, credit decisions or unrelated purposes.
                Information is not disclosed to unrelated third
                parties except as required by applicable law.
              </p>
              <p className="mt-3">
                Our use and transfer of information received from
                Google APIs adheres to the{" "}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  className="text-blue-600 underline"
                >
                  Google API Services User Data Policy
                </a>
                , including its Limited Use requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                5. Data Protection
              </h2>
              <p className="mt-3">
                Portal access requires authentication and is
                restricted according to authorized user roles.
                Google Calendar authorization credentials are
                stored server-side and are not exposed to visitors
                through the public website.
              </p>
              <p className="mt-3">
                HTTPS connections and database access controls
                are used to help protect business information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                6. Data Retention and Deletion
              </h2>
              <p className="mt-3">
                Imported appointment information may be retained
                as part of our business records. Import identifiers
                may also be retained to prevent duplicate job
                creation.
              </p>
              <p className="mt-3">
                Requests to access, correct or delete personal
                information or stored Google user data may be
                submitted using the contact information below.
                Requests will be reviewed subject to applicable
                legal and business recordkeeping requirements.
              </p>
              <p className="mt-3">
                Google Calendar authorization may be revoked
                through the connected Google Account. Revoking
                access prevents future imports but does not
                automatically delete previously imported records.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                7. Policy Updates
              </h2>
              <p className="mt-3">
                This policy may be updated as our services,
                technology and business practices change.
                The current version will be available on this page.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">
                8. Contact Information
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
