import React from 'react';

// eslint-disable-next-line max-len
const FEEDBACK_FORM_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSf9N9Opqwv6ieJSYcXhvsbJ4xCZy7OK5Lp1APQD-wCNKAnOvQ/viewform?usp=pp_url&entry.1770545153=';

const Feedback = ({componentName}) => (
    <React.Fragment>
        <div className="c-feedback">
            <h2 className="c-feedback__heading cmds-heading-headline--large"
                id="feedback">
                Give feedback!
            </h2>
            <p>
               💬 Was this content helpful?{' '}
                <a
                    className="c-feedback__link"
                    href={`${FEEDBACK_FORM_LINK}${componentName}`}
                >
                    Please provide feedback
                </a>
            </p>
        </div>
    </React.Fragment>
);

export {Feedback};
