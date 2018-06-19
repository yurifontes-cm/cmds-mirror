module.exports = {
    launch: {
        headless: process.env.HEADLESS !== 'false',
    },
    server: {
        command: 'npm run storybook',
        debug: true,
        port: 9091,
        launchTimeout: 50000,
    },
};
