'use client'; // This directive enables client-side interactivity for the form

import { useState, FormEvent } from 'react'; // Import necessary React features

// This interface defines the shape of our form data object for type safety
interface FormData {
  name: string; // Full name entered by the user
  email: string; // Email address entered by the user
  message: string; // The user's message content
}

// Export the ContactForm component so it can be used in other files
export default function ContactForm() {
  // Local state to hold the current values of the form inputs
  const [formData, setFormData] = useState<FormData>({ 
    name: '', 
    email: '', 
    message: '' 
  });

  // State to indicate when the form is being submitted (for button loading state)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // State to hold feedback text after submission (success or error)
  const [feedback, setFeedback] = useState<string>('');

  // Update the specific field in formData when the user types in an input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target; // Extract the field name and the new value
    setFormData(prev => ({ ...prev, [name]: value })); // Update only the changed field
  };

  // Handle the submit button click and simulate sending data to a server
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Stop the browser from reloading the page
    setIsSubmitting(true); // Show loading state on the button
    setFeedback(''); // Clear previous feedback

    try {
      // Simulate a short delay to imitate a network request
      await new Promise(resolve => setTimeout(resolve, 800));

      // Provide success feedback to the user
      setFeedback('Thank you — your message has been sent successfully.');

      // Clear the form fields ready for the next message
      setFormData({ name: '', email: '', message: '' });
    } catch {
      // If something goes wrong, show an error message to the user
      setFeedback('Sorry — something went wrong. Please try again.');
    } finally {
      // Remove the loading state from the button
      setIsSubmitting(false);
    }
  };

  // Render the form UI using Tailwind CSS utility classes for quick styling
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
      {/* Heading to introduce the form to the user */}
      <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
        Contact us
      </h2>

      {/* Conditionally render success/error feedback */}
      {feedback && (
        <div className={`mb-4 p-3 rounded text-sm ${
          feedback.startsWith('Thank') 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
        }`}>
          {feedback}
        </div>
      )}

      {/* The form element groups the inputs and handles submission */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full name field with accessible label */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
            className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Email address field with basic HTML validation */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="name@example.com"
            className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Message textarea for longer free-form text */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="How can we help?"
            className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Submit button that shows a loading state whilst submitting */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full rounded px-4 py-2 font-medium text-white ${
            isSubmitting 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isSubmitting ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </div>
  );
}
