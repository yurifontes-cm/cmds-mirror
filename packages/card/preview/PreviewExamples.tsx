import React, {Component} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {StarIcon, CloseIcon, DownloadIcon} from '../../icon/src/index';
import {Tooltip} from '../../tooltip/src/index';
import {CardLayout} from '../../card-layout/src/index';
import './Preview.css';

const PreviewIcon = () => (
    <svg
        viewBox="0 0 512 512"
        width="32"
        height="32"
        xmlns="http://www.w3.org/2000/svg">
        <path
            d="M256.499 111.5c67.079 0 126.389 36.874 164.331 67.806 21.506 17.533 38.308 34.816 48.617 46.228 20.421 22.604 21.034 26.307 21.052 30.57v.779c-.018 4.113-.63 8.253-21.037 30.912-10.24 11.371-26.993 28.62-48.648 46.218C382.93 364.801 323.672 401.5 256.5 401.5c-67.079 0-126.389-36.874-164.331-67.806-21.504-17.533-38.308-34.815-48.617-46.227-20.426-22.61-21.034-26.31-21.052-30.571v-.65c.007-4.157.42-8.145 21.035-31.039 10.24-11.372 26.994-28.62 48.649-46.22 37.883-30.788 97.141-67.487 164.314-67.487zm.373 31.434c-55.926 0-106.699 30.716-139.443 56.484-28.644 22.54-49.167 45.393-58.557 56.874 21.71 26.132 101.912 113.774 198 113.774 55.925 0 106.698-30.716 139.443-56.484 28.643-22.54 49.167-45.391 58.557-56.872-21.709-26.135-101.906-113.776-198-113.776zM256.5 182.5c19.443 0 37.147 7.548 50.366 19.853a42.488 42.488 0 011.96 1.821 40.657 40.657 0 011.824 1.964c12.303 13.22 19.85 30.922 19.85 50.363 0 40.803-33.197 73.999-74 73.999s-74-33.196-74-74c0-40.803 33.197-74 74-74z"
            fill="currentColor"
            fillRule="evenodd"
        />
    </svg>
);

const ABTestIcon = () => (
    <div className="c-ab-test-icon">
        <span className="cmds-g-visuallyhidden">A/B test campaign</span>
        <div aria-hidden="true" className="c-ab-test-icon__inner">
            <span />
            <span />
        </div>
    </div>
);

const genericCardActions = (id: number) => [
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
]

const iconCardActions = (id: number) => [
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
]

const multipleCards = [
    {
        id: 'card-1',
        title: 'Juice',
        lastEdited: '9 Jan 2020',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.trbimg.com%2Fimg-5939735e%2Fturbine%2Fct-lizzo-ott-20170606&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(1),
        description: 'If I’m shinin’, everybody gonna shine. I was born like this, don’t even gotta try, I’m like chardonnay, get better over time',
    },
    {
        id: 'card-2',
        title: 'I Need A Woman',
        lastEdited: '2 Jan 2020',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(2),
        description: 'Paint it red and yellow, white, and don’t forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she’ll be all mine, just like Juliet',
    },
    {
        id: 'card-3',
        title: 'Living in Another World',
        lastEdited: '26 Dec 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(3),
        description: 'There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t let go',
    },
    {
        id: 'card-4',
        title: 'Create your own spooky pumpkins, cakepops, and more!',
        lastEdited: '15 Nov 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.4y2IWRL5ERzediiMHu7OowHaFj%26pid%3DApi&f=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(4),
        description: 'We share some ideas on Halloween treats',
    },
    {
        id: 'card-5',
        title: 'Everything I Do Is Replaced By Two',
        lastEdited: '9 Nov 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fawol.junkee.com%2Fwp-content%2Fuploads%2F2014%2F12%2Funnamed2.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(5),
        description: 'Jeremy Neale’s new single will be followed by an album in February 2020',
    },
    {
        id: 'card-6',
        title: 'Sharing our recipe for shoyu ramen',
        lastEdited: '19 Oct 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fangsarap.net%2Fwp-content%2Fuploads%2F2014%2F09%2FShoyu-Ramen-Wide.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(6),
        description: 'Get a load of yummy goodness in this famous Japanese noodle soup dish'
    },
    {
        id: 'card-7',
        title: 'How to prepare your garden for winter',
        lastEdited: '1 Oct 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ffthmb.tqn.com%2FZq8B2fhvJI2NzbEwhIag0Kkn0kc%3D%2F5126x3411%2Ffilters%3Afill(auto%2C1)%2Fyoung-woman-gardening-169060309-57686b0c3df78ca6e427a4b5.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(7),
        description: 'Living in the northern hemisphere? We’ve got you covered with how to make sure your garden is easy to manage once it gets out of the colder months.'
    },
    {
        id: 'card-8',
        title: 'Perfect that ring stack with 10% off 💍',
        lastEdited: '23 Sep 2019',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2F25%2F72%2F44%2F257244f2a498187bd8fba4de42b0b11e.jpg&f=1&nofb=1',
        href: 'https://cmds.campmon.com/',
        actions: iconCardActions(8),
        description: 'Elevate your outfit with any of the rings from our collection. With our package deals, you can save even more! All our jewellery is made with sterling silver 925.'
    },
];

