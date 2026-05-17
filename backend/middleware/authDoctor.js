import jwt from "jsonwebtoken";

//doctor authentication middleware
const authDoctor = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const dToken = authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : (req.headers.dtoken || req.headers.dToken);
    if (!dToken) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again",
      });
    }
    const token_decode = jwt.verify(dToken, process.env.JWT_SECRET);

    if (!req.body) {
      req.body = {};
    }

    req.body.docId = token_decode.id;

    next();
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export default authDoctor;
