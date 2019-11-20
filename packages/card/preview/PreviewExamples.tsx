import React, { Component } from 'react';
import {Card} from '../src/index';
import {StarIcon} from '../../icon/src/index';
import './Preview.css';

const CardCSSGrid = () => (
    <div className="c-grid">
        <div className="c-grid__item">
            <Card
                id="first"
                title="This is a Box in disguise"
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
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            >
                Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
            </Card>
        </div>
        <div className="c-grid__item">
            <Card
                id="second"
                title="Card no supp text"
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
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        </div>
        <div className="c-grid__item">
            <Card
                id="third"
                title="Cute dog 1009"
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
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.wagwalkingweb.com%2Fmedia%2Farticles%2Fdog%2Fvaginal-prolapse%2Fvaginal-prolapse.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        </div>
        <div className="c-grid__item">
            <Card
                isLoading={true}
                id="fourth"
                title="Where is my thumbnail it is empty get a default"
                subtitle="Last edited 20 Oct 2019"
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
                thumbnailUrl=""
                href="https://cmds.campmon.com/"
            />
        </div>
        <div className="c-grid__item">
            <Card
                id="fifth"
                title="I have no thumbnail. leave me alone"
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
        </div>
        <div className="c-grid__item">
            <Card
                id="sixth"
                title="Just want more dogs"
                subtitle="Last edited 14 Sep 2019"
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
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.AcmoJQ90otQQWdABrpJsBwHaE7%26pid%3DApi&f=1"
                href="https://cmds.campmon.com/"
            >
                ddddogs dogs dogs
            </Card>
        </div>
        <div className="c-grid__item">
            <Card
                id="seventh"
                title="more dogs PLEASE"
                subtitle="Last edited 11 Sep 2019"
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
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            >
                I am a cute dog. 100% folks
            </Card>
        </div>
        <div className="c-grid__item">
            <Card
                id="eighth"
                title="Any portrait images?"
                subtitle="Last edited 11 Sep 2019"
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
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fbuzzsharer.com%2Fwp-content%2Fuploads%2F2015%2F07%2Fbeautiful-french-bulldog-photo.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        </div>
        <div className="c-grid__item">
            <Card
                id="eighth"
                title="no menu no taco 🌮"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Kdcfg93JXy4O0lFC4s-AqwHaEh%26pid%3DApi&f=1"
                href="https://cmds.campmon.com/"
            />
        </div>
        <div className="c-grid__item">
            <Card
                id="ninth"
                title="starry starry night"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.1N3s9UqPcMu64_SyioI8MAHaE8%26pid%3DApi&f=1"
                iconSlot={
                    <div>
                        <StarIcon />
                    </div>
                }
                href="https://cmds.campmon.com/"
            />
        </div>
        <div className="c-grid__item">
            <Card
                id="ninth"
                title="Paint your palette blue and gray. Look out on a summer’s day. With eyes that know the darkness in my soul"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.1N3s9UqPcMu64_SyioI8MAHaE8%26pid%3DApi&f=1"
                iconSlot={
                    <div>
                        <StarIcon />
                    </div>
                }
                href="https://cmds.campmon.com/"
            />
        </div>
    </div>
);

