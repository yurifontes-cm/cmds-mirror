import React, {useEffect, useState} from 'react';
import {Card} from '@cmds/card';
import {StarIcon} from '@cmds/icon';

const CardPreview = () => (
    <React.Fragment>
        <div style={{display: 'grid', gridTemplateColumns: 'max-content max-content', gridGap: '1.5rem'}}>
            <div>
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
                    thumbnailUrl="https://www.lehighvalleylive.com/resizer/AVvi7x8mV3QetL2pki2pRy_gpVQ=/1280x0/smart/advancelocal-adapter-image-uploads.s3.amazonaws.com/image.lehighvalleylive.com/home/lvlive-media/width2048/img/entertainment_impact/photo/marianas-trench-c4fa535d94632e92.jpg"
                    href="https://en.wikipedia.org/wiki/Marianas_Trench_(band)"
                />
            </div>
            <div>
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
