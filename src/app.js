const compression = require('compression');
const cors = require('cors');
const express = require('express');
const cookieParser = require('cookie-parser');
// const helmet = require('helmet');
const passport = require('passport');
const xss = require('xss-clean');
const config = require('./config/config');
const morgan = require('./config/morgan');
const { jwtStrategy } = require('./config/passport');
const { errorConverter, errorHandler } = require('./middlewares/error');
const { authLimiter } = require('./middlewares/rateLimiter');
const routes = require('./routes/v1/index');
const ApiError = require('./utils/ApiError');
const { status: httpStatus } = require('http-status');

const app = express();

if (config.env !== 'test') {
  app.use(morgan.successHandler);
  app.use(morgan.errorHandler);
}

// set security HTTP headers
// app.use(helmet());

// parse json request body
app.use(express.json());

// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// sanitize request data
app.use(
  xss(
    {
      whiteList: {
        // Allow these HTML tags
        a: ['href', 'title', 'target', 'rel'],
        abbr: ['title'],
        address: [],
        area: ['shape', 'coords', 'href', 'alt'],
        article: [],
        aside: [],
        audio: ['autoplay', 'controls', 'loop', 'muted', 'preload', 'src'],
        b: [],
        bdi: ['dir'],
        bdo: ['dir'],
        blockquote: ['cite'],
        br: [],
        caption: [],
        cite: [],
        code: [],
        col: ['span', 'width'],
        colgroup: ['span', 'width'],
        data: ['value'],
        dd: [],
        del: ['cite', 'datetime'],
        details: ['open'],
        dl: [],
        dt: [],
        em: [],
        figcaption: [],
        figure: [],
        footer: [],
        h1: [],
        h2: [],
        h3: [],
        h4: [],
        h5: [],
        h6: [],
        header: [],
        hgroup: [],
        hr: [],
        i: [],
        img: ['src', 'alt', 'title', 'width', 'height'],
        ins: ['cite', 'datetime'],
        kbd: [],
        li: [],
        mark: [],
        nav: [],
        ol: [],
        pre: [],
        q: ['cite'],
        rp: [],
        rt: [],
        ruby: [],
        s: [],
        samp: [],
        section: [],
        small: [],
        strong: [],
        sub: [],
        sup: [],
        table: ['width', 'border', 'align', 'valign'],
        tbody: [],
        td: ['width', 'rowspan', 'colspan', 'align', 'valign'],
        tfoot: [],
        th: ['width', 'rowspan', 'colspan', 'align', 'valign'],
        thead: [],
        time: ['datetime'],
        tr: ['rowspan', 'align', 'valign'],
        u: [],
        ul: [],
        video: ['autoplay', 'controls', 'loop', 'muted', 'preload', 'src', 'height', 'width'],
        // Allow Quill-specific classes and styles
        span: ['class', 'style'],
        p: ['class', 'style'],
        div: ['class', 'style'],
        // Allow iframe for embedded content (be cautious with this)
        iframe: ['src', 'width', 'height', 'frameborder', 'allowfullscreen'],
      },
      // Allow these CSS properties
      css: {
        whiteList: {
          color: true,
          'background-color': true,
          textAlign: true,
          'text-align': true,
          fontWeight: true,
          'font-weight': true,
          fontStyle: true,
          'font-style': true,
          textDecoration: true,
          'text-decoration': true,
          fontSize: true,
          'font-size': true,
          fontFamily: true,
          'font-family': true,
          lineHeight: true,
          'line-height': true,
          margin: true,
          padding: true,
          width: true,
          height: true,
          float: true,
          display: true,
        },
      },
      // Custom handler for specific tags
      onTag: (tag, html, options) => {
        // Handle iframe tags specifically
        if (tag === 'iframe') {
          // Only allow iframes from trusted sources
          const srcMatch = html.match(/src="([^"]*)"/);
          if (srcMatch && srcMatch[1]) {
            const src = srcMatch[1];
            const allowedDomains = ['youtube.com', 'youtu.be', 'vimeo.com', 'player.vimeo.com', 'w.soundcloud.com'];

            const isAllowed = allowedDomains.some((domain) => src.includes(domain));
            if (!isAllowed) {
              return ''; // Remove iframe if not from allowed domain
            }
          }
        }
        return html;
      },
      // Strip comment tags
      stripIgnoreTagBody: ['script', 'style', 'textarea', 'pre', 'code'],
    },
    {
      skipHtml: true,
    },
  ),
);

// gzip compression
app.use(compression());

// enable cors
app.use(
  cors({
    origin: ['http://localhost:5173'],
    credentials: true, // Important for sessions
  }),
);
app.options('*', cors());

// jwt authentication
app.use(passport.initialize());
passport.use('jwt', jwtStrategy);

// limit repeated failed requests to auth endpoints
if (config.env === 'production') {
  app.use('/api/v1/auth', authLimiter);
}

// v1 api routes
app.use('/api/v1', routes);

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
  next(new ApiError(httpStatus.NOT_FOUND, 'Not found'));
});

// convert error to ApiError, if needed
app.use(errorConverter);

// handle error
app.use(errorHandler);

module.exports = app;
