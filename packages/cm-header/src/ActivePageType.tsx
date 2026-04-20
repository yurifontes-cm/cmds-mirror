import React from 'react';

export type ActivePage =
    | 'getstarted'
    | 'account'
    | 'admin'
    | 'team'
    | 'billing'
    | 'overview'
    | 'campaigns'
    | 'automation'
    | 'subscribers'
    | 'transactional'
    | 'insights'
    | 'integrations'
    | 'templates'
    | 'client-settings'
    | 'customize'
    | 'marketingmonitor'
    | 'websitebuilder'
    | 'signupforms';

export interface Active {
    union: ActivePage;
}

const NoOpComponent = (props: Active) => {
    return <div />;
};

export {NoOpComponent};
