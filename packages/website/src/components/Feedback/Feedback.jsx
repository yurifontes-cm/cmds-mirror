import React from 'react';

// eslint-disable-next-line max-len
const FEEDBACK_FORM_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSf9N9Opqwv6ieJSYcXhvsbJ4xCZy7OK5Lp1APQD-wCNKAnOvQ/viewform?usp=pp_url&entry.1770545153=';

const Feedback = ({componentName}) => (
    <React.Fragment>
        <a
            className="c-feedback__link"
            href={`${FEEDBACK_FORM_LINK}${componentName}`}
        >
            Give feedback
        </a>
    </React.Fragment>
);

export {Feedback};
