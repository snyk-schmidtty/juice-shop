Fixes for security vulnerablities in juice-shop. Details for the issues can be found in `rift.log`.

Issue 1:
Add ownership checks before finale handles id-based requests. Load the record and compare its UserId, or the basket's owner, to the authenticated user's id, and reject mismatches with 403. Alternatively, use finale hooks to add `UserId` to the `where` clause for the Address, BasketItem, Card and PrivacyRequest models. Restrict Feedback deletion and the full User listing to an admin role. Do not let `appendUserId` alone stand in for authorization on update.

Issue 2:
Add CSRF protection, such as a synchronizer or double-submit token on state-changing routes. Reject requests whose Origin or Referer is not the application's own origin. Set the token cookie with SameSite=Strict (or Lax), httpOnly and secure.

Issue 3:
Parse the body once and reject duplicate keys. Always derive the basket from the token (`user.bid`) instead of trusting a client-supplied BasketId. On PUT, load the item and its basket and verify the basket belongs to the authenticated user. Ignore or reject BasketId changes on update. Validate quantity as a positive integer, and use the same parsed values for both validation and saving.

Issue 4:
Set 'trust proxy' only to the known proxy hops or addresses, or disable it when no proxy is present. Make the keyGenerator return req.ip and drop the header lookup. Add per-account throttling or lockout on the reset endpoint.

Issue 5:
Do not build evaluated code from user data. Validate or escape the username, for example by allowing only a safe character set and rejecting quotes and backslashes. Pass data through a structured API, such as a Map keyed by user id, rather than through the vm factory. Upgrade or replace the library, and do not run user-influenced data through the vm.

Issue 6:
Store the user id (or the full unmasked email) on each order and query by that. Do not use a lossy masked value as the key. Add isAuthorized middleware to the route. Null-check the Authorization header, and wrap async handlers so errors reach next().

Issue 7:
Remove the dynamic evaluation. Parse orderLinesData with JSON.parse, or accept it as a structured JSON body, and validate it against a schema. Drop notevil and the vm usage. If evaluation is ever needed, run it in an isolated worker or process with resource limits. Add rate limiting to the endpoint.

Issue 8:
Uncomment and enforce app.put('/api/Products/:id', insecurity.isAuthorized()). Add an admin or role check for product modification, or deny the route outright with denyAll().

Issue 9:
Replace the flow with emailed, single-use, expiring reset tokens. Rate-limit and lock out per account as well as per IP. Do not key the limiter on a client-controlled header: remove `trust proxy`, or configure it with the real proxy hops. Return uniform responses from the security-question and reset endpoints, and handle a null `data` result explicitly.

Issue 10:
Require admin authorization on the route, for example insecurity.isAuthorized() plus a role check. Return only a whitelisted public subset of the configuration that the frontend needs. Keep secrets out of the `config` object.

Issue 11:
Remove the header-based identity. Validate the OAuth token or authorization code server-side, and take the user's identity from the verified provider response. Apply the password and 2FA checks on every login path. Handle a missing user explicitly instead of passing the null result on.

Issue 12:
Remove $where and query with `{ orderId: String(req.params.id) }`. Validate the id format, and apply it unconditionally rather than only when disableOnContainerEnv() is true. Consider requiring authentication and checking that the order belongs to the caller.

Issue 13:
Never return the answer to the client. Keep it server-side only and render the challenge as an image or expression. Make CAPTCHAs single-use by deleting the record after verification, and give them a short expiry. In the image verifier, fail closed when no CAPTCHA record exists. Add a null check for the authenticated user, use a CSPRNG, and replace eval with explicit arithmetic.

Issue 14:
Store coupon codes server-side, or sign them with an HMAC using a secret key, and mark them single-use. Verify that the basket's UserId matches the authenticated user before updating it. Also check the basket owner at checkout.

