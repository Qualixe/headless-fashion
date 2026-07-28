

import type {Route} from './+types/pages.contact';
import {useActionData, useNavigation} from 'react-router';
import {ContactTemplate} from '~/components/ContactTemplate';

export const meta: Route.MetaFunction = () => {
  return [{title: 'Contact Us'}];
};

export async function action({request, context}: Route.ActionArgs) {
  const formData = await request.formData();

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return {error: 'Please fill in all required fields.'};
  }

  const resendApiKey = context.env.RESEND_API_KEY as string;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Fashion Store <contact@qualixe.com>',
        to: 'qualixe.info@gmail.com',
        reply_to: email,
        subject: `New Contact Form: ${subject || 'No Subject'}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subject || 'Not provided'}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('Resend API error:', result);
      return {error: 'Something went wrong. Please try again.'};
    }

    return {success: true};
  } catch (error) {
    console.error('Contact form error:', error);
    return {error: 'Something went wrong. Please try again.'};
  }
}

export default function ContactPage() {
  const actionData = useActionData<{success?: boolean; error?: string}>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  return <ContactTemplate actionData={actionData} isSubmitting={isSubmitting} />;
}

