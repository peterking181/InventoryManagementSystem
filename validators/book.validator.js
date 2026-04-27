



const {body, validationResult}=require ("express-validator")
const createBookValidator=


[
  body("bookName")
    .notEmpty()
    .withMessage((value, { req }) => req.t("BookNameRequired"))
    .isLength({ min: 2, max: 100 })
    .withMessage((value, { req }) => req.t("BookNameLengthValidation")),

  body("price")
    .notEmpty()
    .withMessage((value, { req }) => req.t("PriceRequired"))
    .isFloat({ min: 1, max: 1000 })
    .withMessage((value, { req }) => req.t("PriceRangeValidation")),

  body("countInStock")
    .notEmpty()
    .withMessage((value, { req }) => req.t("StockRequired"))
    .isInt({ min: 1, max: 200 })
    .withMessage((value, { req }) => req.t("StockRangeValidation")),

  body("image")
    .notEmpty()
    .withMessage((value, { req }) => req.t("ImageRequired"))
    .isURL()
    .withMessage((value, { req }) => req.t("ImageUrlValidation"))
]
const handleValidationErros=(req,res,next)=>{

const errors= validationResult(req);
    if (!errors.isEmpty()){
      return res.status(400).json({errors:errors.array()});
    }
next()
}
module.exports={createBookValidator,handleValidationErros}