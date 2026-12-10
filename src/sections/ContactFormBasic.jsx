import { useState } from 'react';
import useNavigateCountdown from '../hooks/useNavigateCountdown.js';

export default function ContactFormBasic({ endpoint }) {
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');
    const { secondsLeft, startCountdown } = useNavigateCountdown();

    const onSubmit = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        setSending(true);
        setError('');

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                body: new FormData(form),
            });
            if (!response.ok) throw new Error('Request failed');
            const result = await response.json();
            if (import.meta.env.DEV) console.log('FormData response', result.form);
            form.reset();
            startCountdown(5, '/', { replace: true, state: { message: 'Message sent.' } });
        } catch {
            setError('Failed to send message.');
        } finally {
            setSending(false);
        }
    };

    return (
        <form className="contact-form" onSubmit={onSubmit}>
            <div className="contact-form__item">
                <label htmlFor="basic-name">Name</label>
                <input className="contact-form__input" id="basic-name" name="name" required />
            </div>
            <div className="contact-form__item">
                <label htmlFor="basic-email">Email</label>
                <input className="contact-form__input" id="basic-email" name="email" type="email" required />
            </div>
            <div className="contact-form__item">
                <label htmlFor="basic-message">Message</label>
                <textarea className="contact-form__textarea" id="basic-message" name="message" required />
            </div>
            <button className="contact-form__button" type="submit" disabled={sending || secondsLeft !== null}>{sending ? 'Sending...' : 'Send'}</button>
            {secondsLeft !== null && <p className="contact-form__status" role="status">Message sent. Returning home in {secondsLeft} s.</p>}
            {error && <p className="contact-form__status" role="alert">{error}</p>}
        </form>
    );
}
