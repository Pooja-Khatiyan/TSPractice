enum BROWSERS {
    EDGE = 'edge',
    CHROME = 'chrome',
    FIREFOX = 'firefox',
    SAFARI = 'safari'
}
console.log(BROWSERS.EDGE);

enum ENV {
    QA = 'qa',
    STAGING = 'staging',
    PROD = 'prod'
}

console.log(ENV.PROD);

export { ENV, BROWSERS };