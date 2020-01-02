import React from 'react';
import {Card} from '@cmds/card';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';
import {StarIcon} from '@cmds/icon';

const createCardActions = (id: number) => [
    {
        id: 'duplicate',
        name: 'Duplicate',
        onClick: () => {
            console.log('you clicked duplicate: ', id);
        },
    },
    {
        id: 'design-spam-test',
        name: 'Run a design and spam test',
        onClick: () => {
            console.log('you clicked run a design and spam test:', id);
        },
    },
    {
        id: 'delete-campaign',
        name: 'Delete',
        onClick: () => {
            console.log('you clicked delete:', id);
        },
        isDestructiveAction: true,
    },
];

const cards = [
    {
        id: 'card-1',
        title: 'Juice',
        subtitle: 'Last edited 29 Dec 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(1),
        isSelectable: true,
        onSelect: () => {console.log('hello, you clicked')},
        description: 'If I’m shinin’, everybody gonna shine. I was born like this, don’t even gotta try, I’m like chardonnay, get better over time',
    },
    {
        id: 'card-2',
        title: 'I Need A Woman',
        subtitle: 'Last edited 28 Dec 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(2),
        isSelectable: true,
        onSelect: () => {console.log('hello, you clicked')},
        description: 'Paint it red and yellow, white, and don’t forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she’ll be all mine, just like Juliet',
    },
    {
        id: 'card-3',
        title: 'Living in Another World',
        subtitle: 'Last edited 26 Dec 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(3),
        isSelectable: true,
        onSelect: () => {console.log('hello, you clicked')},
        description: 'There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t let go',
    },
];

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
                        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.4y2IWRL5ERzediiMHu7OowHaFj%26pid%3DApi&f=1"
                        href="https://cmds.campmon.com/"
                    />
                </Spacing>
                <Codeblock>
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
                </Codeblock>
            </div>
            <div>
                <h3 className="doc-h3">Selectable example</h3>
                <Spacing outsideSize="base">
                    <div className="cmds-grid cmds-grid--gutter-h-4x-large">
                        {cards.map((card: any, index: number) => {
                            return (
                                <div className="cmds-grid__item">
                                    <Card
                                        id={card.id}
                                        title={card.title}
                                        subtitle={card.subtitle}
                                        actions={card.actions}
                                        thumbnailUrl={card.thumbnailUrl}
                                        href={card.href}
                                        isSelectable={card.isSelectable}
                                        onSelect={card.onSelect}
                                        label={card.title}
                                    >
                                        {card.description}
                                    </Card>
                                </div>
                            );
                        })}
                    </div>
                </Spacing>
                <Codeblock>
{`// Sample Overflow menu actions for Card
const createCardActions = (id: number) => [
    {
        id: 'duplicate',
        name: 'Duplicate',
        onClick: () => {
            console.log('you clicked duplicate: ', id);
        },
    },
    {
        id: 'design-spam-test',
        name: 'Run a design and spam test',
        onClick: () => {
            console.log('you clicked run a design and spam test:', id);
        },
    },
    {
        id: 'delete-campaign',
        name: 'Delete',
        onClick: () => {
            console.log('you clicked delete:', id);
        },
        isDestructiveAction: true,
    },
];

// Sample Card data
const cards = [
    {
        id: 'card-1',
        title: 'Juice',
        subtitle: 'Last edited 29 Dec 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(1),
        isSelectable: true,
        onSelect: () => {console.log('hello, you clicked')},
        description: 'If I’m shinin’, everybody gonna shine. I was born like this, don’t even gotta try, I’m like chardonnay, get better over time',
    },
    {
        id: 'card-2',
        title: 'I Need A Woman',
        subtitle: 'Last edited 28 Dec 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(2),
        isSelectable: true,
        onSelect: () => {console.log('hello, you clicked')},
        description: 'Paint it red and yellow, white, and don’t forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she’ll be all mine, just like Juliet',
    },
    {
        id: 'card-3',
        title: 'Living in Another World',
        subtitle: 'Last edited 26 Dec 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: createCardActions(3),
        isSelectable: true,
        onSelect: () => {console.log('hello, you clicked')},
        description: 'There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t let go',
    },
];

// Map over cards array
{cards.map((card: any, index: number) => {
    return (
        <div className="cmds-grid__item">
            <Card
                id={card.id}
                title={card.title}
                subtitle={card.subtitle}
                actions={card.actions}
                thumbnailUrl={card.thumbnailUrl}
                href={card.href}
                isSelectable={card.isSelectable}
                onSelect={card.onSelect}
                label={card.title}
            >
                {card.description}
            </Card>
        </div>
    );
})}`}
                </Codeblock>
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
                <Codeblock>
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
                </Codeblock>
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
                <Codeblock>
{`<Card
    id="no-menu"
    title="no menu no taco 🌮"
    subtitle="Last edited 11 Sep 2019"
    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fimg1.cookinglight.timeinc.net%2Fsites%2Fdefault%2Ffiles%2Fstyles%2F4_3_horizontal_-_1200x900%2Fpublic%2Fimage%2F2017%2F04%2Fmain%2Fbbq-chicken-black-bean-tacos-1706p36.jpg%3Fitok%3DtibOjsTH&f=1&nofb=1"
    href="https://cmds.campmon.com/"
/>`}
                </Codeblock>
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
                <Codeblock>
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
                </Codeblock>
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
                        icon={
                            <div>
                                <StarIcon />
                            </div>
                        }
                        href="https://en.wikipedia.org/wiki/Dango"
                    >
                        Dango is a Japanese dumpling and sweet made from mochiko, related to mochi. It is often served with green tea.
                    </Card>
                </Spacing>
                <Codeblock>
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
    icon={
        <div>
            <StarIcon />
        </div>
    }
    href="https://en.wikipedia.org/wiki/Dango"
>
    Dango is a Japanese dumpling and sweet made from mochiko, related to mochi. It is often served with green tea.
</Card>`}
                </Codeblock>
            </div>
        </Spacing>
    </React.Fragment>
);

export { CardExamples };
