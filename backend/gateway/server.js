const proxy = require('express-http-proxy');
const { jwtSecret: defaultJwtSecret } = require('../common/config/auth');
const createBaseApp = require('../common/createBaseApp');
const config = require('./config');
const { createLogger } = require('../common/config/logger');
const { errorHandler } = require('../common/middleware/errorHandler');
const { createAuthenticateToken, stripClientIdentity } = require('./identityMiddleware');
const { resolveGatewayPort } = require('./port');
const { normalizeDailyLearningPlanInput } = require('../common/utils/dailyLearningPlanInput');
const { AI1_PATH, createAi1ProxyInput, checkAi1ProxyInput, ai1ProxyOptions } = require('./ai1ProxyInput');
const { AI2_PATH, createAi2ProxyInput, checkAi2ProxyInput, ai2ProxyOptions } = require('./ai2ProxyInput');
const { AI3_PATH, createAi3ProxyInput, checkAi3ProxyInput, ai3ProxyOptions } = require('./ai3ProxyInput');

const logger = createLogger('api-gateway');
const DAILY_PLAN_PATH = /^\/api\/children\/[^/]+\/daily-learning-plans\/[^/]+\/?$/;
const DAILY_PLAN_INPUT_ERROR = Symbol('dailyPlanInputError');
const RECURRING_PATH = /^\/api\/recurring-task-(?:plans|plan-commands)(?=\/|$)/i;
const RECURRING_BODY = Symbol('recurringOriginalBody');
const COURSE_PATH = /^\/api\/mistakes\/[^/]+\/curriculum-mapping(?=\/|$)/i;
const COURSE_BODY = Symbol('curriculumOriginalBody');

const requireServiceHost = (serviceHosts, name) => {
  const value = serviceHosts && serviceHosts[name];
  if (!value) throw new Error(`Missing gateway service host: ${name}`);
  return value;
};

const resolveProxyPath = (prefix, url = '') => {
  if (url === '/') return prefix;
  if (url.startsWith('/?')) return `${prefix}${url.slice(1)}`;
  return `${prefix}${url}`;
};

const mountProtectedProxy = (app, prefix, serviceUrl, authenticateToken, proxyOptions = {}) => {
  app.use(prefix, authenticateToken, proxy(serviceUrl, {
    ...proxyOptions,
    proxyReqPathResolver: (req) => resolveProxyPath(prefix, req.url)
  }));
};

