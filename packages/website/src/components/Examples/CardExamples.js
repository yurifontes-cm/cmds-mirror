import React from 'react';
import { Card } from '@cmds/card';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';
import {StarIcon} from '@cmds/icon';

const CardExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="large">
            <div>
                <h3 className="doc-h3">Standard example</h3>
                <Spacing outsideSize="base">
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
                </Spacing>
                <CodeBlock>
{`<Card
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
/>`}
                </CodeBlock>
            </div>
            <div>
                <h3 className="doc-h3">Loading state</h3>
                <Spacing outsideSize="base">
                    <Card
                        isLoading={true}
                        id="loading"
                        title="We miss Pat Kay"
                        subtitle="Is he coming back? 😢"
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
                        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fohmyomiyage.files.wordpress.com%2F2012%2F03%2Fhanami-dango2.jpg&f=1&nofb=1"
                        href="https://cmds.campmon.com/"
                    />
                </Spacing>
                <CodeBlock>
{`<Card
    isLoading={true}
    id="loading"
    title="We miss Pat Kay"
    subtitle="Is he coming back? 😢"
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
    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fohmyomiyage.files.wordpress.com%2F2012%2F03%2Fhanami-dango2.jpg&f=1&nofb=1"
    href="https://cmds.campmon.com/"
/>`}
                </CodeBlock>
            </div>
            <div>
                <h3 className="doc-h3">No menu</h3>
                <Spacing outsideSize="base">
                    <Card
                        id="no-menu"
                        title="no menu no taco 🌮"
                        subtitle="Last edited 11 Sep 2019"
                        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fimg1.cookinglight.timeinc.net%2Fsites%2Fdefault%2Ffiles%2Fstyles%2F4_3_horizontal_-_1200x900%2Fpublic%2Fimage%2F2017%2F04%2Fmain%2Fbbq-chicken-black-bean-tacos-1706p36.jpg%3Fitok%3DtibOjsTH&f=1&nofb=1"
                        href="https://cmds.campmon.com/"
                    />
                </Spacing>
                <CodeBlock>
{`<Card
    id="no-menu"
    title="no menu no taco 🌮"
    subtitle="Last edited 11 Sep 2019"
    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fimg1.cookinglight.timeinc.net%2Fsites%2Fdefault%2Ffiles%2Fstyles%2F4_3_horizontal_-_1200x900%2Fpublic%2Fimage%2F2017%2F04%2Fmain%2Fbbq-chicken-black-bean-tacos-1706p36.jpg%3Fitok%3DtibOjsTH&f=1&nofb=1"
    href="https://cmds.campmon.com/"
/>`}
                </CodeBlock>
            </div>
            <div>
                <h3 className="doc-h3">No thumbnail</h3>
                <Spacing outsideSize="base">
                    <Card
                        id="no-thumbnail"
                        title="I have no thumbnail. Leave me alone"
                        subtitle="Last edited 14 Oct 2019"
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
                        href="https://cmds.campmon.com/"
                    />
                </Spacing>
                <CodeBlock>
{`<Card
    id="no-thumbnail"
    title="I have no thumbnail. Leave me alone"
    subtitle="Last edited 14 Oct 2019"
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
    href="https://cmds.campmon.com/"
/>`}
                </CodeBlock>
            </div>
            <div>
                <h3 className="doc-h3">With all possible configurations</h3>
                <Spacing outsideSize="base">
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
                                    console.log("you clicked share dangp");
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
                        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fohmyomiyage.files.wordpress.com%2F2012%2F03%2Fhanami-dango2.jpg&f=1&nofb=1"
                        iconSlot={
                            <div>
                                <StarIcon />
                            </div>
                        }
                        href="https://en.wikipedia.org/wiki/Dango"
                    >
                        Dango is a Japanese dumpling and sweet made from mochiko, related to mochi. It is often served with green tea.
                    </Card>
                </Spacing>
                <CodeBlock>
{`import {StarIcon} from '@cmds/icon';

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
                console.log("you clicked share dangp");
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
    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fohmyomiyage.files.wordpress.com%2F2012%2F03%2Fhanami-dango2.jpg&f=1&nofb=1"
    iconSlot={
        <div>
            <StarIcon />
        </div>
    }
    href="https://en.wikipedia.org/wiki/Dango"
>
    Dango is a Japanese dumpling and sweet made from mochiko, related to mochi. It is often served with green tea.
</Card>`}
                </CodeBlock>
            </div>
        </Spacing>
    </React.Fragment>
);

export { CardExamples };
