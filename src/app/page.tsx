import ContactForm from '@/components/ContactForm'; // Import our custom contact form component

// Main page component that serves as the entry point for our application
export default function Home() {
  return (
    // Main container with full height and gradient background for visual appeal
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      
      {/* Header section with title and description */}
      <div className="text-center mb-12">
        {/* Main heading that introduces the application */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Our Next.js Template
        </h1>
        
        {/* Descriptive text explaining what the application does */}
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          This is a simple Next.js application built with TypeScript and Tailwind CSS. 
          Below you&apos;ll find a fully functional contact form with comprehensive comments 
          explaining how each part works.
        </p>
      </div>

      {/* Contact form component - this is where users can submit their messages */}
      <ContactForm />
      
      {/* Footer section with additional information */}
      <div className="text-center mt-12 text-gray-500">
        <p>Built with Next.js, TypeScript, and Tailwind CSS</p>
        <p className="text-sm mt-2">
          Check the source code for detailed comments explaining each section
        </p>
      </div>
    </main>
  );
}
