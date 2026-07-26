import {useFetcher} from 'react-router';

export function Newsletter() {
  const fetcher = useFetcher<{success?: boolean; error?: string}>();
  const isSubmitting = fetcher.state === 'submitting';

  return (
    <section className="px-6 py-16 bg-gray-50 text-center">
      <div className='container m-auto px-2'>
        <h2 className="text-2xl font-semibold mb-3 uppercase tracking-wide">
          Join Our Newsletter
        </h2>
        <p className="text-gray-600 mb-6">
          Subscribe for exclusive offers, new arrivals, and style inspiration.
        </p>

        <fetcher.Form method="post" action="/newsletter" className="flex justify-center mt-4 gap-2 max-w-md mx-auto">
          <input
            type="email"
            name="email"
            required
            placeholder="Your email address"
            className="flex-1 h-12 !m-0 border border-gray-300 px-4 text-sm focus:outline-none focus:border-black rounded-[5px]"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-12 px-6 bg-black text-white text-sm uppercase tracking-wide hover:bg-gray-800 transition-colors rounded-[5px] disabled:opacity-50"
          >
            {isSubmitting ? '...' : 'Subscribe'}
          </button>
        </fetcher.Form>

        {fetcher.data?.success && (
          <p className="text-green-600 text-sm mt-3">Thanks for subscribing!</p>
        )}
        {fetcher.data?.error && (
          <p className="text-red-600 text-sm mt-3">{fetcher.data.error}</p>
        )}
      </div>
      
    </section>
  );
}