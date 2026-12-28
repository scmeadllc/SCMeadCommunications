import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "SCMC Operations Portal",
  description:
    "Official internal business operations and employee portal for S. C. Mead Communications LLC.",
};

export default function OperationsPortalPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-44">
        <div className="mx-auto max-w-4xl rounded-xl border bg-white p-6 shadow-sm md:p-10">

          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            S. C. Mead Communications LLC
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            SCMC Operations Portal
          </h1>

          <p className="mt-4 leading-relaxed text-slate-600">
            The SCMC Operations Portal is a private business
            management application for authorized personnel of
            S. C. Mead Communications LLC, a Northern Nevada
            low-voltage contractor.
          </p>

          <section className="mt-8">
            <h2 className="text-xl font-semibold">
              Application Features
            </h2>

            <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
              <li>Job scheduling and technician assignments</li>
              <li>Employee timekeeping and payroll records</li>
              <li>Estimates, invoices and payment tracking</li>
              <li>Materials and inventory management</li>
              <li>Job documentation and business reporting</li>
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold">
              Google Calendar Integration
            </h2>

            <p className="mt-3 text-slate-700">
              With the calendar owner's authorization, the
              application uses the Google Calendar API to read
              scheduled business appointments and import qualifying
              events into its internal job scheduling system.
            </p>

            <p className="mt-3 text-slate-700">
              Google Calendar access is read-only. The integration
              does not modify or delete calendar events. Google
              user data is used for business scheduling and
              coordination, not advertising or unrelated purposes.
            </p>

            <p className="mt-3 text-slate-700">
              The application does not use Google APIs to generate
              or manipulate images, videos or AI-generated
              intimate imagery. Its Google integration is limited
              to calendar-based business scheduling.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold">
              Authorized Access
            </h2>

            <p className="mt-3 text-slate-700">
              Portal access requires an authorized account.
              Employee and administrative permissions are
              restricted according to assigned responsibilities.
            </p>

            <a
              href="https://portal.scmeadcommunications.com"
              className="mt-5 inline-block rounded-md bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
            >
              Employee Portal Login
            </a>
          </section>

          <div className="mt-10 border-t pt-6 text-sm text-slate-600">
            <p>
              For support, contact{" "}
              <a
                href="mailto:scmeadllc@gmail.com"
                className="text-blue-600 underline"
              >
                scmeadllc@gmail.com
              </a>
            </p>

            <div className="mt-4 flex gap-6">
              <a href="/privacy" className="text-blue-600 underline">
                Privacy Policy
              </a>

              <a href="/terms" className="text-blue-600 underline">
                Terms of Service
              </a>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
