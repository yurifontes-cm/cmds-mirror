import React, {Component} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {StarIcon, CloseIcon, DownloadIcon} from '../../icon/src/index';
import {CardLayout} from '../../card-layout/src/index';
import './Preview.css';

const ABTestIcon = () => (
    <div className="c-ab-test-icon">
        <span className="cmds-g-visuallyhidden">A/B test campaign</span>
        <div aria-hidden="true" className="c-ab-test-icon__inner">
            <span />
            <span />
        </div>
    </div>
);

const CardCSSGrid = () => (
    <div className="c-grid">
        <div className="c-grid__item">
            <Card
                id="first"
                title="This is a Box in disguise"
                subtitle="Last edited 21 Oct 2019"
                actions={[
                    {
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/">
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.AcmoJQ90otQQWdABrpJsBwHaE7%26pid%3DApi&f=1"
                href="https://cmds.campmon.com/">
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/">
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                icon={
                    <div>
                        <StarIcon color="#bcc3ce" />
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
                icon={
                    <div>
                        <StarIcon color="#bcc3ce" />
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
        title="This is very much a Box in disguise with a dog thumbnail"
        titleIcon={<ABTestIcon />}
        subtitle="Last edited 21 Oct 2019"
        actions={[
            {
                id: 'duplicate',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked edit draft');
                },
            },
            {
                id: 'duplicate-campaign',
                name: 'Duplicate again?',
                onClick: () => {
                    console.log('you clicked duplicate campaign');
                },
            },
            {
                id: 'delete-campaign',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete');
                },
                isDestructiveAction: true,
            },
        ]}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
        icon={
            <div>
                <StarIcon color="#bcc3ce" />
            </div>
        }
        href="https://cmds.campmon.com/">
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
                id: 'duplicate',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked edit draft');
                },
            },
            {
                id: 'duplicate-campaign',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked duplicate campaign');
                },
            },
            {
                id: 'delete-campaign',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete');
                },
                isDestructiveAction: true,
            },
        ]}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.wikihow.com%2Fimages%2F6%2F64%2FStop-a-Dog-from-Jumping-Step-6-Version-2.jpg&f=1&nofb=1"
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
                id: 'duplicate',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked edit draft');
                },
            },
            {
                id: 'duplicate-campaign',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked duplicate campaign');
                },
            },
            {
                id: 'delete-campaign',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete');
                },
                isDestructiveAction: true,
            },
        ]}
        thumbnailUrl=""
        href="https://cmds.campmon.com/"
    />
);

const CardActiveState = () => (
    <Card
        isActive={true}
        id="fourth"
        title="Last dog to London"
        subtitle="Last edited 20 Oct 2019"
        actions={[
            {
                id: 'duplicate',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked edit draft');
                },
            },
            {
                id: 'duplicate-campaign',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked duplicate campaign');
                },
            },
            {
                id: 'delete-campaign',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete');
                },
                isDestructiveAction: true,
            },
        ]}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.wikihow.com%2Fimages%2F6%2F64%2FStop-a-Dog-from-Jumping-Step-6-Version-2.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardThumbnailSlot = () => (
    <div className="c-card-thumbnail-slot">
        <Card
            id="party"
            title="Party time 109"
            subtitle="Last edited 20 Oct 2019"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked edit draft');
                    },
                },
                {
                    id: 'duplicate-campaign',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate campaign');
                    },
                },
                {
                    id: 'delete-campaign',
                    name: 'Delete',
                    onClick: () => {
                        console.log('you clicked delete');
                    },
                    isDestructiveAction: true,
                },
            ]}
            thumbnailSlot={
                <CardThumbnailIcon>
                    <svg width="50" height="42" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M48 .5c-.621 0-1.5.94-1.5 1.62v37.76c0 .81.871 1.62 1.5 1.62s1.5-.81 1.5-1.62V2.12c0-.67-.871-1.62-1.5-1.62m-26.15 33h-3.087c-.668 0-.937-.275-1.206-.825l-2.29-5.91H7.482L5.2 32.674c-.13.408-.399.825-.937.825H1.038c-.4 0-.538-.133-.538-.408 0-.133 0-.275.13-.408l8.724-23.5c.13-.409.399-.684.936-.684h2.689c.537 0 .806.275.936.683l8.455 23.359c.13.133.13.275.13.408-.113.417-.251.55-.65.55zM11.754 13.77C12.255 11.574 8.5 23.5 8.5 23.5h6c.008 0-3.367-11.926-2.746-9.73zm29.173 19.337h-1.79c-1.78 0-2.605-.924-2.88-2.121h-.132c-.824 1.325-3.296 2.514-5.351 2.514-4.935 0-7.274-4.105-7.274-8.602 0-6.089 3.703-9.398 7.681-9.398 1.923 0 3.845 1.189 4.66 2.386l.275-1.06c0-.394.275-.796.682-.796h2.339c.408 0 .682.265.682.795v12.186c0 .53.133.795.275 1.06.133.128.274.128.407.128h.275c.408 0 .682.129.682.53v1.856c.15.393-.124.522-.531.522zM35.5 21.24c-.71-1.074-2.427-1.741-3.857-1.741-2.288 0-4.143 1.88-4.143 5.5 0 2.954 1.144 5.5 3.857 5.5 1.855 0 3.57-1.343 4.143-2.417V21.24z"
                            fill="#8E9AAD"
                        />
                    </svg>
                </CardThumbnailIcon>
            }
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
    </div>
);

