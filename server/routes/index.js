const expres = require('express');
const router = expres.Router();
const adminUserRouter = require("../auth/routes/auth.routes");
const queryRouter = require('../query/routes/query.routes');
const customersRouter = require('../customers/routes/customer.routes');
const cityRouter = require('../city/routes/city.routes');
const localityRouter = require('../locality/routes/locality.routes');
const siteRouter = require('../sites/routes/site.routes');
const propertyRouter = require('../properties/routes/property.routes');
const userPropertyRouter = require('../userProperty/routes/userProperty.routes');
const testimonialRouter = require('../testimonial/routes/testimonial.routes');
const engineerRouter = require('../engineers/routes/engineers.routes');
const servicesRouter = require('../services/routes/service.routes');
const categoryRouter = require('../category/routes/category.routes');
const constructionRouter = require('../construction/routes/construction.routes');
const brandsRouter = require('../brand/routes/brand.routes');
const orderRouter = require('../order/routes/order.routes');
const viewPropertyRouter = require('../viewProperty/routes/viewProperty.routes');
const notificationRouter = require('../notification/routes/notification.routes');
const allcitiesRouter = require('../allCities/allCitiesRoutes/allCities.routes');
const authWebsiteRouter = require('../authWebsite/routes/authWebsite.routes');
const textReviewRouter = require('../textReview/routes/textReview.route');
const viedoReviewRouter = require('../viedoReview/routes/viedoReview.routes');

// auth
router.use("/auth", adminUserRouter);

// website auth
router.use("/authweb", authWebsiteRouter)

// query
router.use("/query", queryRouter);

// customer
router.use("/customers", customersRouter);

// city route
router.use("/cities", cityRouter);

// locality
router.use("/localities", localityRouter);

// sites
router.use("/sites", siteRouter);
// properties
router.use('/properties', propertyRouter);

// user properties
router.use('/userProperty', userPropertyRouter);

// testimonial
router.use('/testimonial', testimonialRouter);

// engineers
router.use('/engineers', engineerRouter);

// services
router.use('/services', servicesRouter);

// category
router.use('/categories', categoryRouter);

// construction
router.use('/constructions', constructionRouter);

// brand
router.use('/brands', brandsRouter);

// order
router.use('/orders', orderRouter);

// all properties view
router.use('/viewProperty', viewPropertyRouter);

// notification
router.use('/notifications', notificationRouter);

// all cities
router.use('/allcities', allcitiesRouter);

// text review
router.use('/textReview', textReviewRouter)

// viedo review
router.use('/viedoReview', viedoReviewRouter)

//  Add Notification Routes
router.use('/notifications', require('../notificationFirebase/notificationRoutes'));


module.exports = router