const createApp = ({
  serviceHosts = config.serviceHosts,
  jwtSecret = defaultJwtSecret,
  identitySecret = process.env.GATEWAY_IDENTITY_SECRET,
  rateLimitOptions = config.rateLimitOptions,
  enableLegacyDataProxy = Boolean(process.env.DATA_SERVICE_URL),
  appLogger = logger
} = {}) => {
  const userServiceUrl = requireServiceHost(serviceHosts, 'user');
  const dataServiceUrl = enableLegacyDataProxy
    ? requireServiceHost(serviceHosts, 'data')
    : null;
  const authenticateToken = createAuthenticateToken({ jwtSecret, identitySecret });
  const app = createBaseApp({
    serviceName: 'api-gateway',
    enableSessions: false,
    rateLimitOptions,
    beforeJsonBody: serviceHosts.homework ? [createAi1ProxyInput(), createAi2ProxyInput(), createAi3ProxyInput()] : undefined,
    beforeSanitize: serviceHosts.homework || serviceHosts.analytics ? (req, res, next) => {
      // Preserve command identity, including unknown keys for strict downstream rejection.
      // The ordinary JSON size limit, limiter and authentication remain in force.
      if (RECURRING_PATH.test(req.path)) req[RECURRING_BODY] = req.body === undefined ? undefined : JSON.parse(JSON.stringify(req.body));
      if (COURSE_PATH.test(req.path) && req.body !== undefined) req[COURSE_BODY] = JSON.parse(JSON.stringify(req.body));
      if (req.method === 'PUT' && DAILY_PLAN_PATH.test(req.path)) {
        try { normalizeDailyLearningPlanInput(req.body); } catch (cause) {
          // Preserve the original failure without bypassing the ordinary limiter or authentication.
          req[DAILY_PLAN_INPUT_ERROR] = cause;
        }
      }
      return next();
    } : undefined
  });
  app.locals = app.locals || {};
  app.locals.logger = appLogger;
  app.locals.authenticateToken = authenticateToken;

  app.use(stripClientIdentity);
  app.use('/api/auth', proxy(userServiceUrl, {
    proxyReqPathResolver: (req) => resolveProxyPath('/api/auth', req.url)
  }));

  if (serviceHosts.homework) {
    app.use(RECURRING_PATH, authenticateToken, (req, res, next) => {
      req.body = req[RECURRING_BODY]; next();
    }, proxy(serviceHosts.homework, { proxyReqPathResolver: req => req.originalUrl }));
    app.use(AI1_PATH, authenticateToken, checkAi1ProxyInput,
      proxy(serviceHosts.homework, ai1ProxyOptions));
    app.use(AI2_PATH, authenticateToken, checkAi2ProxyInput,
      proxy(serviceHosts.homework, ai2ProxyOptions));
    app.use(AI3_PATH, authenticateToken, checkAi3ProxyInput,
      proxy(serviceHosts.homework, ai3ProxyOptions));
    app.use(DAILY_PLAN_PATH, authenticateToken,
      (req, res, next) => next(req[DAILY_PLAN_INPUT_ERROR]),
      proxy(serviceHosts.homework, { proxyReqPathResolver: req => req.originalUrl }));
  }

  [
    '/api/users',
    '/api/students',
    '/api/families',
    '/api/children',
    '/api/parent-invitations'
  ].forEach((prefix) => {
    mountProtectedProxy(app, prefix, userServiceUrl, authenticateToken);
  });
  if (dataServiceUrl) {
    mountProtectedProxy(app, '/api/data', dataServiceUrl, authenticateToken);
  }

  if (serviceHosts.analytics) {
    app.use(COURSE_PATH, authenticateToken, (req, res, next) => {
      req.body = req[COURSE_BODY]; next();
    }, proxy(serviceHosts.analytics, { proxyReqPathResolver: req => req.originalUrl }));
    ['/api/analytics', '/api/mistakes', '/api/reports/weekly', '/api/curriculum/nodes'].forEach((prefix) => {
      mountProtectedProxy(app, prefix, serviceHosts.analytics, authenticateToken);
    });
  }
  if (serviceHosts.homework) {
    ['/api/homework', '/api/growth-tasks'].forEach((prefix) => {
      mountProtectedProxy(app, prefix, serviceHosts.homework, authenticateToken);
    });
  }
  if (serviceHosts.progress) {
    ['/api/progress', '/api/growth-logs', '/api/knowledge-points', '/api/rewards'].forEach((prefix) => {
      mountProtectedProxy(app, prefix, serviceHosts.progress, authenticateToken);
    });
  }
  if (serviceHosts.notification) {
    ['/api/notifications/family', '/api/notifications/settings'].forEach((prefix) => {
      mountProtectedProxy(app, prefix, serviceHosts.notification, authenticateToken);
    });
  }
  if (serviceHosts.resource) {
    app.use('/api/media/:mediaId/content', proxy(serviceHosts.resource, {
      proxyReqPathResolver: (req) => req.originalUrl
        || `/api/media/${req.params.mediaId}/content${req.url}`
    }));
    mountProtectedProxy(app, '/api/media', serviceHosts.resource, authenticateToken, {
      parseReqBody: false
    });
  }

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', service: 'api-gateway' });
  });
  app.use(errorHandler);
  return app;
};

const startServer = async ({
  app = createApp(),
  port,
  appLogger = logger
} = {}) => {
  const listenPort = port === undefined
    ? resolveGatewayPort({ env: process.env, configPort: config.port })
    : resolveGatewayPort({ env: { GATEWAY_PORT: port }, configPort: config.port });
  const server = await new Promise((resolve, reject) => {
    const listener = app.listen(listenPort, () => resolve(listener));
    listener.once('error', reject);
  });
  appLogger.info('API Gateway service started', { port: server.address().port });
  return server;
};

const app = createApp();

if (require.main === module) {
  startServer({ app }).catch((error) => {
    logger.error('API Gateway failed to start', { error: error.message, stack: error.stack });
    process.exitCode = 1;
  });
}

module.exports = app;
module.exports.authenticateToken = app.locals.authenticateToken;
module.exports.createApp = createApp;
module.exports.port = process.env.GATEWAY_PORT || process.env.PORT || config.port
  ? resolveGatewayPort({ env: process.env, configPort: config.port })
  : undefined;
module.exports.startServer = startServer;