const CardLinksOverflowMenu = () => (
    <Card
        id="seventh"
        title="Can I please have a hot dog?"
        actions={[
            {
                id: 'duplicate',
                name: 'Duplicate',
                href: 'https://cmds.campmon.com/',
            },
            {
                id: 'duplicate-campaign',
                name: 'Duplicate',
                href: 'https://cmds.campmon.com/',
            },
            {
                id: 'delete-campaign',
                name: 'Delete',
                href: 'https://cmds.campmon.com/',
            },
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
                id: 'duplicate',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked edit draft');
                },
            },
            {
                id: 'duplicate-campaign',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked duplicate campaign');
                },
            },
            {
                id: 'delete-campaign',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete');
                },
                isDestructiveAction: true,
            },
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
        icon={
            <div>
                <StarIcon color="#bcc3ce" />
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
    <Card id="sixth" title="Kittens" thumbnailUrl="https://placekitten.com/200/800" href="https://cmds.campmon.com/" />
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
                id: 'duplicate',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked edit draft');
                },
            },
            {
                id: 'duplicate-campaign',
                name: 'Duplicate',
                onClick: () => {
                    console.log('you clicked duplicate campaign');
                },
            },
            {
                id: 'delete-campaign',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete');
                },
            },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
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
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
                        },
                    },
                    {
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                        onClick: () => {
                            console.log('you clicked run a design and spam test');
                        },
                    },
                    {
                        id: 'delete-campaign',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com/"
            />
        </div>
    </div>
);

const SelectableCard = () => (
    <Card
        isSelectable={true}
        onSelect={() => {
            console.log('hello, you clicked');
        }}
        id="first"
        title="Living in Another World"
        subtitle="Last edited 31 Dec 2019"
        actions={[
            {
                id: 'star',
                name: 'Favorite',
                onClick: () => {
                    console.log('you clicked favorite');
                },
                iconSlot: <StarIcon size="24" />,
            },
            {
                id: 'download',
                name: 'Download images',
                onClick: () => {
                    console.log('you clicked download images');
                },
                iconSlot: <DownloadIcon size="24" />,
            },
            {
                id: 'delete',
                name: 'Delete',
                onClick: () => {
                    console.log('you clicked delete');
                },
                isDestructiveAction: true,
                iconSlot: <CloseIcon size="24" />,
            },
        ]}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/">
        There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t
        let go, and you tell me that it’s wrong and I should be moving on
    </Card>
);

