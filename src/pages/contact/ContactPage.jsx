import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import ContactBanner from "@/components/contactComponents/ContactBanner";
import ContactForm from "@/components/contactComponents/ContactForm";

import React from "react";
import { ScrollRestoration } from "react-router-dom";

const ContactPage = () => {
  return (
    <div>
      <ScrollRestoration />
      <ContactBanner />
      <CommonPageWrapper>
        <ContactForm />
      </CommonPageWrapper>
    </div>
  );
};

export default ContactPage;
