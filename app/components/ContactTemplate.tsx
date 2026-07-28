import {Form} from 'react-router';
import {Mail, Phone, MapPin} from 'lucide-react';

export function ContactTemplate({
  actionData,
  isSubmitting,
}: {
  actionData?: {success?: boolean; error?: string};
  isSubmitting: boolean;
}) {
  return (
    <section className="px-6 py-20 bg-gray-50">
      <div className="container m-auto px-2 max-w-5xl">
        <div className="mb-14 text-center">
          <h1 className="text-4xl font-semibold !mb-3">Get In Touch</h1>
          <p className="text-gray-500">
            We'd love to hear from you. Reach out with any questions or feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left: Contact Info */}
          <div className="bg-white p-8 md:p-10 rounded-lg shadow-sm h-full">
            <h2 className="text-lg font-semibold uppercase tracking-wide mb-8 text-left">
              Contact Information
            </h2>
            <div className="flex flex-col gap-7">
              <div className="flex items-center gap-4">
                <div className="bg-gray-100 p-3.5 rounded-full flex-shrink-0">
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Email</p>
                  <a 
                    href="mailto:qualixe.info@gmail.com"
                    className="text-gray-700 hover:text-black transition-colors"
                  >
                    qualixe.info@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-gray-100 p-3.5 rounded-full flex-shrink-0">
                  <Phone size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Phone</p>
                  <a 
                    href="tel:+8801318552266"
                    className="text-gray-700 hover:text-black transition-colors"
                  >
                    +880 1318552266
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-gray-100 p-3.5 rounded-full flex-shrink-0">
                  <MapPin size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Address</p>
                  <p className="text-gray-700">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold uppercase tracking-wide mb-8 text-left">
              Send Us a Message
            </h2>
            <Form method="post" className="flex flex-col gap-4 w-full">
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full border border-gray-300 px-4 py-3 text-sm rounded focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-shadow"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="w-full border border-gray-300 px-4 py-3 text-sm rounded focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-shadow"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                className="w-full border border-gray-300 px-4 py-3 text-sm rounded focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-shadow"
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className="w-full border border-gray-300 px-4 py-3 text-sm rounded focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-shadow"
              />
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Your Message"
                className="w-full border border-gray-300 px-4 py-3 text-sm rounded resize-none focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-shadow"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white py-3.5 text-sm uppercase tracking-wide rounded hover:bg-gray-800 transition-colors disabled:opacity-50 mt-1"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {actionData?.success && (
                <p className="text-green-600 text-sm text-center">
                  Thanks! We'll get back to you soon.
                </p>
              )}
              {actionData?.error && (
                <p className="text-red-600 text-sm text-center">{actionData.error}</p>
              )}
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}