const MultipleSelectableCards = () => (
    <div className="c-grid">
        <div className="c-grid__item">
            <Card
                isSelectable={true}
                onSelect={() => {
                    console.log('hello, you clicked');
                }}
                id="first"
                title="Living in Another World"
                subtitle="Last edited 31 Dec 2019"
                actions={[
                    {
                        id: 'star',
                        name: 'Favorite',
                        onClick: () => {
                            console.log('you clicked favorite');
                        },
                        iconSlot: <StarIcon size="24" />,
                    },
                    {
                        id: 'download',
                        name: 'Download images',
                        onClick: () => {
                            console.log('you clicked download images');
                        },
                        iconSlot: <DownloadIcon size="24" />,
                    },
                    {
                        id: 'delete',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                        iconSlot: <CloseIcon size="24" />,
                    },
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/">
                There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part
                that won’t let go, and you tell me that it’s wrong and I should be moving on
            </Card>
        </div>
        <div className="c-grid__item">
            <Card
                isSelectable={true}
                onSelect={() => {
                    console.log('hello, you clicked');
                }}
                id="second"
                title="I Need A Woman"
                subtitle="Last edited 30 Dec 2019"
                actions={[
                    {
                        id: 'star',
                        name: 'Favorite',
                        onClick: () => {
                            console.log('you clicked favorite');
                        },
                        iconSlot: <StarIcon size="24" />,
                    },
                    {
                        id: 'download',
                        name: 'Download images',
                        onClick: () => {
                            console.log('you clicked download images');
                        },
                        iconSlot: <DownloadIcon size="24" />,
                    },
                    {
                        id: 'delete',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                        iconSlot: <CloseIcon size="24" />,
                    },
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1"
                href="https://cmds.campmon.com/">
                Paint it red and yellow, white, and don't forget the skull. Give it just some mellow vibes. Try not to
                make it dull. Give it time and she'll be all mine, just like Juliet
            </Card>
        </div>
        <div className="c-grid__item">
            <Card
                isSelectable={true}
                onSelect={() => {
                    console.log('hello, you clicked');
                }}
                id="third"
                title="Juice"
                subtitle="Last edited 29 Dec 2019"
                actions={[
                    {
                        id: 'star',
                        name: 'Favorite',
                        onClick: () => {
                            console.log('you clicked favorite');
                        },
                        iconSlot: <StarIcon size="24" />,
                    },
                    {
                        id: 'download',
                        name: 'Download images',
                        onClick: () => {
                            console.log('you clicked download images');
                        },
                        iconSlot: <DownloadIcon size="24" />,
                    },
                    {
                        id: 'delete',
                        name: 'Delete',
                        onClick: () => {
                            console.log('you clicked delete');
                        },
                        isDestructiveAction: true,
                        iconSlot: <CloseIcon size="24" />,
                    },
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1"
                href="https://cmds.campmon.com/">
                If I’m shinin’, everybody gonna shine. I was born like this, don’t even gotta try, I’m like chardonnay,
                get better over time
            </Card>
        </div>
    </div>
);

const DesignSpamTest = () => (
    <CardLayout>
        <Card
            id="one"
            title="Outlook 2016"
            subtitle="Windows 7"
            href="https://cmds.campmon.com/"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.emailonacid.com%2Fimages%2Fblog_images%2Findustrynews%2F2015%2Foutlookmigration%2Foutlookmigration1.jpg&f=1&nofb=1"
            icon={
                <div>
                    <svg width="16" height="16">
                        <g fill="none" fillRule="evenodd">
                            <mask id="b" fill="#fff">
                                <path
                                    d="M12.442 15.999a.807.807 0 01-.383-.099l-4.03-2.22-4.064 2.22a.785.785 0 01-.865-.066.878.878 0 01-.327-.843l.77-4.7a.039.039 0 01-.034 0L.25 6.963a.884.884 0 01-.209-.882.83.83 0 01.664-.585L5.21 4.81c.011-.002.021-.009.025-.021L7.25.513C7.413.183 7.694 0 8.011 0s.598.183.738.48l2.015 4.276c.006.01.016.019.026.02l4.506.687a.825.825 0 01.663.585.88.88 0 01-.209.882l-3.256 3.33a.039.039 0 01.033 0l.726 4.733a.88.88 0 01-.327.843.808.808 0 01-.484.163z"
                                    id="a"
                                />
                            </mask>
                            <g mask="url(#b)" fill="#FB911B">
                                <path d="M0 0h16v16H0z" />
                            </g>
                        </g>
                    </svg>
                </div>
            }
        />
        <Card
            isLoading={true}
            id="two"
            title="Outlook.com"
            subtitle="Windows 7"
            href="https://cmds.campmon.com/"
            thumbnailUrl=""
            icon={
                <div>
                    <StarIcon color="#bcc3ce" />
                </div>
            }
        />
        <Card
            isLoading={true}
            id="three"
            title="Gmail"
            subtitle="Windows 7"
            href="https://cmds.campmon.com/"
            thumbnailUrl=""
            icon={
                <div>
                    <StarIcon color="#bcc3ce" />
                </div>
            }
        />
        <Card
            id="four"
            title="iPhone X"
            subtitle="iOS 12"
            href="https://cmds.campmon.com/"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Freallygoodemails.com%2Fwp-content%2Fuploads%2F2014%2F04%2FEmail-Newsletter-Design-from-Campaign-Monitor_Mobile.jpg&f=1&nofb=1"
            icon={
                <div>
                    <StarIcon color="#bcc3ce" />
                </div>
            }
        />
        <Card
            id="five"
            title="iPhone 11"
            subtitle="iOS 12"
            href="https://cmds.campmon.com"
            thumbnailSlot={<p>Could not load results</p>}
            icon={
                <div>
                    <StarIcon color="#bcc3ce" />
                </div>
            }
        />
        <Card
            isLoading={true}
            id="six"
            title="Pixel Gmail"
            subtitle="Android 8"
            href="https://cmds.campmon.com/"
            thumbnailUrl=""
            icon={
                <div>
                    <StarIcon color="#bcc3ce" />
                </div>
            }
        />
    </CardLayout>
);

const CardWithWBRTitleContent = () => {
                    // This_is_very_much_a_Box_in_disguise_with_a_dog_thumbnail
 return (
     <Card
         id="first"
         title="This is a Box in disguise"
         titleContent={
             <React.Fragment>
                 This_
                 <wbr />
                 is_
                 <wbr />
                 very_
                 <wbr />
                 much_
                 <wbr />
                 a_
                 <wbr />
                 Box_
                 <wbr />
                 in_
                 <wbr />
                 disguise_
                 <wbr />
                 with_
                 <wbr />
                 a_
                 <wbr />
                 dog_
                 <wbr />
                 thumbnail
             </React.Fragment>
         }
         subtitle="Last edited 21 Oct 2019"
         actions={[
             {
                 id: 'duplicate',
                 name: 'Duplicate',
                 onClick: () => {
                     console.log('you clicked duplicate');
                 },
             },
             {
                 id: 'design-spam-test',
                 name: 'Run a design and spam test',
                 onClick: () => {
                     console.log('you clicked run a design and spam test');
                 },
             },
             {
                 id: 'delete-campaign',
                 name: 'Delete',
                 onClick: () => {
                     console.log('you clicked delete');
                 },
                 isDestructiveAction: true,
             },
         ]}
         thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
         href="https://cmds.campmon.com/">
         Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
     </Card>
 );
                                        }

const CardWithNastyTitleContent = () => {
    return (
        <Card
            id="first"
            title="This is a Box in disguise"
            titleContent={<span><strong>hi</strong> how<wbr /> are you<div>bad</div></span>}
            subtitle="Last edited 21 Oct 2019"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
                    },
                },
                {
                    id: 'design-spam-test',
                    name: 'Run a design and spam test',
                    onClick: () => {
                        console.log('you clicked run a design and spam test');
                    },
                },
                {
                    id: 'delete-campaign',
                    name: 'Delete',
                    onClick: () => {
                        console.log('you clicked delete');
                    },
                    isDestructiveAction: true,
                },
            ]}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
    );
}


const CardWithTitleContent = () => {
    return (
        <Card
            id="first"
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
                    },
                },
                {
                    id: 'design-spam-test',
                    name: 'Run a design and spam test',
                    onClick: () => {
                        console.log('you clicked run a design and spam test');
                    },
                },
                {
                    id: 'delete-campaign',
                    name: 'Delete',
                    onClick: () => {
                        console.log('you clicked delete');
                    },
                    isDestructiveAction: true,
                },
            ]}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
    );
};

