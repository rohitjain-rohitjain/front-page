// ------------------------------------------------------------------
// Built-in catalogue of sources. Switch them on or off from the
// Sources button on the page; you don't need to edit this file.
//
// Each source:  id, name, short label, category, region, paid?, feeds
// Each feed:    [url, section]   (sections: see SECTIONS below)
// "Google News" feeds are used where a publisher has no public RSS.
// They give headlines and links but no pictures.
// ------------------------------------------------------------------

const SECTIONS = ['Top', 'Markets', 'Business', 'Economy', 'World', 'India', 'Opinion', 'Tech', 'Policy', 'Law'];

// Google News search feed: works for any site or keyword
const gn = q => 'https://news.google.com/rss/search?q=' + encodeURIComponent(q + ' when:3d') + '&hl=en-IN&gl=IN&ceid=IN:en';

const DEFAULT_ENABLED = ['ft', 'bbg', 'nyt', 'wsj', 'mint', 'ie', 'lm'];

const CATALOG = [
  // ---------------- Global business & finance ----------------
  { id: 'ft', name: 'Financial Times', short: 'FT', color: '#b8325a', cat: 'Global business', paid: true, feeds: [
    ['https://www.ft.com/rss/home', 'Top'], ['https://www.ft.com/markets?format=rss', 'Markets'],
    ['https://www.ft.com/companies?format=rss', 'Business'], { url: 'https://www.ft.com/world?format=rss', section: 'World', enabled: false },
    { url: 'https://www.ft.com/world/asia-pacific/india?format=rss', section: 'India', enabled: false },
    { url: 'https://www.ft.com/opinion?format=rss', section: 'Opinion', enabled: false }] },
  { id: 'bbg', name: 'Bloomberg', short: 'BBG', color: '#6a4de0', cat: 'Global business', paid: true, feeds: [
    ['https://www.bloomberg.com/feeds/news.rss', 'Top'], ['https://www.bloomberg.com/feeds/markets/news.rss', 'Markets'],
    ['https://www.bloomberg.com/feeds/economics/news.rss', 'Economy'], ['https://www.bloomberg.com/feeds/industries/news.rss', 'Business'],
    { url: 'https://www.bloomberg.com/feeds/technology/news.rss', section: 'Tech', enabled: false },
    { url: 'https://www.bloomberg.com/feeds/politics/news.rss', section: 'Policy', enabled: false },
    { url: 'https://www.bloomberg.com/feeds/bview/news.rss', section: 'Opinion', enabled: false }] },
  { id: 'wsj', name: 'The Wall Street Journal', short: 'WSJ', color: '#9a7a22', cat: 'Global business', paid: true, feeds: [
    ['https://feeds.content.dowjones.io/public/rss/RSSMarketsMain', 'Markets'], ['https://feeds.content.dowjones.io/public/rss/WSJcomUSBusiness', 'Business'],
    ['https://feeds.content.dowjones.io/public/rss/RSSWorldNews', 'World'], ['https://feeds.content.dowjones.io/public/rss/RSSWSJD', 'Tech'],
    ['https://feeds.content.dowjones.io/public/rss/RSSOpinion', 'Opinion']] },
  { id: 'economist', name: 'The Economist', short: 'Econ', color: '#d7262e', cat: 'Global business', paid: true, feeds: [
    ['https://www.economist.com/latest/rss.xml', 'Top'], ['https://www.economist.com/finance-and-economics/rss.xml', 'Economy'],
    ['https://www.economist.com/business/rss.xml', 'Business'], ['https://www.economist.com/leaders/rss.xml', 'Opinion'],
    ['https://www.economist.com/asia/rss.xml', 'World']] },
  { id: 'reuters', name: 'Reuters', short: 'RTRS', color: '#f26a21', cat: 'Global business', feeds: [
    [gn('site:reuters.com/business'), 'Business'], [gn('site:reuters.com/markets'), 'Markets'], [gn('site:reuters.com/world'), 'World']] },
  { id: 'cnbc', name: 'CNBC', short: 'CNBC', cat: 'Global business', feeds: [
    ['https://www.cnbc.com/id/100003114/device/rss/rss.html', 'Top'], ['https://www.cnbc.com/id/10001147/device/rss/rss.html', 'Business'],
    ['https://www.cnbc.com/id/20910258/device/rss/rss.html', 'Economy'], ['https://www.cnbc.com/id/10000664/device/rss/rss.html', 'Markets']] },
  { id: 'marketwatch', name: 'MarketWatch', short: 'MW', cat: 'Global business', feeds: [
    ['https://feeds.content.dowjones.io/public/rss/mw_topstories', 'Top'], ['https://feeds.content.dowjones.io/public/rss/mw_marketpulse', 'Markets']] },
  { id: 'barrons', name: "Barron's", short: 'Barr', cat: 'Global business', paid: true, feeds: [[gn('site:barrons.com'), 'Markets']] },
  { id: 'fortune', name: 'Fortune', short: 'Frtn', cat: 'Global business', feeds: [['https://fortune.com/feed/', 'Business']] },
  { id: 'forbes', name: 'Forbes', short: 'Forbes', cat: 'Global business', feeds: [
    ['https://www.forbes.com/business/feed/', 'Business'], ['https://www.forbes.com/money/feed/', 'Markets']] },
  { id: 'bi', name: 'Business Insider', short: 'BI', cat: 'Global business', feeds: [['https://feeds.businessinsider.com/custom/all', 'Business']] },
  { id: 'axios', name: 'Axios', short: 'Axios', cat: 'Global business', feeds: [['https://api.axios.com/feed/', 'Top']] },
  { id: 'hbr', name: 'Harvard Business Review', short: 'HBR', cat: 'Global business', paid: true, feeds: [['http://feeds.hbr.org/harvardbusiness', 'Business']] },
  { id: 'fp_ca', name: 'Financial Post', short: 'FinP', cat: 'Global business', feeds: [['https://financialpost.com/feed', 'Business']] },
  { id: 'theinformation', name: 'The Information', short: 'Info', cat: 'Global business', paid: true, feeds: [[gn('site:theinformation.com'), 'Tech']] },
  { id: 'semafor', name: 'Semafor', short: 'Smfr', cat: 'Global business', feeds: [[gn('site:semafor.com'), 'Top']] },

  // ---------------- India: business & news ----------------
  { id: 'mint', name: 'Mint', short: 'Mint', color: '#e07a1f', cat: 'India', paid: true, feeds: [
    ['https://www.livemint.com/rss/news', 'Top'], ['https://www.livemint.com/rss/markets', 'Markets'],
    ['https://www.livemint.com/rss/companies', 'Business'], ['https://www.livemint.com/rss/economy', 'Economy'],
    ['https://www.livemint.com/rss/opinion', 'Opinion']] },
  { id: 'ie', name: 'The Indian Express', short: 'IE', color: '#c23b2e', cat: 'India', paid: true, feeds: [
    ['https://indianexpress.com/feed/', 'Top'], ['https://indianexpress.com/section/business/feed/', 'Business'],
    ['https://indianexpress.com/section/india/feed/', 'India'], ['https://indianexpress.com/section/explained/feed/', 'India'],
    ['https://indianexpress.com/section/opinion/feed/', 'Opinion']] },
  { id: 'et', name: 'The Economic Times', short: 'ET', cat: 'India', paid: true, feeds: [
    ['https://economictimes.indiatimes.com/rssfeedstopstories.cms', 'Top'], ['https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms', 'Markets'],
    ['https://economictimes.indiatimes.com/industry/rssfeeds/13352306.cms', 'Business'], ['https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms', 'Economy'],
    ['https://economictimes.indiatimes.com/opinion/rssfeeds/897228639.cms', 'Opinion']] },
  { id: 'bs', name: 'Business Standard', short: 'BS', cat: 'India', paid: true, feeds: [
    ['https://www.business-standard.com/rss/home_page_top_stories.rss', 'Top'], ['https://www.business-standard.com/rss/markets-106.rss', 'Markets'],
    ['https://www.business-standard.com/rss/companies-101.rss', 'Business'], ['https://www.business-standard.com/rss/economy-102.rss', 'Economy'],
    ['https://www.business-standard.com/rss/opinion-105.rss', 'Opinion']] },
  { id: 'mc', name: 'Moneycontrol', short: 'MC', cat: 'India', paid: true, feeds: [
    ['https://www.moneycontrol.com/rss/latestnews.xml', 'Top'], ['https://www.moneycontrol.com/rss/marketreports.xml', 'Markets'],
    ['https://www.moneycontrol.com/rss/business.xml', 'Business'], ['https://www.moneycontrol.com/rss/economy.xml', 'Economy']] },
  { id: 'fe', name: 'Financial Express', short: 'FE', cat: 'India', feeds: [
    ['https://www.financialexpress.com/feed/', 'Top'], ['https://www.financialexpress.com/market/feed/', 'Markets'],
    ['https://www.financialexpress.com/business/feed/', 'Business'], ['https://www.financialexpress.com/economy/feed/', 'Economy'],
    ['https://www.financialexpress.com/opinion/feed/', 'Opinion']] },
  { id: 'hbl', name: 'The Hindu BusinessLine', short: 'HBL', cat: 'India', paid: true, feeds: [
    ['https://www.thehindubusinessline.com/feeder/default.rss', 'Top'], ['https://www.thehindubusinessline.com/markets/feeder/default.rss', 'Markets'],
    ['https://www.thehindubusinessline.com/economy/feeder/default.rss', 'Economy'], ['https://www.thehindubusinessline.com/opinion/feeder/default.rss', 'Opinion']] },
  { id: 'hindu', name: 'The Hindu', short: 'Hindu', cat: 'India', paid: true, feeds: [
    ['https://www.thehindu.com/news/national/feeder/default.rss', 'India'], ['https://www.thehindu.com/business/feeder/default.rss', 'Business'],
    ['https://www.thehindu.com/opinion/feeder/default.rss', 'Opinion']] },
  { id: 'ht', name: 'Hindustan Times', short: 'HT', cat: 'India', feeds: [
    ['https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml', 'India'], ['https://www.hindustantimes.com/feeds/rss/business/rssfeed.xml', 'Business'],
    ['https://www.hindustantimes.com/feeds/rss/opinion/rssfeed.xml', 'Opinion']] },
  { id: 'toi', name: 'The Times of India', short: 'TOI', cat: 'India', feeds: [
    ['https://timesofindia.indiatimes.com/rssfeedstopstories.cms', 'Top'], ['https://timesofindia.indiatimes.com/rssfeeds/1898055.cms', 'Business'],
    ['https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms', 'India']] },
  { id: 'ndtvprofit', name: 'NDTV Profit', short: 'NDTVP', cat: 'India', feeds: [[gn('site:ndtvprofit.com'), 'Markets']] },
  { id: 'cnbctv18', name: 'CNBC-TV18', short: 'TV18', cat: 'India', feeds: [[gn('site:cnbctv18.com'), 'Markets']] },
  { id: 'theprint', name: 'ThePrint', short: 'Print', cat: 'India', feeds: [['https://theprint.in/feed/', 'India']] },
  { id: 'scroll', name: 'Scroll.in', short: 'Scroll', cat: 'India', feeds: [['https://feeds.feedburner.com/ScrollinArticles.rss', 'India']] },
  { id: 'thewire', name: 'The Wire', short: 'Wire', cat: 'India', feeds: [['https://thewire.in/rss', 'India']] },
  { id: 'theken', name: 'The Ken', short: 'Ken', cat: 'India', paid: true, feeds: [[gn('site:the-ken.com'), 'Business']] },
  { id: 'morningcontext', name: 'The Morning Context', short: 'TMC', cat: 'India', paid: true, feeds: [[gn('site:themorningcontext.com'), 'Business']] },
  { id: 'moneylife', name: 'Moneylife', short: 'MLife', cat: 'India', feeds: [[gn('site:moneylife.in'), 'Markets']] },
  { id: 'inc42', name: 'Inc42', short: 'Inc42', cat: 'India', feeds: [['https://inc42.com/feed/', 'Tech']] },
  { id: 'entrackr', name: 'Entrackr', short: 'Entr', cat: 'India', feeds: [['https://entrackr.com/feed/', 'Tech']] },
  { id: 'yourstory', name: 'YourStory', short: 'YS', cat: 'India', feeds: [[gn('site:yourstory.com'), 'Tech']] },
  { id: 'dh', name: 'Deccan Herald', short: 'DH', cat: 'India', feeds: [[gn('site:deccanherald.com'), 'India']] },

  // ---------------- World news ----------------
  { id: 'nyt', name: 'The New York Times', short: 'NYT', color: '#2b6f9c', cat: 'World news', paid: true, feeds: [
    ['https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml', 'Top'], ['https://rss.nytimes.com/services/xml/rss/nyt/Business.xml', 'Business'],
    ['https://rss.nytimes.com/services/xml/rss/nyt/Dealbook.xml', 'Markets'], ['https://rss.nytimes.com/services/xml/rss/nyt/World.xml', 'World'],
    ['https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml', 'Tech'], ['https://rss.nytimes.com/services/xml/rss/nyt/Opinion.xml', 'Opinion']] },
  { id: 'wapo', name: 'The Washington Post', short: 'WaPo', cat: 'World news', paid: true, feeds: [
    ['https://feeds.washingtonpost.com/rss/business', 'Business'], ['https://feeds.washingtonpost.com/rss/world', 'World'],
    ['https://feeds.washingtonpost.com/rss/politics', 'Policy'], ['https://feeds.washingtonpost.com/rss/opinions', 'Opinion']] },
  { id: 'guardian', name: 'The Guardian', short: 'Grdn', cat: 'World news', feeds: [
    ['https://www.theguardian.com/business/rss', 'Business'], ['https://www.theguardian.com/world/rss', 'World'],
    ['https://www.theguardian.com/technology/rss', 'Tech'], ['https://www.theguardian.com/commentisfree/rss', 'Opinion']] },
  { id: 'bbc', name: 'BBC News', short: 'BBC', cat: 'World news', feeds: [
    ['https://feeds.bbci.co.uk/news/rss.xml', 'Top'], ['https://feeds.bbci.co.uk/news/business/rss.xml', 'Business'],
    ['https://feeds.bbci.co.uk/news/world/rss.xml', 'World'], ['https://feeds.bbci.co.uk/news/world/asia/india/rss.xml', 'India'],
    ['https://feeds.bbci.co.uk/news/technology/rss.xml', 'Tech']] },
  { id: 'ap', name: 'Associated Press', short: 'AP', cat: 'World news', feeds: [[gn('site:apnews.com'), 'World']] },
  { id: 'aljazeera', name: 'Al Jazeera', short: 'AJ', cat: 'World news', feeds: [['https://www.aljazeera.com/xml/rss/all.xml', 'World']] },
  { id: 'npr', name: 'NPR', short: 'NPR', cat: 'World news', feeds: [
    ['https://feeds.npr.org/1001/rss.xml', 'Top'], ['https://feeds.npr.org/1006/rss.xml', 'Business']] },
  { id: 'telegraph', name: 'The Telegraph', short: 'Tgph', cat: 'World news', paid: true, feeds: [
    ['https://www.telegraph.co.uk/business/rss.xml', 'Business'], ['https://www.telegraph.co.uk/news/rss.xml', 'Top']] },
  { id: 'independent', name: 'The Independent', short: 'Indy', cat: 'World news', feeds: [['https://www.independent.co.uk/news/business/rss', 'Business']] },
  { id: 'atlantic', name: 'The Atlantic', short: 'Atl', cat: 'World news', paid: true, feeds: [['https://www.theatlantic.com/feed/all/', 'Opinion']] },
  { id: 'newyorker', name: 'The New Yorker', short: 'NYer', cat: 'World news', paid: true, feeds: [['https://www.newyorker.com/feed/everything', 'Opinion']] },
  { id: 'politico', name: 'Politico', short: 'Pol', cat: 'World news', feeds: [['https://rss.politico.com/politics-news.xml', 'Policy']] },

  // ---------------- Europe ----------------
  { id: 'lm', name: 'Le Monde', short: 'LM', color: '#2f7d55', cat: 'Europe', paid: true, feeds: [
    ['https://www.lemonde.fr/en/rss/une.xml', 'Top'], ['https://www.lemonde.fr/en/international/rss_full.xml', 'World'],
    ['https://www.lemonde.fr/en/economy/rss_full.xml', 'Economy'], ['https://www.lemonde.fr/en/opinion/rss_full.xml', 'Opinion'],
    { url: 'https://www.lemonde.fr/rss/une.xml', section: 'Top', enabled: false, note: 'French edition' },
    { url: 'https://www.lemonde.fr/economie/rss_full.xml', section: 'Economy', enabled: false, note: 'French edition' }] },
  { id: 'lesechos', name: 'Les Echos', short: 'Echos', cat: 'Europe', paid: true, feeds: [['https://syndication.lesechos.fr/rss/rss_une.xml', 'Business']] },
  { id: 'spiegel', name: 'Der Spiegel International', short: 'Spgl', cat: 'Europe', feeds: [['https://www.spiegel.de/international/index.rss', 'World']] },
  { id: 'dw', name: 'Deutsche Welle', short: 'DW', cat: 'Europe', feeds: [['https://rss.dw.com/rdf/rss-en-all', 'World']] },
  { id: 'elpais', name: 'El País (English)', short: 'País', cat: 'Europe', feeds: [['https://feeds.elpais.com/mrss-s/pages/ep/site/english.elpais.com/portada', 'World']] },
  { id: 'politicoeu', name: 'Politico Europe', short: 'PolEU', cat: 'Europe', feeds: [['https://www.politico.eu/feed/', 'Policy']] },
  { id: 'handelsblatt', name: 'Handelsblatt', short: 'HB', cat: 'Europe', paid: true, feeds: [[gn('site:handelsblatt.com'), 'Business']] },

  // ---------------- Asia-Pacific & Middle East ----------------
  { id: 'nikkei', name: 'Nikkei Asia', short: 'Nikkei', cat: 'Asia-Pacific', paid: true, feeds: [['https://asia.nikkei.com/rss/feed/nar', 'World']] },
  { id: 'scmp', name: 'South China Morning Post', short: 'SCMP', cat: 'Asia-Pacific', paid: true, feeds: [['https://www.scmp.com/rss/91/feed', 'Business']] },
  { id: 'caixin', name: 'Caixin Global', short: 'Caixin', cat: 'Asia-Pacific', paid: true, feeds: [[gn('site:caixinglobal.com'), 'Business']] },
  { id: 'straitstimes', name: 'The Straits Times', short: 'ST', cat: 'Asia-Pacific', paid: true, feeds: [['https://www.straitstimes.com/news/business/rss.xml', 'Business']] },
  { id: 'japantimes', name: 'The Japan Times', short: 'JT', cat: 'Asia-Pacific', feeds: [['https://www.japantimes.co.jp/feed/', 'World']] },
  { id: 'smh', name: 'Sydney Morning Herald', short: 'SMH', cat: 'Asia-Pacific', feeds: [['https://www.smh.com.au/rss/business.xml', 'Business']] },
  { id: 'afr', name: 'Australian Financial Review', short: 'AFR', cat: 'Asia-Pacific', paid: true, feeds: [[gn('site:afr.com'), 'Business']] },
  { id: 'diplomat', name: 'The Diplomat', short: 'Dipl', cat: 'Asia-Pacific', feeds: [['https://thediplomat.com/feed/', 'World']] },
  { id: 'gulfnews', name: 'Gulf News', short: 'Gulf', cat: 'Asia-Pacific', feeds: [[gn('site:gulfnews.com business'), 'Business']] },

  // ---------------- Tech ----------------
  { id: 'techcrunch', name: 'TechCrunch', short: 'TC', cat: 'Tech', feeds: [['https://techcrunch.com/feed/', 'Tech']] },
  { id: 'verge', name: 'The Verge', short: 'Verge', cat: 'Tech', feeds: [['https://www.theverge.com/rss/index.xml', 'Tech']] },
  { id: 'ars', name: 'Ars Technica', short: 'Ars', cat: 'Tech', feeds: [['https://feeds.arstechnica.com/arstechnica/index', 'Tech']] },
  { id: 'wired', name: 'Wired', short: 'Wired', cat: 'Tech', paid: true, feeds: [['https://www.wired.com/feed/rss', 'Tech']] },
  { id: 'mittr', name: 'MIT Technology Review', short: 'MITTR', cat: 'Tech', paid: true, feeds: [['https://www.technologyreview.com/feed/', 'Tech']] },
  { id: 'restofworld', name: 'Rest of World', short: 'RoW', cat: 'Tech', feeds: [['https://restofworld.org/feed/latest/', 'Tech']] },
  { id: 'stratechery', name: 'Stratechery', short: 'Strat', cat: 'Tech', paid: true, feeds: [['https://stratechery.com/feed/', 'Tech']] },
  { id: 'hn', name: 'Hacker News', short: 'HN', cat: 'Tech', feeds: [['https://news.ycombinator.com/rss', 'Tech']] },

  // ---------------- Policy & ideas ----------------
  { id: 'projsyn', name: 'Project Syndicate', short: 'PS', cat: 'Policy & ideas', paid: true, feeds: [['https://www.project-syndicate.org/rss', 'Opinion']] },
  { id: 'foreignaffairs', name: 'Foreign Affairs', short: 'FA', cat: 'Policy & ideas', paid: true, feeds: [['https://www.foreignaffairs.com/rss.xml', 'Policy']] },
  { id: 'foreignpolicy', name: 'Foreign Policy', short: 'FPol', cat: 'Policy & ideas', paid: true, feeds: [['https://foreignpolicy.com/feed/', 'Policy']] },
  { id: 'noahpinion', name: 'Noahpinion', short: 'Noah', cat: 'Policy & ideas', feeds: [['https://www.noahpinion.blog/feed', 'Opinion']] },

  // ---------------- Law & regulation (news) ----------------
  { id: 'livelaw', name: 'LiveLaw', short: 'LL', cat: 'Law & regulation', paid: true, feeds: [[gn('site:livelaw.in'), 'Law']] },
  { id: 'barandbench', name: 'Bar & Bench', short: 'B&B', cat: 'Law & regulation', feeds: [[gn('site:barandbench.com'), 'Law']] },
  { id: 'scobserver', name: 'Supreme Court Observer', short: 'SCO', cat: 'Law & regulation', feeds: [[gn('site:scobserver.in'), 'Law']] },
  { id: 'iapp', name: 'IAPP (privacy)', short: 'IAPP', cat: 'Law & regulation', feeds: [[gn('site:iapp.org'), 'Law']] },
  { id: 'lawfare', name: 'Lawfare', short: 'Lfare', cat: 'Law & regulation', feeds: [[gn('site:lawfaremedia.org'), 'Law']] },

  // ---------------- Regulators & central banks (official) ----------------
  { id: 'sebi', name: 'SEBI press releases & orders', short: 'SEBI', cat: 'Regulators', feeds: [['https://www.sebi.gov.in/sebirss.xml', 'Policy']] },
  { id: 'rbi', name: 'RBI press releases & notifications', short: 'RBI', cat: 'Regulators', feeds: [
    ['https://www.rbi.org.in/pressreleases_rss.xml', 'Policy'], ['https://www.rbi.org.in/notifications_rss.xml', 'Policy']] },
  { id: 'pib', name: 'PIB (Govt of India)', short: 'PIB', cat: 'Regulators', feeds: [[gn('site:pib.gov.in'), 'Policy']] },
  { id: 'sec', name: 'US SEC press releases', short: 'SEC', cat: 'Regulators', feeds: [['https://www.sec.gov/news/pressreleases.rss', 'Policy']] },
  { id: 'fed', name: 'US Federal Reserve', short: 'Fed', cat: 'Regulators', feeds: [['https://www.federalreserve.gov/feeds/press_all.xml', 'Policy']] },
  { id: 'ecb', name: 'European Central Bank', short: 'ECB', cat: 'Regulators', feeds: [['https://www.ecb.europa.eu/rss/press.html', 'Policy']] },
  { id: 'boe', name: 'Bank of England', short: 'BoE', cat: 'Regulators', feeds: [['https://www.bankofengland.co.uk/rss/news', 'Policy']] },

  // ---------------- PR & media industry ----------------
  { id: 'provoke', name: 'PRovoke Media', short: 'PRvk', cat: 'PR & media', feeds: [[gn('site:provokemedia.com'), 'Business']] },
  { id: 'prweek', name: 'PRWeek', short: 'PRWk', cat: 'PR & media', paid: true, feeds: [[gn('site:prweek.com'), 'Business']] },
  { id: 'e4m', name: 'exchange4media', short: 'e4m', cat: 'PR & media', feeds: [[gn('site:exchange4media.com'), 'Business']] },
  { id: 'afaqs', name: 'afaqs!', short: 'afaqs', cat: 'PR & media', feeds: [[gn('site:afaqs.com'), 'Business']] },
  { id: 'niemanlab', name: 'Nieman Lab', short: 'Nieman', cat: 'PR & media', feeds: [['https://www.niemanlab.org/feed/', 'Business']] },
  { id: 'pressgazette', name: 'Press Gazette', short: 'PrGz', cat: 'PR & media', feeds: [['https://pressgazette.co.uk/feed/', 'Business']] }
];

const CATEGORIES = ['Global business', 'India', 'World news', 'Europe', 'Asia-Pacific', 'Tech', 'Policy & ideas', 'Law & regulation', 'Regulators', 'PR & media'];
