const queryFilter = (req, res, next) => {
  req.queryFilter = {};

  if (req.user.role === "vendor") {
    req.queryFilter.vendorId = req.user._id;
  }

  next();
};

module.exports = queryFilter;
