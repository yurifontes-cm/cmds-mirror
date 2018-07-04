const config = {
    defaultPort: '9001',
    staticDirs: [
        {
            staticSource: '/js',
            staticDist: '/js',
        },
        {
            staticSource: '/css',
            staticDist: '/css',
        },
        {
            staticSource: '/img',
            staticDist: '/img',
        },
    ],
    proxyRoot: '/',
    routes: [
        {
            path: '/wat',
            // 'post, put, 'get'
            method: 'get',
            handler: (req, res) => {
                res.send('Hello from A!');
            },
        },
    ],
    setups: [
        {
            id: 'one',
            port: '5105',
            url: '',
            cookie: 'CMLoginv7=',
            replacements: [
                {
                    target: /https?:\/\/(css|js).deploycreatesend.com|https?:\/\/(css|js).createsend1.com/gi,
                    replacement: '',
                },
            ],
        },
    ],
};

module.exports = config;
