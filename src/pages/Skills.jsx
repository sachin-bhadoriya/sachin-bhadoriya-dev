import { useState } from "react";

const WEBSITE = "https://vercel.com";

export default function App() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const previewName = name.trim() || "{name}";

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanNumber = number.replace(/\D/g, "");

    if (cleanNumber.length < 10 || cleanNumber.length > 15) {
      alert("Please enter a valid WhatsApp number with country code.");
      return;
    }

    const message =
      `Hello ${name.trim()}, how are you?\n\n` +
      `Visit this website: ${WEBSITE}`;

    const whatsappURL = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="container">
      <h2>WhatsApp Sender</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Recipient Name</label>
          <input
            type="text"
            id="name"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="number">WhatsApp Number</label>
          <input
            type="tel"
            id="number"
            placeholder="+91 9876543210"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            required
          />
        </div>

        <label>Message Preview</label>
        <div className="preview">
          <div>Hello {previewName}, how are you?</div>
          <div>Visit this website: {WEBSITE}</div>
        </div>

        <button type="submit">Send WhatsApp Message</button>
      </form>
    </div>
  );
}