Issue 15:
Normalize and sanitize the file name first, then validate the sanitized value. Reject any name containing '%' or a null byte. Use a strict allowlist of servable files, or call sendFile with a root option and validate the resolved path. Do not apply the truncation after the check.

Issue 16:
In the handler, reject the request unless basket.UserId equals the authenticated user's id from the token (return 401/403 otherwise). Return immediately after the insufficient-balance error so no order is created. Move the stock decrement, wallet update and order creation into a single transaction.

Issue 17:
Always require and verify the current password, and reject the request if it is missing. Change the route to POST and read the passwords from the request body. Parse the Bearer token properly. Consider re-authentication or rate limiting for password changes.

Issue 18:
Coerce req.body.id to a string so operator objects are rejected. Fetch the review first and require review.author === user.data.email, otherwise return 403. Use multi:false in the update. Make sure the user is authenticated and user.data exists before updating.

Issue 19:
Use a single atomic update: update({_id:id, likedBy:{$ne:email}}, {$inc:{likesCount:1}, $push:{likedBy:email}}) and check the modified count. Validate that id is a string. Handle a missing review or user with a 4xx response.

Issue 20:
Remove the serveIndex listings and the key and log file routes from production builds. If they are needed, put an admin authentication and authorization check (for example insecurity.isAuthorized plus a role check) in front of them. Store keys and logs outside any web-served path. Serve only an explicit allowlist of files from /ftp. Validate the file name after null-byte and encoding normalization, not before.

Issue 21:
Load the salt from secret configuration, or use HMAC-signed codes. Require authentication on the restore endpoint and check that the restored state belongs to the caller.

Issue 22:
Pass `algorithms: ['RS256']` to `expressJwt`, `jwt.verify` and `jws.verify`. In `jws.verify`, pass the algorithm explicitly as `jws.verify(token, 'RS256', publicKey)`. Upgrade express-jwt and jsonwebtoken to current versions and use `expiresIn` for token lifetime. Load the key as a proper public-key object so it cannot be used as an HMAC secret.

Issue 23:
Load the signing key and HMAC secret from a secret store or environment at deploy time. Rotate the exposed keys and regenerate jwt.pub. Use separate secrets for JWT signing, the HMAC helper and the deluxe token.

Issue 24:
Don't expose `/metrics` on the public listener. Serve it on an internal-only port or interface, or restrict it by network ACL or reverse proxy. Alternatively, require authentication, such as a bearer token or basic auth that Prometheus is configured with, or the existing `isAuthorized`/admin check. Don't rely on the User-Agent header.

Issue 25:
Remove XML parsing, or parse with noent:false and nonet:true and DTD loading disabled. Do not echo parsed content or parser errors back to the client.

Issue 26:
Remove the eval branch. Don't splice the username into the pug template source. Pass it as a local variable (for example #{username}, which pug escapes) to the compiled template. Validate or encode the username on update.

Issue 27:
Add `return` after the not-ready response in `process`. In both `jwt.verify` callbacks, call `resolve(null)` after sending the 401, so the existing `if (!user) return` check runs. Alternatively, reject the promise and catch the rejection. Remove or fix the stale `module.exports.bot` export.

Issue 28:
Credit the wallet only on the server side after a verified payment, for example after a payment-provider callback or confirmed transaction. Validate that the amount is a positive number within limits. Remove or lock down the direct increment endpoint. Give it an explicit authorization check and tie it to a payment record.

Issue 29:
Use an allow-list for paymentMode and reject any other value with a 400 error. Make the payment step mandatory, and return an error if the wallet is missing. Charge the wallet atomically, for example with a conditional decrement in a transaction. Upgrade the user only after the charge succeeds.

Issue 30:
Compute the destination with path.resolve, and require it to start with path.resolve('uploads/complaints') + path.sep. Write to that resolved path, not to the raw concatenation. Build the temp file name from path.basename, or use a random name from fs.mkdtemp. Limit the number and size of zip entries. Require authentication on the route.

