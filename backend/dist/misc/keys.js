"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REFRESH_TOKEN_SECRET = exports.ACCESS_TOKEN_SECRET = void 0;
exports.ACCESS_TOKEN_SECRET = "pos.2025.access.secret";
exports.REFRESH_TOKEN_SECRET = "pos.2025.refresh.secret";
// Token	        Expiry	    Purpose
// -------------------------------------
// Access Token	    15 minutes	Used for every API request
// Refresh Token	10 days	    Generate new access tokens