const CardLayoutExample = () => (
    <CardLayout>
        <Card
            id="first"
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(1)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
        <Card
            id="second"
            title="Card no supp text"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(2)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            id="third"
            title="Cute dog 1009"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(3)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.wagwalkingweb.com%2Fmedia%2Farticles%2Fdog%2Fvaginal-prolapse%2Fvaginal-prolapse.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            isLoading={true}
            id="fourth"
            title="Where is my thumbnail it is empty get a default"
            subtitle="Last edited 20 Oct 2019"
            actions={genericCardActions(4)}
            thumbnailUrl=""
            href="https://cmds.campmon.com/"
        />
        <Card
            id="fifth"
            title="I have no thumbnail. leave me alone"
            subtitle="Last edited 14 Oct 2019"
            actions={genericCardActions(5)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="sixth"
            title="Just want more dogs"
            subtitle="Last edited 14 Sep 2019"
            actions={genericCardActions(6)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.AcmoJQ90otQQWdABrpJsBwHaE7%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/">
            ddddogs dogs dogs
        </Card>
        <Card
            id="seventh"
            title="more dogs PLEASE"
            subtitle="Last edited 11 Sep 2019"
            actions={genericCardActions(7)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            I am a cute dog. 100% folks
        </Card>
        <Card
            id="eighth"
            title="Any portrait images?"
            subtitle="Last edited 11 Sep 2019"
            actions={genericCardActions(8)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.5hgZAtTwHVDQXM1cvNs9vgHaHa%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            id="eighth"
            title="no menu no taco 🌮"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Kdcfg93JXy4O0lFC4s-AqwHaEh%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            id="ninth"
            title="starry starry night"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.1N3s9UqPcMu64_SyioI8MAHaE8%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/"
        />
        <Card
            id="ninth"
            title="Paint your palette blue and gray. Look out on a summer’s day. With eyes that know the darkness in my soul"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.1N3s9UqPcMu64_SyioI8MAHaE8%26pid%3DApi&f=1"
            href="https://cmds.campmon.com/"
        />
    </CardLayout>
);

const CardAllOptions = () => (
    <Card
        id="first"
        title="This is very much a Box in disguise with a dog thumbnail"
        titleIcon={<ABTestIcon />}
        subtitle="Last edited 21 Oct 2019"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/">
        Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
    </Card>
);

const CardTitleIcon = () => (
    <Card
        id="first"
        title="Welcome to 2020’s work from home club"
        titleIcon={<ABTestIcon />}
        subtitle="Last edited 21 Oct 2019"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardMultipleTitleIcon = () => (
    <Card
        id="first"
        title="Welcome to this year’s work from home club hello hi"
        aboveTitleSlot={
            <div style={{ position: 'absolute', zIndex: 1}}>
                <Tooltip
                    id="title-icon"
                    position="right-middle"
                >
                    <div style={{height: '2rem', width: '2rem'}}></div>
                    <div>Campaign is hidden from client view and website archive.</div>
                </Tooltip>
            </div>
        }
        titleIcon={
            <div className="cmds-g-layout-vertical-center">
                <span style={{marginRight: '0.5rem'}}>
                    <PreviewIcon />
                </span>
                <ABTestIcon />
            </div>
        }
        subtitle="Last edited 26 March 2020"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.I48WznYshZWNPbnELXmp-QHaE8%26pid%3DApi&f=1"
        href="https://cmds.campmon.com/"
    />
);

const CardNoSuppText = () => (
    <Card
        id="second"
        title="Card no supp text"
        subtitle="Last edited 21 Oct 2019"
        actions={genericCardActions(1)}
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
        actions={genericCardActions(1)}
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
        actions={genericCardActions(1)}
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
            actions={genericCardActions(1)}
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
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardNoThumbnail = () => (
    <Card
        id="fifth"
        title="I have no thumbnail. leave me alone"
        subtitle="Last edited 14 Oct 2019"
        actions={genericCardActions(1)}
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
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardTruncatedTitle = () => (
    <CardLayout>
        <Card
            id="spook-1"
            title="Spooky pumpkin patterns to try this Halloween season"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.Bd0AWNGvO1rD8RiRI62hvwHaE9%26pid%3DApi&f=1"
            actions={genericCardActions(1)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-2"
            title="Are you afraid of the dark? Do you like pumpkins? Take this quiz and find out!"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fmedia.beam.usnews.com%2Fe1%2Feb%2F990c715d4ab6a0aa4b42efa45704%2F161004-halloweenpumpkins-stock.jpg&f=1&nofb=1"
            actions={genericCardActions(2)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-3"
            title="How to get the best treats this trick-or-treat season, guaranteed"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.A71xI-jINUfZ6ybzifFcjgHaEo%26pid%3DApi&f=1"
            actions={genericCardActions(3)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-4"
            title="Don’t miss Disneyland Halloween celebrations"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.mjCaCIPeEPjc7UnZklK4MAHaEE%26pid%3DApi&f=1"
            actions={genericCardActions(4)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-5"
            title="Spooky sights, create your own spooky pumpkins and cakepops, and more!"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.CSYI9NiA9Caj2h1aKtvXswHaER%26pid%3DApi&f=1"
            actions={genericCardActions(5)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-6"
            title="Our top 10 Halloween movies to watch this year"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.ObSWJrpQqIvn_xkFz7toOAHaNK%26pid%3DApi&f=1"
            actions={genericCardActions(6)}
            href="https://cmds.campmon.com/"
        />
    </CardLayout>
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
        actions={iconCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Ffirst-avenue.com%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fevents%2FNeon-Trees-Pop-Psychology.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/">
        There’s a part in me that belongs, I’m feeling it coming, it’s gone. I’ll always know there’s a part that won’t
        let go, and you tell me that it’s wrong and I should be moving on
    </Card>
);

interface SelectableCardState {
    selectedCards: string[];
}

class SelectableCards extends Component<{}, SelectableCardState> {
    constructor(props) {
        super(props);

        this.state = {
            selectedCards: [],
        };
    }

    onSelectChange = (cardId: string) => {
        const {selectedCards} = this.state;
        const isSelected = selectedCards.includes(cardId);

        this.setState({
            selectedCards: isSelected
                ? selectedCards.filter(id => id !== cardId)
                : [cardId, ...selectedCards]
        });
    }

    render() {
        const {selectedCards} = this.state;

        return (
            <CardLayout>
                {multipleCards.map((card: any, index: number) => {
                    return (
                        <Card
                            id={card.id}
                            title={card.title}
                            subtitle={`Last edited ${card.lastEdited}`}
                            actions={card.actions}
                            thumbnailUrl={card.thumbnailUrl}
                            href={card.href}
                            isLoading={card.isLoading}
                            isSelectable={true}
                            isSelectableVisible={selectedCards.length >= 1 ? true : undefined}
                            isSelected={selectedCards.includes(card.id)}
                            isActionsHidden={selectedCards.length > 0}
                            onSelect={() => this.onSelectChange(card.id)}
                            label={card.title}
                        >
                            {card.description}
                        </Card>
                    );
                })}
            </CardLayout>
        );
    }
}

const MultipleSelectableCards = () => (
    <SelectableCards />
);

const designSpamTestData = [
    {
        id: 'one',
        title: 'Outlook 2016',
        subtitle: 'Windows 7',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.emailonacid.com%2Fimages%2Fblog_images%2Findustrynews%2F2015%2Foutlookmigration%2Foutlookmigration1.jpg&f=1&nofb=1',
        isFavoriteEnabled: true,
        actions: [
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
        ],
    },
    {
        id: 'two',
        title: 'Outlook.com',
        subtitle: 'Windows 7',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: '',
        isFavoriteEnabled: true,
        isLoading: true,
    },
    {
        id: 'three',
        title: 'Gmail',
        subtitle: 'Windows 7',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: '',
        isFavoriteEnabled: true,
        isLoading: true,
    },
    {
        id: 'four',
        title: 'iPhone X',
        subtitle: 'iOS 12',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: 'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Freallygoodemails.com%2Fwp-content%2Fuploads%2F2014%2F04%2FEmail-Newsletter-Design-from-Campaign-Monitor_Mobile.jpg&f=1&nofb=1',
        isFavoriteEnabled: true,
    },
    {
        id: 'five',
        title: 'iPhone 11',
        subtitle: 'iOS 12',
        href: 'https://cmds.campmon.com/',
        thumbnailSlot: <p>Could not load results</p>,
        isFavoriteEnabled: true,
    },
    {
        id: 'six',
        title: 'Pixel Gmail',
        subtitle: 'Android 8',
        href: 'https://cmds.campmon.com/',
        thumbnailUrl: '',
        isFavoriteEnabled: true,
        isLoading: true,
    }
];

interface FavoriteCardsState {
    favoritedCards: string[];
    selectedCards?: string[];
}

class FavoriteCards extends Component<{}, FavoriteCardsState> {
    constructor(props) {
        super(props);

        this.state = {
            favoritedCards: [],
        };
    }

    onFavoriteChange = (cardId: string) => {
        const {favoritedCards} = this.state;
        const isCardFavorited = favoritedCards.includes(cardId);

        this.setState({
            favoritedCards: isCardFavorited
                ? favoritedCards.filter(id => id !== cardId)
                : [cardId, ...favoritedCards]
        });
    }

    render() {
        const {favoritedCards} = this.state;

        return (
            <CardLayout>
                {designSpamTestData.map(item => {
                    return (
                        <Card
                            id={item.id}
                            title={item.title}
                            subtitle={item.subtitle}
                            href={item.href}
                            thumbnailUrl={item.thumbnailUrl}
                            isFavoriteEnabled={item.isFavoriteEnabled}
                            isFavorited={favoritedCards.includes(item.id)}
                            onFavorite={() => this.onFavoriteChange(item.id)}
                            isLoading={item.isLoading}
                            thumbnailSlot={item.thumbnailSlot}
                            actions={item.actions}
                        />
                    );
                })}
            </CardLayout>
        );
    }
}

const DesignSpamTest = () => (
    <FavoriteCards />
);

class FavoriteSelectableCardsExample extends Component<{}, FavoriteCardsState> {
    constructor(props) {
        super(props);

        this.state = {
            favoritedCards: [],
            selectedCards: [],
        };
    }

    onFavoriteChange = (cardId: string) => {
        const {favoritedCards} = this.state;
        const isCardFavorited = favoritedCards.includes(cardId);

        this.setState({
            favoritedCards: isCardFavorited
                ? favoritedCards.filter(id => id !== cardId)
                : [cardId, ...favoritedCards]
        });
    }

    onSelectChange = (cardId: string) => {
        const {selectedCards} = this.state;
        const isCardSelected = selectedCards.includes(cardId);

        this.setState({
            selectedCards: isCardSelected
                ? selectedCards.filter(id => id !== cardId)
                : [cardId, ...selectedCards]
        });
    }

    render() {
        const {favoritedCards, selectedCards} = this.state;

        return (
            <CardLayout>
                {designSpamTestData.map(item => {
                    return (
                        <Card
                            id={item.id}
                            title={item.title}
                            subtitle={item.subtitle}
                            href={item.href}
                            thumbnailUrl={item.thumbnailUrl}
                            isFavoriteEnabled={item.isFavoriteEnabled}
                            isFavorited={favoritedCards.includes(item.id)}
                            onFavorite={() => this.onFavoriteChange(item.id)}
                            isSelectable={true}
                            isSelectableVisible={selectedCards.length >= 1 ? true : undefined}
                            isSelected={selectedCards.includes(item.id)}
                            isActionsHidden={selectedCards.length > 0}
                            onSelect={() => this.onSelectChange(item.id)}
                            isLoading={item.isLoading}
                            thumbnailSlot={item.thumbnailSlot}
                            actions={item.actions}
                        />
                    );
                })}
            </CardLayout>
        );
    }
}

const FavoriteSelectableCards = () => (
    <FavoriteSelectableCardsExample />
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
            actions={genericCardActions(1)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        >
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
            actions={genericCardActions(1)}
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
            actions={genericCardActions(1)}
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
        name: 'Default',
        category: 'Card layout',
        component: CardLayoutExample,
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
        name: 'Single title icon',
        category: 'Title icon',
        component: CardTitleIcon,
    },
    {
        name: 'Multiple title icons',
        category: 'Title icon',
        component: CardMultipleTitleIcon,
    },
    {
        name: 'Design and spam test',
        category: 'Favorite',
        component: DesignSpamTest,
    },
    {
        name: 'Favorite and selectable',
        category: 'Favorite',
        component: FavoriteSelectableCards,
    }
];

export {examples};
