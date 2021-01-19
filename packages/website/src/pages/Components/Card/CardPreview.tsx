import React, {useEffect, useState} from 'react';
import {Card} from '@cmds/card';
import {StarIcon} from '@cmds/icon';

const CardPreview = () => (
    <React.Fragment>
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large cmds-grid--h-center">
            <div className="cmds-grid__item">
                <Card
                    id="marianas"
                    title="You’ve changed but it’s not enough, in doubt it’s insidious"
                    subtitle="Last edited 1 day ago"
                    actions={[
                        {
                            id: 'copy',
                            name: 'Copy',
                            onClick: () => {
                                console.log('you clicked copy:', '1');
                            },
                        },
                        {
                            id: 'rename',
                            name: 'Rename',
                            onClick: () => {
                                console.log('you clicked rename:', '2');
                            },
                        },
                        {
                            id: 'delete',
                            name: 'Delete',
                            onClick: () => {
                                console.log('you clicked delete:', '3');
                            },
                            isDestructiveAction: true,
                        },
                    ]}
                    thumbnailUrl="http://bandbent.files.wordpress.com/2013/06/main_01470001.jpg"
                    href="https://en.wikipedia.org/wiki/Marianas_Trench_(band)"
                />
            </div>
            <div className="cmds-grid__item">
                <Card
                    id="crj"
                    title="Take me to the feeling, I’ll be your sinner in secret, when the lights go out"
                    subtitle="Last edited 3 days ago"
                    actions={[
                        {
                            id: 'copy',
                            name: 'Copy',
                            onClick: () => {
                                console.log('you clicked copy:', '1');
                            },
                        },
                        {
                            id: 'rename',
                            name: 'Rename',
                            onClick: () => {
                                console.log('you clicked rename:', '2');
                            },
                        },
                        {
                            id: 'delete',
                            name: 'Delete',
                            onClick: () => {
                                console.log('you clicked delete:', '3');
                            },
                            isDestructiveAction: true,
                        },
                    ]}
                    thumbnailUrl="https://www.hawtcelebs.com/wp-content/uploads/2018/03/carly-rae-jepsen-for-the-witness-tour-january-2018-2.jpg"
                    href="https://en.wikipedia.org/wiki/Carly_Rae_Jepsen"
                />
            </div>
        </div>
    </React.Fragment>
);

export {CardPreview};
