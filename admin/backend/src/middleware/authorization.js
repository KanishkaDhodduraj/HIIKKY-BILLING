export function requireAuth(req, _res, next) { if (!req.session?.admin) { const e = new Error('Authentication required'); e.status = 401; return next(e); } next(); }
export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.session?.admin) {
      const error = new Error('Authentication required');
      error.status = 401;
      return next(error);
    }
    if (req.session.admin.role !== 'SUPER_ADMIN' && !roles.includes(req.session.admin.role)) {
      const error = new Error('Insufficient permissions');
      error.status = 403;
      return next(error);
    }
    return next();
  };
}