const examples = [
    {
        name: 'All options',
        category: 'Card',
        component: CardAllOptions,
    },
    {
        name: 'No supplementary text',
        category: 'Card',
        component: CardNoSuppText,
    },
    {
        name: 'No thumbnail',
        category: 'Card',
        component: CardNoThumbnail,
    },
    {
        name: 'No actions or icons',
        category: 'Card',
        component: CardNoActions,
    },
    {
        name: 'Icons',
        category: 'Card',
        component: CardIcons,
    },
    {
        name: 'Thumbnail and title only',
        category: 'Card',
        component: CardThumbnailTitle,
    },
    {
        name: 'Tall thumbnail',
        category: 'Card',
        component: CardTallThumbnail,
    },
    {
        name: 'Template thumbnail',
        category: 'Card',
        component: TemplateThumbnail,
    },
    {
        name: 'Thumbnail, title and actions',
        category: 'Card',
        component: CardThumbnailTitleActions,
    },
    {
        name: 'Truncated title',
        category: 'Card',
        component: CardTruncatedTitle,
    },
    {
        name: 'Thumbnail slot',
        category: 'Card',
        component: CardThumbnailSlot,
    },
    {
        name: 'Links or href for Overflow menu',
        category: 'Card',
        component: CardLinksOverflowMenu,
    },
    {
        name: 'Loading state',
        category: 'States',
        component: CardLoadingState,
    },
    {
        name: 'Active state',
        category: 'States',
        component: CardActiveState,
    },
    {
        name: 'CSS grid',
        category: 'Card layout',
        component: CardCSSGrid,
    },
    {
        name: 'Default',
        category: 'Selectable Card',
        component: SelectableCard,
    },
    {
        name: 'Multiple',
        category: 'Selectable Card',
        component: MultipleSelectableCards,
    },
    {
        name: 'Title content',
        category: 'Title content',
        component: CardWithTitleContent,
    },
    {
        name: 'Nasty title content',
        category: 'Title content',
        component: CardWithNastyTitleContent,
    },
    {
        name: 'Card with WBR',
        category: 'Title content',
        component: CardWithWBRTitleContent,
    },
    {
        name: 'Default',
        category: 'Design spam test',
        component: DesignSpamTest,
    },
];

export {examples};
