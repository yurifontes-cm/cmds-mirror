import React, {Component} from 'react';
import {Card} from '@cmds/card';
import {StarIcon} from '@cmds/icon';

const CardPreview = () => (
    <React.Fragment>
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large cmds-grid--h-center">
            <div className="cmds-grid__item">
                <Card
                    id="spooky"
                    title="Create your own spooky pumpkins, cakepops, and more!"
                    subtitle="Last edited 21 Oct 2019"
                    actions={[
                        {
                            id: "duplicate",
                            name: "Duplicate",
                            onClick: () => {
                                console.log("you clicked duplicate");
                            }
                        },
                        {
                            id: "design-spam-test",
                            name: "Run a design and spam test",
                            onClick: () => {
                                console.log("you clicked run a design and spam test");
                            }
                        },
                        {
                            id: "delete-campaign",
                            name: "Delete",
                            onClick: () => {
                                console.log("you clicked delete");
                            },
                            isDestructiveAction: true,
                        }
                    ]}
                    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.ObSWJrpQqIvn_xkFz7toOAHaNK%26pid%3DApi&f=1"
                    href="https://cmds.campmon.com/"
                />
            </div>
            <div className="cmds-grid__item">
                <Card
                    id="dango"
                    title="Dango fan club"
                    subtitle="Last edited 21 Oct 2019"
                    actions={[
                        {
                            id: "eat-dango",
                            name: "Eat dango",
                            onClick: () => {
                                console.log("you clicked eat dango");
                            }
                        },
                        {
                            id: "share-dango",
                            name: "Share dango",
                            onClick: () => {
                                console.log("you clicked share dango");
                            }
                        },
                        {
                            id: "discard-dango",
                            name: "Discard dango",
                            onClick: () => {
                                console.log("you clicked discard dango");
                            },
                            isDestructiveAction: true,
                        }
                    ]}
                    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi0.wp.com%2Fwww.chopstickchronicles.com%2Fwp-content%2Fuploads%2F2016%2F03%2FSansyoku-Dango-3.jpg&f=1&nofb=1"
                    iconSlot={
                        <div>
                            <StarIcon />
                        </div>
                    }
                    href="https://en.wikipedia.org/wiki/Dango"
                >
                    Dango is a Japanese dumpling and sweet made from mochiko, related to mochi. It is often served with green tea.
                </Card>
            </div>
        </div>
    </React.Fragment>
);

export {CardPreview};
