import React from "react";
import { Contact as ContactForm } from "../components/contact";
import type { ContactData } from "../types";
import JsonData from "../data/data.json";

export const ContactPage: React.FC = () => {
  const contactData: ContactData = JsonData.Contact;

  return (
    <div style={{ paddingTop: "80px" }}>
      <ContactForm data={contactData} />
    </div>
  );
};
