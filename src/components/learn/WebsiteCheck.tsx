/* The £99 website check: sends the address to the Contact form, which picks
   "Website Security Check" and fills in the address from the link. */

import Form from 'next/form';
import { WEBSITE_CHECK, WEBSITE_PATTERN } from '@/lib/enquiry';

export default function WebsiteCheck() {
  return (
    <Form className="check-form" action="/contact/">
      <input type="hidden" name="service" value={WEBSITE_CHECK} />
      <div className="field">
        <label htmlFor="wc-website">Your website address</label>
        <input
          id="wc-website"
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="www.yourcompany.co.uk"
          required
          pattern={WEBSITE_PATTERN}
          title="Please enter a website address, like www.yourcompany.co.uk"
        />
      </div>
      <button className="btn btn--marker" type="submit">
        Run the report
      </button>
    </Form>
  );
}
