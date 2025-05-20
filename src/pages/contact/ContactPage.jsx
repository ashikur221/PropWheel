import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import ContactBanner from '@/components/contactComponents/ContactBanner';
import ContactForm from '@/components/contactComponents/ContactForm';

import React from 'react';

const ContactPage = () => {
    return (
        <div>
            <ContactBanner />
            <CommonPageWrapper>
                <ContactForm />
            </CommonPageWrapper>
        </div>
    );
};

export default ContactPage;