import React from "react";

const Contact = () => {
  return (
    <div
      className="min-h-screen bg-purple-900 flex justify-center items-center bg-cover bg-center px-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521790361267-3f8c4e6a3d3b?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="bg-gradient-to-r from-indigo-900/90 to-purple-500/90 p-10 rounded-2xl shadow-2xl w-full max-w-5xl grid md:grid-cols-2 gap-10 text-white">
        {/* Left Section */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Get in Touch with <span className="text-red-500">Zapto</span>
          </h2>
          <p className="text-gray-300 mb-6">
            Have a question or need support? We're here to help you with your
            shopping journey.
          </p>

          <ul className="space-y-4 text-gray-200">
            <li>
              <span className="font-semibold text-red-400">📍 Address:</span>{" "}
              123 Tech Lane, Kolkata, India
            </li>
            <li>
              <span className="font-semibold text-red-400">📧 Email:</span>{" "}
              support@zapto.com
            </li>
            <li>
              <span className="font-semibold text-red-400">📞 Phone:</span> +91
              98765 43210
            </li>
          </ul>
        </div>

        {/* Right Section (Form) */}
        <form className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">Your Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 text-gray-800 outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Email Address</label>
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 text-gray-800 outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Your Message</label>
            <textarea
              rows="4"
              placeholder="Type your message..."
              className="w-full px-4 py-3 rounded-lg bg-gray-100 text-gray-800 outline-none focus:ring-2 focus:ring-red-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 transition-all text-white font-semibold py-3 rounded-lg shadow-md"
          >
            Send Message 
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
