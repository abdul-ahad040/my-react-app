import './FAQ.css';
import { useState } from "react";

function FAQ() {

  const [openIndex, setOpenIndex] = useState(1);

  const questions = [
    {
      question: "How long does shipping take?",
      answer:
        "Orders are usually delivered within 3–5 business days across Pakistan."
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer hassle-free returns within 7 days of delivery. Items must be unworn with original tags. Refunds are processed within 5–7 business days."
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept Cash on Delivery, bank transfers, and other available online payment methods."
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order is dispatched, you will receive tracking details through SMS or email."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">

      <div className="faq-heading">
        <span>FAQ</span>
        <h2>Common Questions</h2>
      </div>

      <div className="faq-container">

        {questions.map((item, index) => (
          <div className="faq-item" key={index}>

            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              {item.question}

              <span>
                {openIndex === index ? "⌃" : "⌄"}
              </span>
            </button>

            {openIndex === index && (
              <div className="faq-answer">
                {item.answer}
              </div>
            )}

          </div>
        ))}

      </div>

    </section>
  );
}

export default FAQ;
