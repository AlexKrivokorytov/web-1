import { useState } from 'react';
import { useForm } from 'react-hook-form';
import useNavigateCountdown from '../hooks/useNavigateCountdown.js';

export default function ContactFormRHF({ endpoint }) {
    const [status, setStatus] = useState('');
    const { secondsLeft, startCountdown } = useNavigateCountdown();
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
    const onInvalid = () => setStatus('Check the field errors.');

    const onValid = async (data) => {
        setStatus('');

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Request failed');
            const result = await response.json();
            if (import.meta.env.DEV) console.log('JSON response', result.json);
            reset();
            startCountdown(5, '/', { replace: true, state: { message: 'Message sent.' } });
        } catch {
            setStatus('Failed to send message.');
        }
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit(onValid, onInvalid)} noValidate>
            <div className="contact-form__item">
                <label htmlFor="rhf-name">Name</label>
                <input className="contact-form__input" id="rhf-name" {...register('name', { required: 'Name is required' })} />
                {errors.name && <small className="contact-form__error">{errors.name.message}</small>}
            </div>
            <div className="contact-form__item">
                <label htmlFor="rhf-email">Email</label>
                <input className="contact-form__input" id="rhf-email" type="email" {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                })} />
                {errors.email && <small className="contact-form__error">{errors.email.message}</small>}
            </div>
            <div className="contact-form__item">
                <label htmlFor="rhf-message">Message</label>
                <textarea className="contact-form__textarea" id="rhf-message" {...register('message', { required: 'Message is required' })} />
                {errors.message && <small className="contact-form__error">{errors.message.message}</small>}
            </div>
            <button className="contact-form__button" type="submit" disabled={isSubmitting || secondsLeft !== null}>{isSubmitting ? 'Sending...' : 'Send'}</button>
            {secondsLeft !== null && <p className="contact-form__status" role="status">Message sent. Returning home in {secondsLeft} s.</p>}
            {status && <p className="contact-form__status" role="status">{status}</p>}
        </form>
    );
}
