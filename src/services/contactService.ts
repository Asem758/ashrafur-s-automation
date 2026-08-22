import { ContactFormData } from '../types/portfolio';

export interface SendMessageResponse {
  success: boolean;
  message: string;
}

export const contactService = {
  async sendMessage(data: ContactFormData): Promise<SendMessageResponse> {
    // Validate inputs
    if (!data.name.trim() || !data.email.trim() || !data.message.trim()) {
      return {
        success: false,
        message: 'Please fill in all required fields (Name, Email, Message).',
      };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        message: 'Please provide a valid email address.',
      };
    }

    // Simulate backend network latency (1 second)
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Decoupled architecture: Log payload for future backend connection (e.g. POST to /api/contact)
    console.log('[Contact Service] Message payload ready for backend endpoint:', data);

    return {
      success: true,
      message: 'Thank you! Your message has been sent successfully. I will get back to you within 24 hours.',
    };
  },
};
