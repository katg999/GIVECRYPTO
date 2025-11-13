import React from "react";

const Register = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center py-8">
      <iframe
        className="airtable-embed rounded-xl shadow-lg"
        src="https://airtable.com/embed/appZ1PoW7vA4oKEVG/pagrwRJ6oyYMJl6vA/form"
        frameBorder="0"
        width="90%"
        height="600"
        style={{
          background: "transparent",
          border: "1px solid #ccc",
        }}
        title="GiveCrypto Registration Form"
      ></iframe>
    </div>
  );
};

export default Register;