Issue 31:
Parse the URL and compare the normalized value for exact equality against the allowlist entries. Alternatively, use server-side redirect tokens or IDs that map to fixed targets. Do not use substring matching.

Issue 32:
Add insecurity.isAuthorized() to the PUT route. Set author from the verified session user's email and ignore req.body.author. Validate that message is a string and bound its length.

Issue 33:
Use bound replacements: models.sequelize.query("SELECT * FROM Products WHERE ((name LIKE :c OR description LIKE :c) AND deletedAt IS NULL) ORDER BY name", {replacements:{c:`%${criteria}%`}}). Coerce `q` to a string first, because an array or object value would break the `.length` check.

Issue 34:
Put only a minimal set of claims in the JWT, such as user id, role and email. Never include password or totpSecret. Strip those fields from the user object before it is cached in authenticatedUsers or signed. Keep the TOTP secret server-side only. Optionally make the tmpToken single-use and add per-account lockout on TOTP attempts.

Issue 35:
Allow only http/https URLs. Resolve DNS and block private, loopback and link-local ranges, and pin the resolved IP for the connection. Disable redirects or re-validate each hop. Require an image content-type and enforce a size limit. Choose the stored extension from the detected content type, not the URL. Do not save or store the raw URL on errors.

Issue 36:
Replace the raw query with models.User.findOne({ where: { email, password: hash, deletedAt: null } }), or use sequelize.query with bound replacements (`?` or named). Validate that email and password are strings. Move to a salted, slow password hash (bcrypt or argon2) instead of the current unsalted hash, and compare hashes in application code.

Issue 37:
Do not seed fixed credentials. Generate random passwords at first start, or require a setup flow that makes the operator set the admin password. Remove committed secrets and TOTP seeds from the repository. Disable the seeded accounts outside of demo or training mode.

Issue 38:
Remove the JSONP branch and always return res.json(response). Do not honour the callback parameter. Set the auth cookie with SameSite=Lax or Strict. Use a restrictive CORS policy.

Issue 39:
In the fs.open callback, return after logging the error, and call next(err) or respond with a 500. Send the redirect only after the write and DB update succeed. In profileImageUrlUpload.js, return after next(error) in the unauthenticated branch so that res.redirect is not also called.

Issue 40:
Hash passwords with bcrypt, scrypt or argon2id, using per-user salts and a work factor. Verify them with a constant-time compare in application code instead of in the SQL query. Sign tokens with only minimal claims such as id, email and role. Never include the password hash or totpSecret.

Issue 41:
Validate id as a number and query with { product: id }. Never use $where with user input. Remove the global busy-wait sleep, and apply the numeric cast unconditionally.

Issue 42:
Do not embed raw subtitle text in HTML. Serve the .vtt as a separate text/vtt resource, or escape it, for example by neutralizing '</script' and '<'. Also fix the zip-slip path check in fileUpload.js to require the resolved path to be inside the uploads/complaints directory. Pass config values to pug as locals rather than using string replacement on the template source.

Issue 43:
Require basket.UserId (or the token's bid) to equal the authenticated user's id before returning the basket. Return 403 otherwise. Apply the same check to the checkout and coupon routes.

Issue 44:
Configure cors() with an explicit allowlist of trusted front-end origins. Do not enable credentials together with a permissive origin. Apply CORS only to the routes that need cross-origin access.

Issue 45:
Remove the endpoint, or restrict it to admins with a role check. Never return session tokens. Return only the fields that are needed, and exclude sensitive attributes such as deluxeToken.

Issue 46:
Always validate or sanitize the value, for example by accepting only valid IP addresses or using req.ip, regardless of environment. Encode the value on output and remove bypassSecurityTrustHtml in the frontend. Return a minimal DTO such as { lastLoginIp } instead of the full user model, so the password hash and totpSecret are never serialized.