const CardAllOptions = () => (
    <Card
        id="first"
        title="This is a Box in disguise"
        subtitle="Last edited 21 Oct 2019"
        actions={[
            {
                id: "duplicate",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked edit draft");
                }
            },
            {
                id: "duplicate-campaign",
                name: "Duplicate again?",
                onClick: () => {
                    console.log("you clicked duplicate campaign");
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
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
        iconSlot={
            <div>
                <StarIcon />
            </div>
        }
        href="https://cmds.campmon.com/"
    >
        Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
    </Card>
);

const CardNoSuppText = () => (
    <Card
        id="second"
        title="Card no supp text"
        subtitle="Last edited 21 Oct 2019"
        actions={[
            {
                id: "duplicate",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked edit draft");
                }
            },
            {
                id: "duplicate-campaign",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked duplicate campaign");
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
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardLoadingState = () => (
    <Card
        isLoading={true}
        id="fourth"
        title="Where is my thumbnail it is empty get a default"
        subtitle="Last edited 20 Oct 2019"
        actions={[
            {
                id: "duplicate",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked edit draft");
                }
            },
            {
                id: "duplicate-campaign",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked duplicate campaign");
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
        thumbnailUrl=""
        href="https://cmds.campmon.com/"
    />
);

const CardLinksOverflowMenu = () => (
    <Card
        id="seventh"
        title="Can I please have a hot dog?"
        actions={[
            {
                id: "duplicate",
                name: "Duplicate",
                href: "https://cmds.campmon.com/"
            },
            {
                id: "duplicate-campaign",
                name: "Duplicate",
                href: "https://cmds.campmon.com/"
            },
            {
                id: "delete-campaign",
                name: "Delete",
                href: "https://cmds.campmon.com/"
            }
        ]}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardNoThumbnail = () => (
    <Card
        id="fifth"
        title="I have no thumbnail. leave me alone"
        subtitle="Last edited 14 Oct 2019"
        actions={[
            {
                id: "duplicate",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked edit draft");
                }
            },
            {
                id: "duplicate-campaign",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked duplicate campaign");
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
);

const CardNoActions = () => (
    <Card
        id="eighth"
        title="no menu no taco 🌮"
        subtitle="Last edited 11 Sep 2019"
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Kdcfg93JXy4O0lFC4s-AqwHaEh%26pid%3DApi&f=1"
        href="https://cmds.campmon.com/"
    />
);

const CardIcons = () => (
    <Card
        id="ninth"
        title="starry starry night"
        subtitle="Last edited 11 Sep 2019"
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.1N3s9UqPcMu64_SyioI8MAHaE8%26pid%3DApi&f=1"
        iconSlot={
            <div>
                <StarIcon />
            </div>
        }
        href="https://cmds.campmon.com/"
    />
);

const CardThumbnailTitle = () => (
    <Card
        id="sixth"
        title="Just want more dogs"
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.AcmoJQ90otQQWdABrpJsBwHaE7%26pid%3DApi&f=1"
        href="https://cmds.campmon.com/"
    />
);

const CardTallThumbnail = () => (
    <Card
        id="sixth"
        title="Kittens"
        thumbnailUrl="https://placekitten.com/200/800"
        href="https://cmds.campmon.com/"
    />
);

const TemplateThumbnail = () => (
    <Card
        id="sixth"
        title="Template image"
        thumbnailUrl="https://img.createsend1.com/static/ed/m/k/screenshot-465x570.jpg"
        href="https://cmds.campmon.com/"
    />
);

const CardThumbnailTitleActions = () => (
    <Card
        id="seventh"
        title="Can I please have a hot dog?"
        actions={[
            {
                id: "duplicate",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked edit draft");
                }
            },
            {
                id: "duplicate-campaign",
                name: "Duplicate",
                onClick: () => {
                    console.log("you clicked duplicate campaign");
                }
            },
            {
                id: "delete-campaign",
                name: "Delete",
                onClick: () => {
                    console.log("you clicked delete");
                }
            }
        ]}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardTruncatedTitle = () => (
    <div className="c-grid">
        <div className="c-grid__item">
            <Card
                id="spook-1"
                title="Spooky pumpkin patterns to try this Halloween season"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.Bd0AWNGvO1rD8RiRI62hvwHaE9%26pid%3DApi&f=1"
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
        </div>
        <div className="c-grid__item">
            <Card
                id="spook-2"
                title="Are you afraid of the dark? Do you like pumpkins? Take this quiz and find out!"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fmedia.beam.usnews.com%2Fe1%2Feb%2F990c715d4ab6a0aa4b42efa45704%2F161004-halloweenpumpkins-stock.jpg&f=1&nofb=1"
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
        </div>
        <div className="c-grid__item">
            <Card
                id="spook-3"
                title="How to get the best treats this trick-or-treat season, guaranteed"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.A71xI-jINUfZ6ybzifFcjgHaEo%26pid%3DApi&f=1"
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
        </div>
        <div className="c-grid__item">
            <Card
                id="spook-4"
                title="Don’t miss Disneyland Halloween celebrations"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.mjCaCIPeEPjc7UnZklK4MAHaEE%26pid%3DApi&f=1"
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
        </div>
        <div className="c-grid__item">
            <Card
                id="spook-5"
                title="Spooky sights, create your own spooky pumpkins and cakepops, and more!"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.CSYI9NiA9Caj2h1aKtvXswHaER%26pid%3DApi&f=1"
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
        </div>
        <div className="c-grid__item">
            <Card
                id="spook-6"
                title="Our top 10 Halloween movies to watch this year"
                subtitle="Last edited 11 Sep 2019"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.ObSWJrpQqIvn_xkFz7toOAHaNK%26pid%3DApi&f=1"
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
        </div>
    </div>
);

const examples = [
    {
        name: 'All options',
        category: 'Card',
        component: CardAllOptions
    },
    {
        name: 'No supplementary text',
        category: 'Card',
        component: CardNoSuppText
    },
    {
        name: 'No thumbnail',
        category: 'Card',
        component: CardNoThumbnail
    },
    {
        name: 'No actions or icons',
        category: 'Card',
        component: CardNoActions
    },
    {
        name: 'Icons',
        category: 'Card',
        component: CardIcons
    },
    {
        name: 'Thumbnail and title only',
        category: 'Card',
        component: CardThumbnailTitle
    },
    {
        name: 'Tall thumbnail',
        category: 'Card',
        component: CardTallThumbnail
    },
    {
        name: 'Template thumbnail',
        category: 'Card',
        component: TemplateThumbnail,
    },
    {
        name: 'Thumbnail, title and actions',
        category: 'Card',
        component: CardThumbnailTitleActions
    },
    {
        name: 'Truncated title',
        category: 'Card',
        component: CardTruncatedTitle
    },
    {
        name: 'Loading state',
        category: 'Card',
        component: CardLoadingState
    },
    {
        name: 'Links or href for Overflow menu',
        category: 'Card',
        component: CardLinksOverflowMenu
    },
    {
        name: 'CSS grid',
        category: 'Card layout',
        component: CardCSSGrid
    }
];

export {examples};
