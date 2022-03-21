import React from 'react';

type ActivePage =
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
    | 'customize';

export interface Active {
    union: ActivePage;
}

const NoOpComponent = (props: Active) => {
    return <div />
}

export {NoOpComponent, ActivePage};